"""Independent image provenance; fixtures are external boundaries, never admissions."""

import copy
import gzip
import hashlib
import io
import json
import tarfile
import time
import zipfile

import httpx
import pytest

REPO = "MFE-DSS/workout-session-tracking"
SHA = "a" * 40


def exported_configuration(tmp_path, *, damage=None):
    layer = io.BytesIO()
    with tarfile.open(fileobj=layer, mode="w") as tar:
        item = tarfile.TarInfo("synthetic.txt")
        item.size = 4
        tar.addfile(item, io.BytesIO(b"test"))
    layer_bytes = layer.getvalue()
    layer_id = "sha256:" + hashlib.sha256(layer_bytes).hexdigest()
    config = {
        "architecture": "amd64", "os": "linux",
        "config": {"User": "10001", "Labels": {"org.opencontainers.image.revision": SHA},
                   "Entrypoint": ["python", "-m", "tools.qa_delivery.bootstrap"],
                   "Cmd": ["--config", "/etc/secrets/qa-config.json", "--activation",
                           "/var/lib/qa/activation.json"]},
        "rootfs": {"type": "layers", "diff_ids": [layer_id]},
    }
    image = {"Architecture": "amd64", "Os": "linux", "Config": config["config"].copy(),
             "RootFS": {"Type": "layers", "Layers": [layer_id]}}
    if damage == "source":
        config["config"]["Labels"] = {"org.opencontainers.image.revision": "b" * 40}
    if damage == "layers":
        config["rootfs"]["diff_ids"] = ["sha256:" + "e" * 64]
    raw = json.dumps(config).encode()
    digest = hashlib.sha256(raw).hexdigest()
    name = "blobs/sha256/" + ("0" * 64 if damage == "digest" else digest)
    path = tmp_path / "export.tar"
    with tarfile.open(path, "w") as tar:
        entries = [("manifest.json", json.dumps([{"Config": name, "Layers": ["layer.tar"],
                                                  "RepoTags": []}]).encode()),
                   (name, raw), ("layer.tar", layer_bytes)]
        if damage == "duplicate":
            entries.append((name, raw))
        for filename, content in entries:
            info = tarfile.TarInfo(filename)
            info.size = len(content)
            tar.addfile(info, io.BytesIO(content))
    return path, image, "sha256:" + digest


@pytest.mark.parametrize("engine_id", ["configuration", "oci_index"])
def test_exported_configuration_identity_is_portable_across_docker_stores(tmp_path, engine_id):
    from tools.qa_delivery.image_receipts import exported_configuration_id

    path, image, expected = exported_configuration(tmp_path)
    image["Id"] = expected if engine_id == "configuration" else "sha256:" + "f" * 64
    assert exported_configuration_id(path, image, SHA) == expected


@pytest.mark.parametrize("damage", ["source", "layers", "digest", "duplicate"])
def test_exported_configuration_refuses_unbound_or_ambiguous_image(tmp_path, damage):
    from tools.qa_delivery.image_receipts import exported_configuration_id

    path, image, _ = exported_configuration(tmp_path, damage=damage)
    with pytest.raises(ValueError, match="qa_image"):
        exported_configuration_id(path, image, SHA)


