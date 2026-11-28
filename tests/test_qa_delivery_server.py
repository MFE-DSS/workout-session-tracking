"""New QA transport reports current reality and retains closed QA02 admission."""

from __future__ import annotations

import json
import sqlite3
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import httpx
import pytest

pytest_plugins = ["test_qa_delivery_database"]

ROOT = Path(__file__).resolve().parents[1]


@pytest.fixture
def bundle(tmp_path):
    from tools.plan_calibration_runtime_bundle import build_bundle

    target = tmp_path / "science"
    build_bundle(target)
    return target


@pytest.fixture
def upstream():
    calls = []

    class Echo(BaseHTTPRequestHandler):
        def do_GET(self):
            calls.append(self.path)
            self.send_response(200)
            self.end_headers()
            self.wfile.write(b'{"status":"ok"}')

        def do_POST(self):
            calls.append(self.path)
            body = self.rfile.read(int(self.headers.get("Content-Length", "0")))
            self.send_response(200)
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Echo)
    worker = threading.Thread(target=server.serve_forever, daemon=True)
    worker.start()
    yield server.server_port, calls
    server.shutdown()
    server.server_close()
    worker.join()


def config(db, bundle, port=8140):
    from tools.qa_delivery.ownership import anchor_digest, capture_anchor
    from tools.qa_delivery.server import QAConfig

    anchor = capture_anchor(db, "qa-rel03-isolated")
    return QAConfig(
        db_path=db,
        bundle_root=bundle,
        environment_id="qa-rel03-isolated",
        source_sha="a" * 40,
        backend_port=port,
        ownership_anchor=anchor,
        ownership_anchor_sha256=anchor_digest(anchor),
        access={"signup_users": ["qa02-assigned"], "login_users": ["qa02-assigned"]},
    )


@pytest.mark.anyio
async def test_version_is_current_redacted_and_withdrawal_does_not_remove_transport(
    qa_database, bundle, upstream
):
    from tools.qa_delivery.server import create_qa_app

    port, _ = upstream
    app = create_qa_app(config(qa_database, bundle, port))
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        response = await client.get("/__qa_version")
        assert response.status_code == 200
        identity = response.json()
        assert identity["source_sha"] == "a" * 40
        assert identity["environment_id"] == "qa-rel03-isolated"
        assert identity["server_schema"] == "program_builder_operations_01"
        assert identity["authority"] == {"state": "WITHDRAWN", "generation": 3, "publication": None}
        with sqlite3.connect(qa_database) as db:
            db.execute("UPDATE first_plan_runtime_authorities SET generation=4,state='DISABLED'")
        assert (await client.get("/__qa_version")).json()["authority"]["generation"] == 4
        assert (await client.get("/__qa_health")).status_code == 200
        assert (await client.get("/api/mobile/v3/me/first-session-handoff")).status_code == 200
        assert all(
            x not in response.text
            for x in [
                "private-",
                str(qa_database),
                "qa02-assigned",
                "device-preserved",
                "subject-preserved",
                "approval_ref",
            ]
        )


@pytest.mark.anyio
@pytest.mark.parametrize("damage", ["db", "schema", "bundle", "authority"])
async def test_broken_dependency_returns_redacted_503(qa_database, bundle, upstream, damage):
    from tools.qa_delivery.server import create_qa_app

    app = create_qa_app(config(qa_database, bundle, upstream[0]))
    if damage == "db":
        qa_database.write_bytes(b"private-corruption")
    elif damage == "bundle":
        (bundle / "tools/science_calibration_extension/evaluator.py").write_text(
            "private-corruption"
        )
    else:
        with sqlite3.connect(qa_database) as db:
            db.execute(
                "UPDATE alembic_version SET version_num='unknown'"
                if damage == "schema"
                else "DELETE FROM first_plan_runtime_authorities"
            )
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        for path in ["/__qa_health", "/__qa_version"]:
            response = await client.get(path)
            assert response.status_code == 503
            assert "private-" not in response.text and str(qa_database) not in response.text
        response = await client.get("/api/mobile/v1/me")
        # Missing science does not remove journal transport; V3 decides permission.
        assert response.status_code == (503 if damage in {"db", "schema"} else 200)


@pytest.mark.anyio
async def test_wrapper_reuses_mobile_allowlist_and_blocks_email_and_unassigned_accounts(
    qa_database, bundle, upstream
):
    from tools.qa_delivery.server import create_qa_app

    app = create_qa_app(config(qa_database, bundle, upstream[0]))
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        for path in [
            "/admin",
            "/docs",
            "/static/file",
            "/__qa_identity",
            "/api/mobile/v1/%252e%252e/admin",
        ]:
            assert (await client.get(path)).status_code == 404
        assert (
            await client.post(
                "/api/mobile/v1/auth/register",
                json={"username": "qa02-assigned", "email": "real@example.com"},
            )
        ).status_code == 403
        assert (
            await client.post("/api/mobile/v1/auth/login", json={"username": "outsider"})
        ).status_code == 403
        assert not upstream[1]
        response = await client.post(
            "/api/mobile/v1/auth/login",
            json={"username": "qa02-assigned", "password": "private-password"},
        )
        assert response.status_code == 200
        assert upstream[1] == ["/api/mobile/v1/auth/login"]


@pytest.mark.anyio
async def test_upstream_death_and_shutdown_are_honest(qa_database, bundle):
    from tools.qa_delivery.server import create_qa_app

    sock = ThreadingHTTPServer(("127.0.0.1", 0), BaseHTTPRequestHandler)
    port = sock.server_port
    sock.server_close()
    app = create_qa_app(config(qa_database, bundle, port))
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        assert (await client.get("/__qa_health")).status_code == 503
        assert (await client.get("/api/mobile/v1/me")).status_code == 502
        async with app.router.lifespan_context(app):
            pass
        assert (await client.get("/api/mobile/v1/me")).status_code == 503