def image_fixture():
    payload = dict(
        schema_version="qa-image-build-payload/1.0.0",
        repository=REPO,
        workflow_path=".github/workflows/qa-release.yml",
        workflow_ref=f"{REPO}/.github/workflows/qa-release.yml@{SHA}",
        run_id=123,
        attempt=1,
        job="prepare-qa-image",
        source_sha=SHA,
        context_sha256="c" * 64,
        Dockerfile_sha256="d" * 64,
        base_image_digest="sha256:" + "b" * 64,
        platform="linux/amd64",
        exported_image_sha256="e" * 64,
        exported_image_bytes=1024,
        image_id="sha256:" + "f" * 64,
        completed_at="2026-11-15T10:00:00Z",
    )
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_STORED) as z:
        z.writestr("qa-image-build.json", json.dumps(payload))
    blob = buf.getvalue()
    pages = {
        "": {"default_branch": "trunk"},
        "branches/trunk/protection": {"required_status_checks": {"contexts": [], "checks": []}},
        "actions/runs/123": dict(
            id=123,
            head_sha=SHA,
            event="workflow_dispatch",
            path=payload["workflow_path"],
            run_attempt=1,
            status="completed",
            conclusion="success",
            repository={"full_name": REPO},
        ),
        "actions/runs/123/attempts/1/jobs?per_page=100": {
            "jobs": [
                dict(
                    name="prepare-qa-image",
                    status="completed",
                    conclusion="success",
                    head_sha=SHA,
                    started_at="2026-11-15T09:59:00Z",
                    completed_at="2026-11-15T10:00:20Z",
                )
            ]
        },
        "actions/artifacts/456": dict(
            id=456,
            name="qa-image-build",
            expired=False,
            size_in_bytes=len(blob),
            digest="sha256:" + hashlib.sha256(blob).hexdigest(),
            workflow_run={"id": 123, "head_sha": SHA},
        ),
        f"commits/{SHA}/check-runs?per_page=100": {"check_runs": []},
    }
    from tools.qa_delivery.pipeline import FLOOR

    pages[f"commits/{SHA}/check-runs?per_page=100"]["check_runs"] = [
        dict(id=i, name=n, head_sha=SHA, status="completed", conclusion="success",
             app={"id": 15368})
        for i, n in enumerate(FLOOR, 1)
    ]
    return payload, blob, pages


def acquire(pages, blob, reference=None, *, repository_status=200, check_response=None):
    from tools.qa_delivery.image_receipts import acquire_image_receipt

    def serve(request):
        assert request.url.host == "api.github.com"
        root = f"https://api.github.com/repos/{REPO}"
        if str(request.url) == root:
            return httpx.Response(repository_status, json=pages[""])
        if str(request.url) == root + "/":
            return httpx.Response(404)
        key = str(request.url).split(root + "/")[1]
        if key == "actions/artifacts/456/zip":
            return httpx.Response(200, content=blob)
        if "/check-runs?" in key:
            if check_response:
                result = check_response(request)
                if result.is_stream_consumed:
                    result = httpx.Response(result.status_code, content=None,
                        headers=result.headers, stream=httpx.ByteStream(result.content))
                return result
            # External API fixture preserves mutations made by the existing guards.
            checks = pages[f"commits/{SHA}/check-runs?per_page=100"]["check_runs"]
            if "per_page=5&" in key:
                number = int(request.url.params["page"])
                raw = json.dumps({"total_count": len(checks),
                                  "check_runs": checks[(number-1)*5:number*5]}).encode()
                return httpx.Response(200, stream=httpx.ByteStream(raw))
        return httpx.Response(200, json=pages[key])

    with httpx.Client(transport=httpx.MockTransport(serve)) as client:
        return acquire_image_receipt(
            reference or {"run_id": 123, "attempt": 1, "artifact_id": 456, "source_sha": SHA},
            client,
            "synthetic-token",
        )


def test_independent_image_receipt_binds_download_and_ci():
    payload, blob, pages = image_fixture()
    receipt = acquire(pages, blob)
    assert receipt["schema_version"] == "qa-image-build/1.0.0"
    assert receipt["artifact_id"] == 456 and receipt["image_id"] == payload["image_id"]
    assert receipt["exported_image_sha256"] != receipt["image_id"].split(":")[1]


@pytest.mark.parametrize("repository_status", [200, 403, 404])
def test_image_receipt_requires_readable_canonical_repository_endpoint(repository_status):
    _, blob, pages = image_fixture()
    if repository_status == 200:
        assert acquire(pages, blob, repository_status=repository_status)["artifact_id"] == 456
    else:
        with pytest.raises(ValueError, match="qa_image"):
            acquire(pages, blob, repository_status=repository_status)


@pytest.mark.parametrize(
    "damage",
    ["source", "workflow", "attempt", "job", "artifact", "digest", "ci", "oversize", "unknown"],
)
def test_forged_or_incomplete_image_provenance_refused(damage):
    payload, blob, pages = image_fixture()
    if damage == "source":
        pages["actions/runs/123"]["head_sha"] = "b" * 40
    if damage == "workflow":
        pages["actions/runs/123"]["path"] = ".github/workflows/other.yml"
    if damage == "attempt":
        pages["actions/runs/123"]["run_attempt"] = 2
    if damage == "job":
        pages["actions/runs/123/attempts/1/jobs?per_page=100"]["jobs"][0]["conclusion"] = "failure"
    if damage == "artifact":
        pages["actions/artifacts/456"]["workflow_run"]["id"] = 124
    if damage == "digest":
        blob += b"forged"
    if damage == "ci":
        pages[f"commits/{SHA}/check-runs?per_page=100"]["check_runs"][0]["conclusion"] = "failure"
    if damage in {"oversize", "unknown"}:
        if damage == "oversize":
            payload["exported_image_bytes"] = 2**31 + 1
        else:
            payload["self_attested"] = True
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w") as z:
            z.writestr("qa-image-build.json", json.dumps(payload))
        blob = buf.getvalue()
        pages["actions/artifacts/456"]["size_in_bytes"] = len(blob)
        pages["actions/artifacts/456"]["digest"] = "sha256:" + hashlib.sha256(blob).hexdigest()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob)


@pytest.fixture
def image_approval_case():
    env = {
        "GITHUB_REPOSITORY": REPO,
        "GITHUB_RUN_ID": "123",
        "GITHUB_RUN_ATTEMPT": "1",
        "GITHUB_SHA": SHA,
    }
    pages = {
        "environments/qa-release": {
            "name": "qa-release",
            "id": 42,
            "protection_rules": [
                {
                    "type": "required_reviewers",
                    "prevent_self_review": True,
                    "reviewers": [{"type": "User", "reviewer": {"id": 10}}],
                }
            ],
        },
        "actions/runs/123": {
            "head_sha": SHA,
            "event": "workflow_dispatch",
            "status": "in_progress",
            "path": ".github/workflows/qa-release.yml",
            "run_attempt": 1,
            "actor": {"id": 11},
        },
        "actions/runs/123/approvals": [
            {
                "state": "approved",
                "user": {"type": "User", "id": 10},
                "comment": "APPROVE_QA_IMAGE " + SHA,
                "environments": [{"id": 42, "name": "qa-release"}],
            }
        ],
    }
    return env, pages


@pytest.mark.parametrize(
    "prevent_self_review,actor_id,reviewer_id",
    [(True, 11, 10), (False, 11, 10), (False, 156458952, 156458952)],
)
def test_image_preparation_honors_explicit_environment_self_review_policy(
    image_approval_case, prevent_self_review, actor_id, reviewer_id
):
    from tools.qa_delivery.image_receipts import image_preparation_approval

    env, pages = image_approval_case
    rule = pages["environments/qa-release"]["protection_rules"][0]
    rule["prevent_self_review"] = prevent_self_review
    rule["reviewers"][0]["reviewer"]["id"] = reviewer_id
    pages["actions/runs/123/approvals"][0]["user"]["id"] = reviewer_id
    pages["actions/runs/123"]["actor"]["id"] = actor_id
    image_preparation_approval(env, pages.__getitem__)