@pytest.mark.parametrize(
    "key,value",
    [
        ("BODY_ASSESSMENT_ENABLED", "true"),
        ("SMTP_HOST", "mail.invalid"),
        ("SENTRY_DSN", "private-dsn"),
        ("PERF_LOG_SLOW_QUERIES_ENABLED", "1"),
        ("BODY_PROVIDER_BODYGRAM_ENABLED", "true"),
    ],
)
def test_cli_refuses_unsafe_environment_without_starting_process(tmp_path, key, value):
    import os

    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "tools.qa_delivery.server",
            "--config",
            str(tmp_path / "absent.json"),
            "--validate-only",
        ],
        cwd=ROOT,
        env={**os.environ, key: value},
        capture_output=True,
        text=True,
        timeout=15,
    )
    assert result.returncode != 0
    assert "qa_unsafe_environment" in result.stderr
    assert value not in result.stderr


@pytest.mark.anyio
async def test_active_publication_then_withdrawal_is_observed_without_cached_permission(
    qa_database, bundle, upstream
):
    import hashlib

    from app.services.plan_v3.packaging import execute_science
    from tools.qa_delivery.server import create_qa_app

    digest = hashlib.sha256((bundle / "packaging-manifest.v1.json").read_bytes()).hexdigest()
    authorities = execute_science("authorities", {}, root=bundle)
    pins = {
        key: authorities["v3"][key]
        for key in (
            "registry_digest",
            "binding_digest",
            "bundle_digest",
            "effective_science_digest",
        )
    }
    with sqlite3.connect(qa_database) as db:
        db.execute(
            "UPDATE first_plan_runtime_authorities SET state='ACTIVE',publication_json=?,packaging_digest=?,approval_ref='private-approval'",
            (json.dumps(pins), digest),
        )
    app = create_qa_app(config(qa_database, bundle, upstream[0]))
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        initial = (await client.get("/__qa_version")).json()
        assert initial["authority"] == {"state": "ACTIVE", "generation": 3, "publication": pins}
        with sqlite3.connect(qa_database) as db:
            db.execute("UPDATE first_plan_runtime_authorities SET state='WITHDRAWN',generation=4")
        after = await client.get("/__qa_version")
        assert after.json()["authority"]["state"] == "WITHDRAWN"
        assert after.json()["authority"]["generation"] == 4
        assert "private-approval" not in after.text
        assert (await client.get("/__qa_health")).status_code == 200