@pytest.mark.parametrize(
    "damage",
    [
        "forbidden_self_review", "missing_policy", "non_boolean_policy", "missing_approval",
        "duplicate_approval", "non_reviewer", "bot", "wrong_comment", "wrong_sha",
        "wrong_environment", "rerun", "wrong_workflow",
    ],
)
def test_image_preparation_refuses_invalid_human_approval(image_approval_case, damage):
    from tools.qa_delivery.image_receipts import image_preparation_approval

    env, pages = image_approval_case
    rule = pages["environments/qa-release"]["protection_rules"][0]
    run = pages["actions/runs/123"]
    approvals = pages["actions/runs/123/approvals"]
    if damage == "forbidden_self_review":
        run["actor"]["id"] = 10
    else:
        rule["prevent_self_review"] = False
    if damage == "missing_policy":
        del rule["prevent_self_review"]
    elif damage == "non_boolean_policy":
        rule["prevent_self_review"] = 0
    elif damage == "missing_approval":
        approvals.clear()
    elif damage == "duplicate_approval":
        approvals.append(approvals[0].copy())
    elif damage == "non_reviewer":
        approvals[0]["user"]["id"] = 12
    elif damage == "bot":
        approvals[0]["user"]["type"] = "Bot"
    elif damage == "wrong_comment":
        approvals[0]["comment"] = "GO MERGE"
    elif damage == "wrong_sha":
        run["head_sha"] = "b" * 40
    elif damage == "wrong_environment":
        approvals[0]["environments"][0]["id"] = 99
    elif damage == "rerun":
        env["GITHUB_RUN_ATTEMPT"] = "2"
        run["run_attempt"] = 2
    elif damage == "wrong_workflow":
        run["path"] = ".github/workflows/ci.yml"
    with pytest.raises(ValueError, match="qa_image"):
        image_preparation_approval(env, pages.__getitem__)


@pytest.mark.parametrize("damage", ["other_identity", "extra_user", "extra_team"])
def test_image_self_review_is_limited_to_designated_solo_operator(image_approval_case, damage):
    from tools.qa_delivery.image_receipts import image_preparation_approval

    env, pages = image_approval_case
    rule = pages["environments/qa-release"]["protection_rules"][0]
    rule["prevent_self_review"] = False
    operator = 10 if damage == "other_identity" else 156458952
    rule["reviewers"][0]["reviewer"]["id"] = operator
    pages["actions/runs/123"]["actor"]["id"] = operator
    pages["actions/runs/123/approvals"][0]["user"]["id"] = operator
    if damage == "extra_user":
        rule["reviewers"].append({"type": "User", "reviewer": {"id": 12}})
    elif damage == "extra_team":
        rule["reviewers"].append({"type": "Team", "reviewer": {"id": 12}})
    with pytest.raises(ValueError, match="qa_image"):
        image_preparation_approval(env, pages.__getitem__)


def test_private_image_staging_is_bounded_authenticated_and_separate_from_db_caps(tmp_path):
    from tools.qa_delivery.image_receipts import restore_image, stage_image
    from tools.qa_delivery.proofs import MAX_FILE, MAX_TOTAL

    tmp_path.chmod(0o700)
    source = tmp_path / "image.tar"
    source.write_bytes(b"synthetic-image-bytes" * 200)
    source.chmod(0o600)
    key = tmp_path / "key"
    key.write_bytes(bytes(range(32)))
    key.chmod(0o600)
    encrypted = tmp_path / "image.aqi"
    receipt = stage_image(source, key, encrypted)
    assert receipt["image_sha256"] == hashlib.sha256(source.read_bytes()).hexdigest()
    assert receipt["cipher_sha256"] == hashlib.sha256(encrypted.read_bytes()).hexdigest()
    restored = tmp_path / "restored.tar"
    restore_image(encrypted, key, restored, receipt)
    assert restored.read_bytes() == source.read_bytes()
    assert MAX_FILE == 128 * 1024**2 and MAX_TOTAL == 256 * 1024**2
    with pytest.raises(ValueError):
        restore_image(encrypted, key, restored, receipt)
    damaged = bytearray(encrypted.read_bytes())
    damaged[-1] ^= 1
    encrypted.write_bytes(damaged)
    output = tmp_path / "must-not-exist.tar"
    with pytest.raises(ValueError):
        restore_image(encrypted, key, output, receipt)
    assert not output.exists()


# Pagination witnesses operate on the external HTTP boundary, not an admission mock.
def check_records(count=20, *, padding=0):
    from tools.qa_delivery.pipeline import FLOOR

    names = [f"optional-{i}" for i in range(count-len(FLOOR))] + sorted(FLOOR)
    return [dict(id=i+1, name=name, head_sha=SHA, status="completed", conclusion="success",
                 app={"id": 15368}, output={"text": "x"*padding})
            for i, name in enumerate(names)]


def check_pages(records, *, second=None, mutate=None, raw=None):
    calls = []
    scan = -1

    def respond(request):
        nonlocal scan
        if request.url.params["per_page"] == "100":
            return httpx.Response(200, json={"total_count": len(records), "check_runs": records})
        assert request.url.params["per_page"] == "5"
        page = int(request.url.params["page"])
        if page == 1:
            scan += 1
        calls.append((scan, page, request.extensions.get("timeout")))
        current = records if scan == 0 or second is None else second
        body = {"total_count": len(current), "check_runs": copy.deepcopy(current[(page-1)*5:page*5])}
        if mutate:
            mutate(body, scan, page)
        return raw(body, scan, page) if raw else httpx.Response(
            200, stream=httpx.ByteStream(json.dumps(body).encode()))

    return respond, calls


def test_complete_twenty_checks_over_old_receipt_cap_with_required_on_last_page():
    records = check_records(padding=3000)
    # Preserve the exact historical response-size witness, without private metadata.
    records[0]["output"]["text"] += "x" * (66278-len(json.dumps(
        {"total_count": 20, "check_runs": records}).encode()))
    assert len(json.dumps({"total_count": 20, "check_runs": records}).encode()) == 66278
    response, calls = check_pages(records)
    _, blob, pages = image_fixture()
    assert acquire(pages, blob, check_response=response)["artifact_id"] == 456
    assert [(s,p) for s,p,_ in calls] == [(s,p) for s in range(2) for p in range(1,5)]


def test_two_scans_compare_identity_without_order_dependency():
    records = check_records()
    response, calls = check_pages(records, second=list(reversed(records)))
    _, blob, pages = image_fixture()
    assert acquire(pages, blob, check_response=response)["source_sha"] == SHA
    assert len(calls) == 8


@pytest.mark.parametrize("field,value", [
    ("id", 900), ("name", "changed"), ("head_sha", "b"*40),
    ("status", "queued"), ("conclusion", "failure"), ("app", {"id": 1}),
])
def test_any_core_field_change_even_nonrequired_refuses(field, value):
    records = check_records()
    other = copy.deepcopy(records)
    other[0][field] = value
    response, _ = check_pages(records, second=other)
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)