def test_valid_cli_configuration_does_not_seed_or_start_and_ambient_secret_is_not_inherited(
    qa_database, bundle, tmp_path
):
    from tools.qa_delivery.server import _child_environment

    secret = tmp_path / "secret"
    secret.write_text("synthetic-only-secret-do-not-use-live-1234")
    secret.chmod(0o600)
    access = tmp_path / "access.json"
    access.write_text('{"signup_users":[],"login_users":[]}')
    access.chmod(0o600)
    from tools.qa_delivery.ownership import anchor_digest, capture_anchor

    anchor = capture_anchor(qa_database, "qa-rel03-isolated")
    anchor_file = tmp_path / "ownership-anchor.json"
    anchor_file.write_text(json.dumps(anchor))
    anchor_file.chmod(0o600)
    path = tmp_path / "config.json"
    path.write_text(
        json.dumps(
            {
                "db_path": str(qa_database),
                "bundle_root": str(bundle),
                "environment_id": "qa-rel03-isolated",
                "source_sha": subprocess.check_output(
                    ["git", "-C", str(ROOT), "rev-parse", "HEAD"], text=True
                ).strip(),
                "ownership_anchor_file": str(anchor_file),
                "ownership_anchor_sha256": anchor_digest(anchor),
                "secret_file": str(secret),
                "access_file": str(access),
                "data_scope": "SYNTHETIC_ONLY",
            }
        )
    )
    before = qa_database.read_bytes()
    result = subprocess.run(
        [
            sys.executable,
            "-m",
            "tools.qa_delivery.server",
            "--config",
            str(path),
            "--validate-only",
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        timeout=15,
    )
    assert result.returncode == 0, result.stderr
    assert result.stdout.strip() == "QA_CONFIG_VALIDATED_NO_SERVICE_STARTED"
    assert qa_database.read_bytes() == before
    env = _child_environment(config(qa_database, bundle), "synthetic-secret")
    assert env["APP_ENV"] == "test" and env["APP_SECRET_KEY"] == "synthetic-secret"
    assert env["DATABASE_URL"] == f"sqlite:///{qa_database}"
    assert "SMTP_HOST" not in env and "SENTRY_DSN" not in env and "HOME" not in env

    raw = json.loads(path.read_text())
    raw["source_sha"] = "b" * 40
    path.write_text(json.dumps(raw))
    refused = subprocess.run(
        [
            sys.executable,
            "-m",
            "tools.qa_delivery.server",
            "--config",
            str(path),
            "--validate-only",
        ],
        cwd=ROOT,
        capture_output=True,
        text=True,
        timeout=15,
    )
    assert refused.returncode != 0


def test_supervisor_reaps_owned_sibling_when_child_dies(qa_database, bundle, tmp_path, monkeypatch):
    import tools.qa_delivery.server as module

    real_popen = subprocess.Popen
    children = []

    def spawn_owned(command, **kwargs):
        # Real disposable subprocesses, no network listeners or native app.
        script = "import time; time.sleep(0.2)" if not children else "import time; time.sleep(60)"
        child = real_popen([sys.executable, "-c", script], **kwargs)
        children.append((command, child))
        return child

    monkeypatch.setattr(module.subprocess, "Popen", spawn_owned)
    monkeypatch.setattr(module, "_require_free_loopback", lambda port: None)
    result = module.supervise(
        config(qa_database, bundle), "synthetic-secret", tmp_path / "not-read.json", 8080
    )
    assert result == 1
    assert len(children) == 2 and all(child.poll() is not None for _, child in children)
    canonical = children[0][0]
    assert canonical[canonical.index("--lifespan") + 1] == "off"
    assert canonical[canonical.index("--host") + 1] == "127.0.0.1"


def test_supervisor_refuses_an_already_owned_loopback_port_before_launch():
    import socket

    import tools.qa_delivery.server as module

    with socket.socket() as listener:
        listener.bind(("127.0.0.1", 0))
        with pytest.raises(ValueError, match="qa_loopback_port_in_use"):
            module._require_free_loopback(listener.getsockname()[1])


def test_docker_copy_context_can_build_and_execute_real_bundle_without_checkout_fallback(tmp_path):
    import shlex
    import shutil

    deployed = tmp_path / "image-context"
    deployed.mkdir()
    # Execute the Dockerfile COPY boundary against a clean isolated source context.
    for line in (ROOT / "deploy/qa/Dockerfile").read_text().splitlines():
        if not line.startswith("COPY "):
            continue
        *sources, destination = shlex.split(line)[1:]
        target = deployed / destination
        for source in sources:
            origin = ROOT / source
            if origin.is_dir():
                shutil.copytree(
                    origin, target, ignore=shutil.ignore_patterns("__pycache__", "*.pyc")
                )
            else:
                output = target / origin.name if destination.endswith("/") else target
                output.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(origin, output)
    script = """
import sys
from pathlib import Path
root=Path(sys.argv[1]); sys.path.insert(0,str(root))
from tools.plan_calibration_runtime_bundle import build_bundle
from app.services.plan_v3.packaging import execute_science
bundle=root/'private-science'
digest=build_bundle(bundle)
result=execute_science('authorities',{},root=bundle,expected_digest=digest)
assert result['calibration_inventory']['version']=='plan-calibration-inventory/2.0.0'
assert (root/'app/static').is_dir() and (root/'app/templates').is_dir()
from alembic.config import Config
from alembic.script import ScriptDirectory
config=Config(); config.set_main_option('script_location',str(root/'migrations'))
assert ScriptDirectory.from_config(config).get_current_head()=='program_builder_operations_01'
print('ISOLATED_IMAGE_CONTEXT_REAL_SCI_PASS')
"""
    result = subprocess.run(
        [sys.executable, "-I", "-c", script, str(deployed)],
        cwd=deployed,
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert result.returncode == 0, result.stderr[-2000:]
    assert result.stdout.strip() == "ISOLATED_IMAGE_CONTEXT_REAL_SCI_PASS"


@pytest.mark.anyio
async def test_mobile_transport_does_not_repeat_full_science_preflight(
    qa_database, bundle, upstream, monkeypatch
):
    import tools.qa_delivery.server as module

    app = module.create_qa_app(config(qa_database, bundle, upstream[0]))

    def full_preflight_unavailable(*args, **kwargs):
        raise ValueError("private-science-error")

    monkeypatch.setattr(module, "read_version", full_preflight_unavailable)
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        assert (await client.get("/api/mobile/v1/me/sessions")).status_code == 200
        assert (await client.get("/__qa_health")).status_code == 503
        assert (await client.get("/__qa_version")).status_code == 503


@pytest.mark.anyio
async def test_liveness_remains_only_process_signal_if_database_disappears(
    qa_database, bundle, upstream
):
    from tools.qa_delivery.server import create_qa_app

    app = create_qa_app(config(qa_database, bundle, upstream[0]))
    qa_database.unlink()
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        response = await client.get("/__qa_liveness")
        assert response.status_code == 200
        assert response.json() == {"alive": True, "data_ready": False}
        assert (await client.get("/__qa_version")).status_code == 503


@pytest.mark.anyio
@pytest.mark.parametrize(
    "damage",
    [
        "owner",
        "device",
        "subject",
        "device_owner",
        "subject_owner",
        "delete_device",
        "delete_subject",
        "user_created_at",
    ],
)
async def test_admitted_anchor_is_checked_on_business_health_and_version_after_startup(
    qa_database, bundle, upstream, damage
):
    from tools.qa_delivery.server import create_qa_app

    app = create_qa_app(config(qa_database, bundle, upstream[0]))
    with sqlite3.connect(qa_database) as db:
        if damage in {"device_owner", "subject_owner"}:
            db.execute(
                "INSERT INTO users (id,username,password_hash,is_active) VALUES (43,'qa02-other','other-hash',1)"
            )
        db.execute(
            {
                "device_owner": "UPDATE device_sessions SET user_id=43",
                "subject_owner": "UPDATE blueprint_source_events SET owner_id=43",
                "owner": "UPDATE users SET username='qa02-foreign' WHERE id=42",
                "device": "UPDATE device_sessions SET id='foreign-device'",
                "subject": "UPDATE blueprint_source_events SET id='foreign-subject'",
                "delete_device": "DELETE FROM device_sessions",
                "delete_subject": "DELETE FROM blueprint_source_events",
                "user_created_at": "UPDATE users SET created_at='2040-01-01 00:00:00' WHERE id=42",
            }[damage]
        )
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app), base_url="https://qa.invalid"
    ) as client:
        for path in ["/__qa_version", "/__qa_health", "/api/mobile/v1/me/sessions"]:
            response = await client.get(path)
            assert response.status_code == 503
            assert "foreign" not in response.text and str(qa_database) not in response.text
    assert upstream[1] == []


@pytest.mark.anyio
async def test_admitted_anchor_survives_growth_password_rotation_revocation_and_science_change(
    qa_database, bundle, upstream
):
    from tools.qa_delivery.server import create_qa_app

    cfg = config(qa_database, bundle, upstream[0])
    app = create_qa_app(cfg)
    with sqlite3.connect(qa_database) as db:
        db.execute(
            "INSERT INTO users (id,username,password_hash,is_active) VALUES (43,'qa02-new','new-hash',1)"
        )
        db.execute(
            "UPDATE users SET password_hash='rotated',session_epoch=7,is_active=0 WHERE id=42"
        )
        db.execute(
            "UPDATE device_sessions SET refresh_hash='rotated',session_epoch=7,last_used_at=CURRENT_TIMESTAMP,revoked_at=CURRENT_TIMESTAMP"
        )
        db.execute(
            "INSERT INTO device_sessions (id,user_id,refresh_hash,session_epoch,last_used_at) VALUES ('new-device',43,'hash',0,CURRENT_TIMESTAMP)"
        )
        db.execute(
            "INSERT INTO blueprint_source_events (id,owner_id,source_revision,request_id,body_digest,kind,payload_json) VALUES ('new-subject',42,2,'new-command','new-digest','CONTEXT_OPENED','{}')"
        )
        db.execute("UPDATE first_plan_runtime_authorities SET generation=4,state='DISABLED'")
    # Restart with the original admitted anchor, never recapture new rows.
    restarted = create_qa_app(cfg)
    for current in (app, restarted):
        async with httpx.AsyncClient(
            transport=httpx.ASGITransport(current), base_url="https://qa.invalid"
        ) as client:
            response = await client.get("/__qa_version")
            assert response.status_code == 200
            assert response.json()["ownership_anchor_sha256"] == cfg.ownership_anchor_sha256
            assert response.json()["authority"]["generation"] == 4
            assert (
                "subject-preserved" not in response.text and "device-preserved" not in response.text
            )
            assert "qa02-assigned" not in response.text
            assert (await client.get("/__qa_health")).status_code == 200
            assert (await client.get("/api/mobile/v1/me/sessions")).status_code == 200


@pytest.mark.parametrize("damage", ["missing", "unknown_digest", "malformed", "other_environment"])
def test_unknown_or_malformed_admission_cannot_start_facade_or_writer(
    qa_database, bundle, monkeypatch, tmp_path, damage
):
    from dataclasses import replace

    from tools.qa_delivery import server

    cfg = config(qa_database, bundle)
    if damage == "missing":
        cfg = replace(cfg, ownership_anchor={})
    elif damage == "unknown_digest":
        cfg = replace(cfg, ownership_anchor_sha256="a" * 64)
    elif damage == "malformed":
        cfg = replace(cfg, ownership_anchor={**cfg.ownership_anchor, "device_sessions": []})
    else:
        cfg = replace(cfg, environment_id="qa-other")
    monkeypatch.setattr(
        server.subprocess, "Popen", lambda *a, **kw: pytest.fail("writer started before admission")
    )
    with pytest.raises(ValueError):
        server.create_qa_app(cfg)
    with pytest.raises(ValueError):
        server.supervise(cfg, "test-secret", tmp_path / "config", 8080)


def test_feature_config_private_references_and_distinct_child_environments(tmp_path):
    from tools.qa_delivery.server import (
        QAConfig,
        _child_environment,
        _facade_environment,
        load_feature_config,
    )

    tmp_path.chmod(0o700)
    refs = {}
    for name in ("NUT", "LIBRARY", "BUILDER"):
        key = tmp_path / (name + ".key")
        key.write_text("synthetic-signing-" + name + "-" * 40)
        key.chmod(0o600)
        refs[name] = {"identity": "qa-rel03-" + name.lower(), "signing_key_file": str(key)}
    source = tmp_path / "features.json"
    raw = {
        "schema_version": "qa-feature-config/1.0.0",
        "included_features": ["BODY", "NUT", "LIBRARY", "BUILDER"],
        "signatures": refs,
    }
    source.write_text(json.dumps(raw))
    source.chmod(0o600)
    env, profiles = load_feature_config(source)
    c = QAConfig(
        tmp_path / "db",
        tmp_path / "bundle",
        "qa-isolated",
        "a" * 40,
        feature_environment=env,
        feature_profiles=profiles,
    )
    backend = _child_environment(c, "private-synthetic-secret")
    facade = _facade_environment()
    assert backend["BODY_ASSESSMENT_ENABLED"] == "true"
    assert backend["NUTRITION_MANUAL_CONTROLLED_TEST_ENABLED"] == "true"
    assert backend["PROGRAM_BUILDER_SIGNING_KEY"].startswith("synthetic-signing-BUILDER")
    assert not any(
        k.startswith(("BODY_", "NUTRITION_", "LIBRARY_", "PROGRAM_BUILDER_")) for k in facade
    )
    assert "APP_SECRET_KEY" not in facade and "DATABASE_URL" not in facade
    assert not any("SIGNING_KEY" in k for k in profiles)
    assert set(profiles) == {"BODY", "NUT", "LIBRARY", "BUILDER"}
    for mutation in ("unknown", "duplicate", "shared_key", "permissions", "link"):
        changed = json.loads(json.dumps(raw))
        if mutation == "unknown":
            changed["ambient"] = True
        if mutation == "duplicate":
            changed["included_features"].append("BODY")
        if mutation == "shared_key":
            changed["signatures"]["NUT"] = refs["LIBRARY"]
        if mutation == "permissions":
            source.chmod(0o644)
        if mutation == "link":
            link = tmp_path / "linked.key"
            link.symlink_to(refs["NUT"]["signing_key_file"])
            changed["signatures"]["NUT"]["signing_key_file"] = str(link)
        source.write_text(json.dumps(changed))
        with pytest.raises(ValueError, match="qa_feature"):
            load_feature_config(source)
        source.chmod(0o600)
    source.write_text('{"schema_version":"qa-feature-config/1.0.0","schema_version":"other"}')
    with pytest.raises(ValueError, match="qa_feature"):
        load_feature_config(source)


def test_plan_only_environment_remains_without_feature_flags(tmp_path):
    from tools.qa_delivery.server import QAConfig, _child_environment

    c = QAConfig(tmp_path / "db", tmp_path / "bundle", "qa-isolated", "a" * 40)
    env = _child_environment(c, "synthetic-secret")
    assert not any(
        k.startswith(("BODY_", "NUTRITION_", "LIBRARY_", "PROGRAM_BUILDER_")) for k in env
    )