@pytest.mark.parametrize("damage", [
    "too_many", "empty_page", "short_page", "total_change", "missing_total", "bool_total",
    "string_total", "missing_checks", "duplicate_id", "bool_id", "missing_id", "bad_app",
    "duplicate_required", "head", "app", "pending", "failed", "cancelled", "second_total",
])
def test_incomplete_ambiguous_or_unauthorized_check_pages_refuse(damage):
    records = check_records(101 if damage == "too_many" else 20)
    if damage == "duplicate_id":
        records[5]["id"] = records[0]["id"]
    if damage == "bool_id":
        records[0]["id"] = True
    if damage == "missing_id":
        del records[0]["id"]
    if damage == "bad_app":
        records[0]["app"] = {"id": True}
    if damage == "duplicate_required":
        records[0]["name"] = records[-1]["name"]
    if damage == "head":
        records[-1]["head_sha"] = "b"*40
    if damage == "app":
        records[-1]["app"]["id"] = 1
    if damage == "pending":
        records[-1]["status"], records[-1]["conclusion"] = "in_progress", None
    if damage in {"failed", "cancelled"}:
        records[-1]["conclusion"] = "failure" if damage == "failed" else "cancelled"

    def mutate(body, scan, page):
        if damage == "empty_page" and page == 2:
            body["check_runs"] = []
        if damage == "short_page" and page == 2:
            body["check_runs"].pop()
        if damage == "total_change" and page == 2 or damage == "second_total" and scan == 1:
            body["total_count"] += 1
        if damage == "missing_total":
            del body["total_count"]
        if damage in {"bool_total", "string_total"}:
            body["total_count"] = True if damage == "bool_total" else "20"
        if damage == "missing_checks":
            del body["check_runs"]

    response, calls = check_pages(records, mutate=mutate)
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)
    assert len(calls) <= 40


@pytest.mark.parametrize("budget", ["page", "compact", "aggregate"])
def test_page_compact_and_aggregate_limits_are_independent(budget):
    records = check_records(100 if budget == "compact" else 20,
                            padding=6600 if budget == "aggregate" else 0)
    if budget == "page":
        records[0]["output"]["text"] = "x"*65536
    if budget == "compact":
        # Keep FLOOR names intact: only the projection cap can cause this refusal.
        for row in records[:-4]:
            row["name"] += "x"*600
    response, calls = check_pages(records)
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)
    if budget == "page":
        assert len(calls) == 1
    elif budget == "compact":
        assert len(calls) <= 20
    else:
        assert len(calls) <= 8


@pytest.mark.parametrize("at", ["headers", "body", "parse"])
def test_monotonic_deadline_includes_headers_and_body(monkeypatch, at):
    clock = [100.0]
    monkeypatch.setattr("time.monotonic", lambda: clock[0])

    class SlowBody(httpx.SyncByteStream):
        def __iter__(self):
            yield b" "*8192
            clock[0] += 31
            yield b" "*8192

    def raw(body, scan, page):
        if at == "headers":
            clock[0] += 31
            return httpx.Response(200, json=body)
        if at == "body":
            return httpx.Response(200, stream=SlowBody())
        # valid body yielded only after deadline has expired
        class LateBody(httpx.SyncByteStream):
            def __iter__(self):
                clock[0] += 31
                yield json.dumps(body).encode()
        return httpx.Response(200, stream=LateBody())

    response, _ = check_pages(check_records(), raw=raw)
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)


def test_each_request_timeout_is_bounded_by_remaining_deadline(monkeypatch):
    clock = [100.0]
    monkeypatch.setattr("time.monotonic", lambda: clock[0])

    def raw(body, scan, page):
        if scan == 0 and page == 1:
            clock[0] += 25
        return httpx.Response(200, json=body)

    response, calls = check_pages(check_records(), raw=raw)
    _, blob, pages = image_fixture()
    assert acquire(pages, blob, check_response=response)["artifact_id"] == 456
    for _, _, timeout in calls[1:]:
        assert all(0 < value <= 5 for value in timeout.values())


def test_maximum_twenty_pages_per_scan_and_forty_requests():
    response, calls = check_pages(check_records(100))
    _, blob, pages = image_fixture()
    assert acquire(pages, blob, check_response=response)["artifact_id"] == 456
    assert len(calls) == 40 and max(p for _,p,_ in calls) == 20


@pytest.mark.parametrize("body", [b'{"total_count":20,"total_count":0,"check_runs":[]}',
                                  b'{"total_count":20,"check_runs":[', b'[]', b'null'])
def test_malformed_page_json_and_duplicate_keys_refuse(body):
    response, _ = check_pages(check_records(), raw=lambda *_: httpx.Response(200, content=body))
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)