def test_real_supervisor_serves_explicit_families_with_separate_consent(
    qa_database, bundle, tmp_path
):
    import os
    import socket
    import time

    from app.services.auth import hash_password
    from tools.qa_delivery.ownership import anchor_digest, capture_anchor
    from tools.qa_delivery.server import _source_sha

    tmp_path.chmod(0o700)
    with sqlite3.connect(qa_database) as db:
        db.execute(
            "UPDATE users SET password_hash=? WHERE id=42",
            (hash_password("synthetic-qa-password"),),
        )

    def private(name, value):
        path = tmp_path / name
        path.write_text(value)
        path.chmod(0o600)
        return path

    refs = {}
    for family in ("NUT", "LIBRARY", "BUILDER"):
        refs[family] = {
            "identity": "qa-rel03-" + family.lower(),
            "signing_key_file": str(private(family + ".key", "synthetic-" + family + "-" * 40)),
        }
    features = private(
        "features.json",
        json.dumps(
            {
                "schema_version": "qa-feature-config/1.0.0",
                "included_features": ["BODY", "NUT", "LIBRARY", "BUILDER"],
                "signatures": refs,
            }
        ),
    )
    anchor = capture_anchor(qa_database, "qa-rel03-isolated")
    cfg = private(
        "config.json",
        json.dumps(
            dict(
                db_path=str(qa_database),
                bundle_root=str(bundle),
                environment_id="qa-rel03-isolated",
                source_sha=_source_sha(),
                data_scope="SYNTHETIC_ONLY",
                access_file=str(
                    private(
                        "access.json",
                        json.dumps({"signup_users": [], "login_users": ["qa02-assigned"]}),
                    )
                ),
                secret_file=str(private("secret", "synthetic-app-secret-" + "s" * 40)),
                ownership_anchor_file=str(private("anchor.json", json.dumps(anchor))),
                ownership_anchor_sha256=anchor_digest(anchor),
                feature_config_file=str(features),
            )
        ),
    )
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    child = subprocess.Popen(
        [
            sys.executable,
            "-m",
            "tools.qa_delivery.server",
            "--config",
            str(cfg),
            "--port",
            str(port),
        ],
        cwd=ROOT,
        env={"PATH": os.environ["PATH"], "PYTHONPATH": str(ROOT)},
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
    )
    try:
        with httpx.Client(
            base_url=f"http://127.0.0.1:{port}", trust_env=False, timeout=5
        ) as client:
            deadline = time.monotonic() + 20
            while True:
                assert child.poll() is None, child.stderr.read().decode()
                try:
                    response = client.get("/__qa_version")
                    if response.status_code == 200:
                        break
                except httpx.TransportError:
                    pass
                assert time.monotonic() < deadline, "QA facade did not start"
                time.sleep(0.05)
            assert set(response.json()["feature_profiles"]) == {"BODY", "NUT", "LIBRARY", "BUILDER"}
            while True:
                try:
                    login = client.post(
                        "/api/mobile/v1/auth/login",
                        json={
                            "username": "qa02-assigned",
                            "password": "synthetic-qa-password",
                            "device_label": "synthetic-release-test",
                        },
                    )
                    if login.status_code == 200:
                        break
                except httpx.TransportError:
                    pass
                assert time.monotonic() < deadline, "canonical backend did not start"
                time.sleep(0.05)
            headers = {"Authorization": "Bearer " + login.json()["access_token"]}
            body_headers = {**headers, "X-Auren-Body-Contract": "body-measurements/1.0.0"}
            nut_headers = {**headers, "X-Auren-Nutrition-Contract": "nutrition-manual/1.0.0"}
            assert (
                client.get("/api/mobile/v1/me/body/consent", headers=body_headers).json()["granted"]
                is False
            )
            assert (
                client.get("/api/mobile/v1/me/body/measurements", headers=body_headers).status_code
                == 403
            )
            caps = client.get(
                "/api/mobile/v1/me/nutrition/capabilities", headers=nut_headers
            ).json()
            assert caps["state"] == "AVAILABLE" and caps["can_write"] is False
            assert caps["assisted_modes"] == []
            for path, header, version in [
                ("/api/mobile/v1/me/library", "X-Auren-Library-Contract", "owned-library/1.0.0"),
                (
                    "/api/mobile/v1/me/program-builder/programs",
                    "X-Auren-Program-Builder",
                    "program-builder/1.0.0",
                ),
            ]:
                result = client.get(path, headers={**headers, header: version})
                assert result.status_code == 200, result.text
    finally:
        child.terminate()
        try:
            child.wait(timeout=15)
        except subprocess.TimeoutExpired:
            child.kill()
            child.wait()
        child.stderr.close()


def test_private_feature_fifo_refuses_without_blocking_before_ssh_deadline(tmp_path):
    import os

    tmp_path.chmod(0o700)
    fifo = tmp_path / "not-a-regular-key"
    os.mkfifo(fifo, 0o600)
    code = 'from pathlib import Path; from tools.qa_delivery.server import _private_feature_text; _private_feature_text(Path(__import__("sys").argv[1]))'
    timed_out = False
    try:
        result = subprocess.run(
            [sys.executable, "-c", code, str(fifo)],
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=2,
        )
    except subprocess.TimeoutExpired:
        timed_out = True
    assert not timed_out, "private FIFO must refuse before any blocking open"
    assert result.returncode != 0 and "qa_feature_private_reference_required" in result.stderr


def test_ops02_initialization_uses_empty_migration_and_never_overwrites_state(tmp_path, bundle):
    import os
    import secrets

    tmp_path.chmod(0o700)
    config_file = tmp_path / "initialize.json"
    accounts = tmp_path / "accounts.json"
    accounts.write_text(
        json.dumps(
            [
                {"username": "qa02-rel03-local-a", "password": secrets.token_urlsafe(32)},
                {"username": "qa02-rel03-local-b", "password": secrets.token_urlsafe(32)},
            ]
        )
    )
    auth = tmp_path / "auth.key"
    auth.write_text(secrets.token_urlsafe(48))
    source = subprocess.check_output(
        ["git", "-C", str(ROOT), "rev-parse", "HEAD"], text=True
    ).strip()
    config_file.write_text(
        json.dumps(
            {
                "schema_version": "qa-initialization/1.0.0",
                "source_sha": source,
                "environment_id": "qa-rel03-local-init",
                "approval_ref": "SYNTHETIC_LOCAL_TEST_ONLY",
                "accounts_file": str(accounts),
                "auth_secret_file": str(auth),
                "data_dir": str(tmp_path),
                "bundle_root": str(bundle),
                "science_mode": "ACTIVE_PUBLISHED",
            }
        )
    )
    for path in (config_file, accounts, auth):
        path.chmod(0o600)
    env = {"PATH": os.environ["PATH"], "PYTHONPATH": str(ROOT), "PYTHONDONTWRITEBYTECODE": "1"}
    args = [sys.executable, "-m", "tools.qa_delivery.initialization", "--config", str(config_file)]
    first = subprocess.run(args, cwd=tmp_path, env=env, capture_output=True, text=True, timeout=45)
    assert first.returncode == 0, first.stderr[-1000:]
    receipt = json.loads(first.stdout)
    assert receipt["schema"] == "program_builder_operations_01" and receipt["accounts"] == 2
    assert receipt["science_state"] == "ACTIVE" and receipt["authority_generation"] == 1
    with sqlite3.connect(tmp_path / "state" / "qa.db") as db:
        assert db.execute("SELECT count(*) FROM users").fetchone() == (2,)
        assert db.execute("SELECT count(*) FROM device_sessions").fetchone() == (2,)
        assert db.execute("SELECT count(*) FROM exercises").fetchone()[0] > 0
        assert db.execute("SELECT count(*) FROM body_measurements").fetchone() == (0,)
        assert db.execute("SELECT count(*) FROM nutrition_day_revisions_v1").fetchone() == (0,)
        assert db.execute("PRAGMA foreign_key_check").fetchall() == []
    second = subprocess.run(args, cwd=tmp_path, env=env, capture_output=True, text=True, timeout=10)
    assert second.returncode != 0 and "refused" in second.stderr
    assert auth.read_text() not in first.stdout + first.stderr + second.stdout + second.stderr


@pytest.fixture
def sci_boundary(tmp_path, monkeypatch):
    """Real files/openat/bytes; root, RO mount and Linux identity are OS witnesses.

    This is a synthetic trust-boundary test, never an operational profile.
    The canonical profile/source validator itself is not mocked.
    """
    import hashlib
    import os
    from dataclasses import asdict
    from types import SimpleNamespace

    from app.services.muscle_observed_load import supervisor as runtime
    from app.services.muscle_observed_load.limits import ReadLimits
    from tools.qa_delivery import server

    trusted = tmp_path / "trusted-root"
    leaf = trusted / "etc/auren-sci/runtime-profile.json"
    leaf.parent.mkdir(parents=True)
    monkeypatch.setattr(
        runtime, "sys", SimpleNamespace(platform="linux", executable=sys.executable)
    )
    source = server._source_sha()
    monkeypatch.setattr(server, "_source_sha", lambda: source)
    raw = dict(
        qualification_state="QUALIFIED",
        qualification_ref="SCI-OPS-QUALIFY-EXACT-20261128",
        qualification_proof_sha256=hashlib.sha256(b"synthetic trust boundary only").hexdigest(),
        fingerprint=runtime.fingerprint(),
        limits=asdict(ReadLimits()),
        source_pins={
            name: hashlib.sha256((runtime.ROOT / name).read_bytes()).hexdigest()
            for name in runtime._REQUIRED
        },
        http_processes=1,
        container_memory_bytes=2147483648,
        source_sha=source,
    )
    leaf.write_text(json.dumps(raw))
    leaf.chmod(0o440)
    nodes = {
        (p.stat().st_dev, p.stat().st_ino) for p in [trusted, trusted / "etc", leaf.parent, leaf]
    }
    state = {"root": True, "ro": True, "acl": False, "replace_on_validate": False}
    original_open, original_stat, original_vfs = os.open, os.fstat, os.fstatvfs
    original_attrs = getattr(os, "listxattr", lambda fd: [])

    def opened(path, flags, mode=0o777, *, dir_fd=None):
        if str(path) == "/" and dir_fd is None:
            path = trusted
        elif str(path) == "/etc/auren-sci/runtime-profile.json" and dir_fd is None:
            path = leaf
        return original_open(path, flags, mode, dir_fd=dir_fd)

    def metadata(fd):
        info = original_stat(fd)
        if (info.st_dev, info.st_ino) in nodes:
            attrs = {name: getattr(info, name) for name in dir(info) if name.startswith("st_")}
            attrs["st_uid"] = 0 if state["root"] else 12345
            return SimpleNamespace(**attrs)
        return info

    def attrs(fd, *a, **kw):
        if isinstance(fd, int) and state["acl"]:
            return ["system.posix_acl_access"]
        return original_attrs(fd, *a, **kw)

    def vfs(fd):
        info = original_stat(fd)
        if (info.st_dev, info.st_ino) in nodes:
            return SimpleNamespace(f_flag=os.ST_RDONLY if state["ro"] else 0)
        return original_vfs(fd)

    monkeypatch.setattr(os, "open", opened)
    monkeypatch.setattr(os, "fstat", metadata)
    monkeypatch.setattr(os, "fstatvfs", vfs)
    monkeypatch.setattr(os, "listxattr", attrs, raising=False)

    def write(profile=None):
        leaf.chmod(0o600)
        leaf.write_text(json.dumps(profile if profile is not None else raw))
        leaf.chmod(0o440)
        return {
            "profile_file": "/etc/auren-sci/runtime-profile.json",
            "profile_sha256": hashlib.sha256(leaf.read_bytes()).hexdigest(),
        }

    return SimpleNamespace(
        profile=raw,
        leaf=leaf,
        state=state,
        descriptor=write(),
        write=write,
        source=source,
        runtime=runtime,
    )