def test_branch_protection_added_requirement_remains_mandatory():
    _, blob, pages = image_fixture()
    pages["branches/trunk/protection"]["required_status_checks"]["checks"] = [{"context":"extra"}]
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob)


def test_empty_check_list_never_substitutes_parent_evidence():
    response, calls = check_pages([])
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)
    assert [(s,p) for s,p,_ in calls] == [(0,1), (1,1)]


@pytest.mark.parametrize("token", [b"NaN", b"Infinity", b"-Infinity"])
def test_non_json_constants_in_ignored_metadata_refuse(token):
    def raw(body, *_):
        value = json.dumps(body).encode()[:-1] + b',"ignored":' + token + b'}'
        return httpx.Response(200, stream=httpx.ByteStream(value))
    response, _ = check_pages(check_records(), raw=raw)
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)


def test_excessive_json_nesting_normalizes_to_provenance_refusal():
    content = b'{"ignored":' + b'['*2000 + b'0' + b']'*2000 + b'}'
    response, _ = check_pages(check_records(), raw=lambda *_: httpx.Response(
        200, stream=httpx.ByteStream(content)))
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)


def test_compressed_check_body_refused_before_decoding():
    def raw(body, *_):
        return httpx.Response(200, headers={"content-encoding":"gzip"},
            stream=httpx.ByteStream(gzip.compress(json.dumps(body).encode())))
    response, _ = check_pages(check_records(), raw=raw)
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)


@pytest.mark.parametrize("blocked", ["headers", "body"])
def test_absolute_deadline_interrupts_blocked_network(monkeypatch, blocked):
    import signal

    actual_timer = signal.setitimer
    def short_timer(which, seconds, interval=0):
        return actual_timer(which, min(seconds, .03), interval)
    monkeypatch.setattr(signal, "setitimer", short_timer)

    class BlockedBody(httpx.SyncByteStream):
        def __iter__(self):
            time.sleep(.15)
            yield b'{}'

    def raw(body, *_):
        if blocked == "headers":
            time.sleep(.15)
            return httpx.Response(200, stream=httpx.ByteStream(json.dumps(body).encode()))
        return httpx.Response(200, stream=BlockedBody())
    response, _ = check_pages(check_records(), raw=raw)
    _, blob, pages = image_fixture()
    started = time.monotonic()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)
    assert time.monotonic()-started < .12
    assert signal.getitimer(signal.ITIMER_REAL) == (0,0)


def test_trickle_raw_reads_check_deadline_without_coalescing(monkeypatch):
    clock = [100.0]
    monkeypatch.setattr("time.monotonic", lambda: clock[0])
    reads = []
    class Trickle(httpx.SyncByteStream):
        def __iter__(self):
            for _ in range(100):
                clock[0] += 10
                reads.append(1)
                yield b' '
    response, _ = check_pages(check_records(), raw=lambda *_:httpx.Response(200,stream=Trickle()))
    _, blob, pages = image_fixture()
    with pytest.raises(ValueError, match="qa_image"):
        acquire(pages, blob, check_response=response)
    assert len(reads) <= 3


def test_deadline_does_not_overwrite_an_existing_process_timer():
    import signal

    previous = signal.getsignal(signal.SIGALRM)
    signal.setitimer(signal.ITIMER_REAL, 20)
    try:
        _, blob, pages = image_fixture()
        with pytest.raises(ValueError, match="qa_image"):
            acquire(pages, blob)
        assert signal.getsignal(signal.SIGALRM) == previous
        assert 0 < signal.getitimer(signal.ITIMER_REAL)[0] <= 20
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)


def test_off_main_thread_refuses_instead_of_unbounded_acquisition():
    from concurrent.futures import ThreadPoolExecutor

    _, blob, pages = image_fixture()
    with ThreadPoolExecutor(max_workers=1) as executor:
        with pytest.raises(ValueError, match="qa_image"):
            executor.submit(acquire, pages, blob).result(timeout=2)