def sci_configuration(qa_database, bundle, tmp_path, source, descriptor=None):
    from tools.qa_delivery.ownership import anchor_digest, capture_anchor

    folder = tmp_path / "control"
    folder.mkdir(mode=0o700)
    secret = folder / "secret"
    secret.write_text("synthetic-control-only-" + "x" * 40)
    secret.chmod(0o600)
    access = folder / "access.json"
    access.write_text('{"signup_users":[],"login_users":[]}')
    access.chmod(0o600)
    anchor = capture_anchor(qa_database, "qa-rel03-isolated")
    p = folder / "anchor.json"
    p.write_text(json.dumps(anchor))
    p.chmod(0o600)
    raw = {
        "db_path": str(qa_database),
        "bundle_root": str(bundle),
        "environment_id": "qa-rel03-isolated",
        "source_sha": source,
        "ownership_anchor_file": str(p),
        "ownership_anchor_sha256": anchor_digest(anchor),
        "secret_file": str(secret),
        "access_file": str(access),
        "data_scope": "SYNTHETIC_ONLY",
    }
    if descriptor is not None:
        raw["muscle_observed_load_runtime"] = descriptor
    path = folder / "config.json"
    path.write_text(json.dumps(raw))
    path.chmod(0o600)
    return path, raw


def test_explicit_sci_descriptor_admits_real_profile_and_only_backend_env(
    qa_database, bundle, tmp_path, sci_boundary, monkeypatch
):
    import os

    from tools.qa_delivery import server

    path, raw = sci_configuration(
        qa_database, bundle, tmp_path, sci_boundary.source, sci_boundary.descriptor
    )
    before = qa_database.read_bytes()
    cfg, secret = server._load_config(path)
    env = server._child_environment(cfg, secret)
    expected = {
        "MUSCLE_OBSERVED_LOAD_ENABLED": "true",
        "MUSCLE_OBSERVED_LOAD_PROFILE_PATH": sci_boundary.descriptor["profile_file"],
        "MUSCLE_OBSERVED_LOAD_PROFILE_SHA256": sci_boundary.descriptor["profile_sha256"],
    }
    assert {k: v for k, v in env.items() if k.startswith("MUSCLE_OBSERVED_LOAD_")} == expected
    assert not any(k.startswith("MUSCLE_OBSERVED_LOAD_") for k in server._facade_environment())
    assert cfg.feature_profiles == {}
    assert qa_database.read_bytes() == before
    for key in expected:
        monkeypatch.setenv(key, "untrusted-ambient")
    assert {
        k: v for k, v in server._child_environment(cfg, secret).items() if k in expected
    } == expected
    del raw["muscle_observed_load_runtime"]
    path.write_text(json.dumps(raw))
    withdrawn, _ = server._load_config(path)
    assert not any(
        k.startswith("MUSCLE_OBSERVED_LOAD_") for k in server._child_environment(withdrawn, secret)
    )
    assert all(os.environ[key] == "untrusted-ambient" for key in expected)


@pytest.mark.parametrize(
    "damage",
    [
        "unknown",
        "missing",
        "empty",
        "none",
        "relative",
        "other_path",
        "digest",
        "source",
        "nonqualified",
        "test",
        "fixture",
        "badproof",
        "policy",
        "pins",
        "fingerprint",
        "permissions",
        "parent_write",
        "owner",
        "acl",
        "rw_mount",
        "hardlink",
        "symlink",
        "parent_link",
    ],
)
def test_sci_descriptor_refuses_untrusted_or_unqualified_profile(sci_boundary, damage):
    from tools.qa_delivery import server

    f = sci_boundary
    d = dict(f.descriptor)
    p = dict(f.profile)
    if damage == "unknown":
        d["enabled"] = True
    if damage == "missing":
        del d["profile_sha256"]
    if damage == "empty":
        d = {}
    if damage == "none":
        d = None
    if damage == "relative":
        d["profile_file"] = "runtime-profile.json"
    if damage == "other_path":
        d["profile_file"] = "/tmp/runtime-profile.json"
    if damage == "digest":
        d["profile_sha256"] = "0" * 64
    if damage == "source":
        p["source_sha"] = "b" * 40
    if damage == "nonqualified":
        p["qualification_state"] = "HOLD"
    if damage == "test":
        p["qualification_ref"] = "TEST_ONLY_NOT_OPERATIONAL"
    if damage == "fixture":
        p["qualification_ref"] = "SCI_FIXTURE"
    if damage == "badproof":
        p["qualification_proof_sha256"] = "not-attested"
    if damage == "policy":
        p["limits"] = {**p["limits"], "cpu_soft": 3}
    if damage == "pins":
        p["source_pins"] = {}
    if damage == "fingerprint":
        p["fingerprint"] = {**p["fingerprint"], "python": "0.0.0"}
    if damage in {
        "source",
        "nonqualified",
        "test",
        "fixture",
        "badproof",
        "policy",
        "pins",
        "fingerprint",
    }:
        d = f.write(p)
    if damage == "permissions":
        f.leaf.chmod(0o640)
    if damage == "parent_write":
        f.leaf.parent.chmod(0o777)
    if damage == "owner":
        f.state["root"] = False
    if damage == "acl":
        f.state["acl"] = True
    if damage == "rw_mount":
        f.state["ro"] = False
    if damage == "hardlink":
        (f.leaf.parent / "extra-link").hardlink_to(f.leaf)
    if damage == "symlink":
        data = f.leaf.read_bytes()
        f.leaf.unlink()
        other = f.leaf.parent / "other"
        other.write_bytes(data)
        f.leaf.symlink_to(other)
    if damage == "parent_link":
        original = f.leaf.parent
        other = original.with_name("elsewhere")
        original.rename(other)
        original.symlink_to(other, target_is_directory=True)
    with pytest.raises(ValueError, match="qa_sci_runtime_configuration_refused"):
        server._sci_runtime_environment(d, f.source)


def test_sci_env_cannot_be_injected_through_feature_environment(tmp_path, monkeypatch):
    from tools.qa_delivery.server import QAConfig, _child_environment

    monkeypatch.setenv("MUSCLE_OBSERVED_LOAD_ENABLED", "true")
    cfg = QAConfig(
        tmp_path / "db",
        tmp_path / "science",
        "qa-test",
        "a" * 40,
        feature_environment={
            "MUSCLE_OBSERVED_LOAD_ENABLED": "true",
            "muscle_observed_load_profile_path": "/tmp/forged",
            "BODY_ASSESSMENT_ENABLED": "true",
        },
    )
    env = _child_environment(cfg, "synthetic-secret")
    assert not any(k.upper().startswith("MUSCLE_OBSERVED_LOAD_") for k in env)
    assert env["BODY_ASSESSMENT_ENABLED"] == "true"


@pytest.mark.parametrize("change", ["profile_bytes", "source_sha", "mount", "permissions"])
def test_sci_authority_is_readmitted_before_backend_launch(
    qa_database, bundle, tmp_path, sci_boundary, monkeypatch, change
):
    from tools.qa_delivery import server

    f = sci_boundary
    path, _ = sci_configuration(qa_database, bundle, tmp_path, f.source, f.descriptor)
    config, secret = server._load_config(path)
    if change == "profile_bytes":
        f.write({**f.profile, "qualification_ref": "DIFFERENT-AUTHORITY"})
    elif change == "source_sha":
        monkeypatch.setattr(server, "_source_sha", lambda: "f" * 40)
    elif change == "mount":
        f.state["ro"] = False
    else:
        f.leaf.chmod(0o640)
    with pytest.raises(ValueError, match="qa_sci_runtime_configuration_refused"):
        server._child_environment(config, secret)


def test_profile_replacement_during_admission_is_refused(sci_boundary, monkeypatch):
    from tools.qa_delivery import server

    f = sci_boundary
    original = f.runtime.load_runtime_profile

    def replaced(*args, **kwargs):
        result = original(*args, **kwargs)
        new = f.leaf.with_name("replacement")
        new.write_bytes(f.leaf.read_bytes())
        new.chmod(0o440)
        new.replace(f.leaf)
        return result

    monkeypatch.setattr(f.runtime, "load_runtime_profile", replaced)
    with pytest.raises(ValueError, match="qa_sci_runtime_configuration_refused"):
        server._sci_runtime_environment(f.descriptor, f.source)


@pytest.mark.parametrize("damage", ["public_file", "public_parent", "symlink", "none", "empty"])
def test_sci_digest_requires_private_explicit_config(
    qa_database, bundle, tmp_path, sci_boundary, damage
):
    from tools.qa_delivery import server

    path, raw = sci_configuration(
        qa_database, bundle, tmp_path, sci_boundary.source, sci_boundary.descriptor
    )
    if damage == "public_file":
        path.chmod(0o644)
    elif damage == "public_parent":
        path.parent.chmod(0o755)
    elif damage == "symlink":
        alias = path.with_name("alias.json")
        alias.symlink_to(path)
        path = alias
    else:
        raw["muscle_observed_load_runtime"] = None if damage == "none" else {}
        path.write_text(json.dumps(raw))
    with pytest.raises(ValueError, match="qa_sci_runtime_configuration_refused"):
        server._load_config(path)


def test_sci_and_four_existing_feature_profiles_coexist(
    qa_database, bundle, tmp_path, sci_boundary
):
    from tools.qa_delivery import server
    from tools.qa_delivery.releases import FEATURE_PROFILES

    path, raw = sci_configuration(
        qa_database, bundle, tmp_path, sci_boundary.source, sci_boundary.descriptor
    )
    signatures = {}
    for family in ("NUT", "LIBRARY", "BUILDER"):
        key = path.parent / (family + ".key")
        key.write_text("synthetic-" + family + "-" * 40)
        key.chmod(0o600)
        signatures[family] = {
            "identity": "qa-rel03-" + family.lower(),
            "signing_key_file": str(key),
        }
    features = path.parent / "features.json"
    features.write_text(
        json.dumps(
            {
                "schema_version": "qa-feature-config/1.0.0",
                "included_features": ["BODY", "NUT", "LIBRARY", "BUILDER"],
                "signatures": signatures,
            }
        )
    )
    features.chmod(0o600)
    raw["feature_config_file"] = str(features)
    path.write_text(json.dumps(raw))
    cfg, secret = server._load_config(path)
    env = server._child_environment(cfg, secret)
    assert cfg.feature_profiles == FEATURE_PROFILES
    assert env["BODY_ASSESSMENT_ENABLED"] == "true"
    for flag in ("NUTRITION_MANUAL", "LIBRARY", "PROGRAM_BUILDER"):
        assert env[flag + "_CONTROLLED_TEST_ENABLED"] == "true"
    assert env["MUSCLE_OBSERVED_LOAD_ENABLED"] == "true"
    assert sci_boundary.descriptor["profile_sha256"] not in repr(cfg)


def test_sci_validate_only_never_launches_and_errors_are_redacted(
    qa_database, bundle, tmp_path, sci_boundary, monkeypatch, capsys
):
    from tools.qa_delivery import server

    path, raw = sci_configuration(
        qa_database, bundle, tmp_path, sci_boundary.source, sci_boundary.descriptor
    )
    monkeypatch.setattr(sys, "argv", ["qa-launcher", "--config", str(path), "--validate-only"])
    monkeypatch.setattr(server, "supervise", lambda *a, **kw: pytest.fail("unexpected launch"))
    server.main()
    assert capsys.readouterr().out.strip() == "QA_CONFIG_VALIDATED_NO_SERVICE_STARTED"
    raw["muscle_observed_load_runtime"]["profile_file"] = "/private/never-disclose"
    path.write_text(json.dumps(raw))
    with pytest.raises(SystemExit) as exc:
        server.main()
    assert exc.value.code == 1
    output = capsys.readouterr()
    assert output.err == "qa_unsafe_environment_or_configuration_refused\n"
    assert not output.out
