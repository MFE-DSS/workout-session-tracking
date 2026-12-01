"""MOB-00 — the native feature migration map stays exhaustive (spec `mobile/feature-migration-map`).

Every route the web app mounts belongs to exactly one user feature of the inventory, and
the inventory names no route the app no longer mounts. A route added without being
classified fails here, in the same commit — that is the point: the migration backlog
cannot silently lose a capability.

The mounted routes are read from the app built by the `client` fixture, never from a
direct `from app.main import app`: the fixture purges every `app.*` module, so a direct
import can yield an app with no business router mounted, and the verdict would depend on
the test order (see `test_no_internal_link_traverses_a_redirect.py`).
"""

from __future__ import annotations

from collections import Counter
from pathlib import Path

import pytest
import yaml
from starlette.routing import Mount

ROOT = Path(__file__).resolve().parent.parent
#: the change folder while it is open; the living spec once the change is archived
CANDIDATES = (
    ROOT / "openspec" / "changes" / "native-feature-migration-map" / "inventory.yaml",
    ROOT / "openspec" / "specs" / "mobile" / "feature-migration-map" / "inventory.yaml",
)
FIELDS = (
    "feature",
    "legacy_location",
    "domain_owner",
    "api",
    "data",
    "user_actions",
    "native_destination",
    "status",
    "dependencies",
    "visual_assets",
    "migration_risk",
)
STATUSES = {"KEEP_DOMAIN", "REWRITE_NATIVE", "WEB_ONLY", "DEPRECATE", "BLOCKED"}
PROPOSABLE = {"WEB_ONLY", "DEPRECATE"}


def _inventory() -> dict:
    path = next((p for p in CANDIDATES if p.exists()), None)
    assert path is not None, f"inventory not found in {[str(p) for p in CANDIDATES]}"
    return yaml.safe_load(path.read_text(encoding="utf-8"))


def route_key(route, prefix: str = "") -> str:
    """`METHOD /path` for a route, `MOUNT /path` for a mount — HEAD is implied by GET."""
    if isinstance(route, Mount):
        return f"MOUNT {prefix}{route.path}"
    methods = sorted((getattr(route, "methods", None) or set()) - {"HEAD"})
    return f"{' '.join(methods)} {prefix}{route.path}"


def mounted_routes(routes, prefix: str = "") -> set[str]:
    """Every mounted route, whatever the FastAPI version.

    FastAPI 0.135 flattens `include_router` into `app.routes`; the locked 0.141 keeps
    each included router as one entry (`original_router` + `include_context.prefix`).
    Reading only the top level passed locally and failed in CI (PR #339).
    """
    keys: set[str] = set()
    for route in routes:
        inner = getattr(route, "original_router", None)
        if inner is not None:
            keys |= mounted_routes(inner.routes, prefix + route.include_context.prefix)
        else:
            keys.add(route_key(route, prefix))
    return keys


def shape_errors(feature: dict) -> list[str]:
    """What is wrong with one inventory entry (empty = well formed)."""
    errors = [f"missing field {f!r}" for f in FIELDS if f not in feature]
    status = feature.get("status")
    if status not in STATUSES:
        errors.append(f"unknown status {status!r}")
    if status == "BLOCKED" and not feature.get("dependencies"):
        errors.append("BLOCKED without a named dependency")
    if feature.get("proposed") and status not in PROPOSABLE:
        errors.append(f"only {sorted(PROPOSABLE)} can be a proposal, not {status!r}")
    return errors


def coverage_gaps(mounted: set[str], inventory: dict) -> dict[str, list[str]]:
    """Routes mounted but not inventoried, inventoried but not mounted, inventoried twice, stale exclusions."""
    listed = Counter(r for f in inventory["features"] for r in f.get("routes", []))
    excluded = set(inventory.get("excluded_routes", []))
    return {
        "unclassified": sorted(mounted - set(listed) - excluded),
        "ghosts": sorted(set(listed) - mounted),
        "twice": sorted(r for r, n in listed.items() if n > 1),
        "stale_exclusions": sorted(excluded - mounted),
    }


def test_every_entry_is_well_formed():
    offenders = {
        f.get("id", "?"): shape_errors(f) for f in _inventory()["features"] if shape_errors(f)
    }
    assert not offenders, offenders


def test_entry_ids_are_unique():
    ids = Counter(f["id"] for f in _inventory()["features"])
    assert not [i for i, n in ids.items() if n > 1], ids


def test_every_mounted_route_is_inventoried_exactly_once(client):
    gaps = coverage_gaps(mounted_routes(client.app.routes), _inventory())
    assert not any(gaps.values()), gaps


# ── the guard bites ─────────────────────────────────────────────────────────

GOOD = {f: [] for f in FIELDS} | {"feature": "x", "status": "REWRITE_NATIVE"}


def test_a_missing_field_is_named():
    bad = {k: v for k, v in GOOD.items() if k != "api"}
    assert shape_errors(bad) == ["missing field 'api'"]


def test_an_unknown_status_is_refused():
    assert shape_errors(GOOD | {"status": "LATER"}) == ["unknown status 'LATER'"]


def test_a_block_without_a_cause_is_refused():
    assert shape_errors(GOOD | {"status": "BLOCKED"}) == ["BLOCKED without a named dependency"]


def test_only_a_retirement_or_web_only_can_be_a_proposal():
    assert shape_errors(GOOD | {"proposed": True}), "a REWRITE_NATIVE proposal must be refused"
    assert not shape_errors(GOOD | {"status": "WEB_ONLY", "proposed": True})


def test_an_unclassified_route_is_caught():
    inv = {"features": [{"routes": ["GET /a"]}], "excluded_routes": []}
    assert coverage_gaps({"GET /a", "POST /b"}, inv)["unclassified"] == ["POST /b"]


def test_a_ghost_route_is_caught():
    inv = {"features": [{"routes": ["GET /a", "GET /gone"]}], "excluded_routes": []}
    assert coverage_gaps({"GET /a"}, inv)["ghosts"] == ["GET /gone"]


def test_a_route_listed_twice_is_caught():
    inv = {"features": [{"routes": ["GET /a"]}, {"routes": ["GET /a"]}], "excluded_routes": []}
    assert coverage_gaps({"GET /a"}, inv)["twice"] == ["GET /a"]


def test_a_stale_exclusion_is_caught():
    inv = {"features": [{"routes": ["GET /a"]}], "excluded_routes": ["GET /docs-gone"]}
    assert coverage_gaps({"GET /a"}, inv)["stale_exclusions"] == ["GET /docs-gone"]


def test_routes_of_an_unflattened_included_router_are_read():
    """The locked FastAPI keeps included routers whole: their routes must still be counted."""

    class _Route:
        def __init__(self, methods, path):
            self.methods, self.path = methods, path

    class _Router:
        routes = [_Route({"GET"}, "/mission"), _Route({"POST"}, "/sessions")]

    class _Context:
        prefix = "/api/mobile/v1"

    class _Included:
        original_router = _Router()
        include_context = _Context()

    assert mounted_routes([_Route({"GET", "HEAD"}, "/healthz"), _Included()]) == {
        "GET /healthz",
        "GET /api/mobile/v1/mission",
        "POST /api/mobile/v1/sessions",
    }


@pytest.mark.parametrize("path", ["/openapi.json", "/api/docs"])
def test_route_key_drops_the_implied_head(path):
    class _R:
        methods = {"GET", "HEAD"}

    r = _R()
    r.path = path
    assert route_key(r) == f"GET {path}"


# GOV-TRACE-01: the real renderer resolves public references, never private custody.
@pytest.fixture()
def trace_renderer():
    import runpy

    return runpy.run_path(
        str(ROOT / "openspec/specs/mobile/feature-migration-map/render_inventory.py")
    )


def trace_function(module, name):
    fn = module.get(name)
    assert callable(fn), f"{name}: public trace behavior is not implemented"
    return fn


@pytest.mark.parametrize(
    "path,kind",
    [
        ("openspec/specs/mobile/example/spec.md", "spec"),
        ("openspec/changes/example/specs/mobile/example/spec.md", "spec"),
        ("openspec/changes/archive/2026-11-24-example/specs/mobile/example/spec.md", "spec"),
        ("openspec/changes/example/proposal.md", "change"),
        ("openspec/changes/archive/2026-11-24-example/proposal.md", "change"),
    ],
)
def test_trace_resolves_exact_openspec_reference_without_cwd(
    trace_renderer, tmp_path, monkeypatch, path, kind
):
    target = tmp_path / path
    target.parent.mkdir(parents=True)
    target.write_text("public evidence")
    elsewhere = tmp_path / "cwd"
    elsewhere.mkdir()
    monkeypatch.chdir(elsewhere)
    assert (
        trace_function(trace_renderer, "resolve_reference")(tmp_path, {"kind": kind, "path": path})
        == target
    )


@pytest.mark.parametrize(
    "path",
    [
        "/Users/operator/private.json",
        "C:/private.json",
        "~/.private",
        "../secret",
        "docs/../secret",
        "file:///private",
        "https://private.example/proof",
        "docs/%2e%2e/secret",
        "docs/a?token=x",
        "docs/a#fragment",
        "docs//a",
        "./docs/a",
    ],
)
def test_trace_rejects_noncanonical_private_reference(trace_renderer, tmp_path, path):
    with pytest.raises(ValueError, match="REFERENCE_PATH"):
        trace_function(trace_renderer, "resolve_reference")(
            tmp_path, {"kind": "source", "path": path}
        )


def test_trace_mutation_names_missing_path_and_restores(trace_renderer, tmp_path):
    resolve = trace_function(trace_renderer, "resolve_reference")
    (tmp_path / "proof.md").write_text("public")
    ref = {"kind": "source", "path": "proof.md"}
    before = resolve(tmp_path, ref)
    ref["path"] = "absent.md"
    with pytest.raises(ValueError, match="REFERENCE_MISSING.*absent.md"):
        resolve(tmp_path, ref)
    ref["path"] = "proof.md"
    assert resolve(tmp_path, ref) == before


def test_trace_does_not_fall_back_to_same_change_in_other_archive(trace_renderer, tmp_path):
    path = "openspec/changes/archive/2026-11-23-example/proposal.md"
    target = tmp_path / path
    target.parent.mkdir(parents=True)
    target.write_text("old")
    with pytest.raises(ValueError, match="REFERENCE_MISSING"):
        trace_function(trace_renderer, "resolve_reference")(
            tmp_path, {"kind": "change", "path": path.replace("23-", "24-")}
        )


@pytest.mark.parametrize(
    "path",
    [
        "docs/spec.md",
        "openspec/changes/archive/2026-99-99-example/specs/x/spec.md",
        "openspec/changes/archive/example/specs/x/spec.md",
    ],
)
def test_trace_spec_requires_real_spec_or_dated_archive_layout(trace_renderer, tmp_path, path):
    target = tmp_path / path
    target.parent.mkdir(parents=True)
    target.write_text("exists but not an admissible spec reference")
    with pytest.raises(ValueError, match="REFERENCE_LAYOUT"):
        trace_function(trace_renderer, "resolve_reference")(
            tmp_path, {"kind": "spec", "path": path}
        )


def test_trace_refuses_symlinked_file_and_parent(trace_renderer, tmp_path):
    real = tmp_path / "real"
    real.mkdir()
    (real / "proof.md").write_text("public")
    (tmp_path / "link").symlink_to(real, target_is_directory=True)
    (tmp_path / "proof.md").symlink_to(real / "proof.md")
    for path in ["link/proof.md", "proof.md"]:
        with pytest.raises(ValueError, match="REFERENCE_SYMLINK"):
            trace_function(trace_renderer, "resolve_reference")(
                tmp_path, {"kind": "source", "path": path}
            )


def test_trace_is_optional_for_existing_entries(trace_renderer, tmp_path):
    errors = trace_function(trace_renderer, "trace_errors")
    assert (
        errors({"features": [{"id": "legacy", "status": "REWRITE_NATIVE"}]}, repo_root=tmp_path)
        == []
    )


def test_trace_schema_and_broken_reference_are_not_silently_ignored(trace_renderer, tmp_path):
    errors = trace_function(trace_renderer, "trace_errors")
    feature = {
        "id": "documented-muscle-exposure",
        "traceability": {
            "schema_version": "capability-trace/1.0.0",
            "references": [{"kind": "source", "path": "absent.py"}],
            "receipts_ref": "absent.json",
        },
    }
    found = errors({"features": [feature]}, repo_root=tmp_path)
    assert any("REFERENCE_MISSING" in e and "absent.py" in e for e in found)
    feature["traceability"]["secret"] = "not-a-real-credential"
    assert any("TRACE_SCHEMA" in e for e in errors({"features": [feature]}, repo_root=tmp_path))


@pytest.fixture()
def trace_case(tmp_path):
    import hashlib
    import json

    proof = tmp_path / "proof.md"
    proof.write_text("Public synthetic fixture: source observed by a scoped receipt, not live OPS.")
    (tmp_path / "act.md").write_text("Synthetic authorization fixture, not an operator decision.")
    observed = {
        "observed_sha": "a" * 40,
        "attestation_scope": "CODE_MERGE",
        "source_ref": "proof.md",
        "source_sha256": hashlib.sha256(proof.read_bytes()).hexdigest(),
    }
    receipt = {
        "id": "r1",
        "axis": "code",
        "target": "native-consumer",
        "state": "MERGED",
        "supersedes": None,
        "declared_sha": "a" * 40,
        "observation": observed,
        "authorization_refs": [],
        "reason": None,
    }
    pack = {
        "schema_version": "capability-receipts/1.0.0",
        "capability_id": "documented-muscle-exposure",
        "receipts": [receipt],
    }
    feature = {k: [] for k in FIELDS} | {
        "id": "documented-muscle-exposure",
        "feature": "Documented work",
        "family": "progres",
        "routes": [],
        "status": "REWRITE_NATIVE",
        "native_destination": "MISSION → Travail documenté",
        "traceability": {
            "schema_version": "capability-trace/1.0.0",
            "references": [{"kind": "source", "path": "proof.md"}],
            "receipts_ref": "receipts.json",
        },
    }

    def write():
        (tmp_path / "receipts.json").write_text(json.dumps(pack))

    write()
    return tmp_path, feature, pack, write


def test_trace_current_axes_do_not_promote_each_other(trace_renderer, trace_case):
    root, feature, pack, write = trace_case
    pack["receipts"].append(
        {
            "id": "qa1",
            "axis": "qa",
            "target": "qa-backend",
            "state": "HOLD",
            "supersedes": None,
            "declared_sha": None,
            "observation": None,
            "authorization_refs": [],
            "reason": "NO_APPLICABLE_PUBLIC_EVIDENCE",
        }
    )
    write()
    assert (
        trace_function(trace_renderer, "trace_errors")({"features": [feature]}, repo_root=root)
        == []
    )
    states = trace_function(trace_renderer, "derive_trace")(feature, repo_root=root)
    assert states[("code", "native-consumer")]["state"] == "MERGED"
    assert states[("qa", "qa-backend")]["state"] == "HOLD"
    assert ("installation", "android-qa") not in states


@pytest.mark.parametrize(
    "fault,want",
    [
        ("sha", "RECEIPT_SHA"),
        ("hash", "EVIDENCE_DIGEST"),
        ("scope", "RECEIPT_SCOPE"),
        ("source", "REFERENCE_MISSING"),
        ("short_sha", "RECEIPT_SHA"),
        ("secret", "RECEIPT_SCHEMA"),
        ("observation_extra", "RECEIPT_OBSERVATION"),
        ("missing_observation", "RECEIPT_OBSERVATION"),
        ("axis", "RECEIPT_STATE"),
        ("target", "RECEIPT_STATE"),
        ("reason", "RECEIPT_SCHEMA"),
    ],
)
def test_trace_rejects_divergent_or_private_receipt(trace_renderer, trace_case, fault, want):
    root, feature, pack, write = trace_case
    r = pack["receipts"][0]
    if fault == "sha":
        r["observation"]["observed_sha"] = "b" * 40
    elif fault == "hash":
        r["observation"]["source_sha256"] = "b" * 64
    elif fault == "scope":
        r["observation"]["attestation_scope"] = "TEST_RUN"
    elif fault == "source":
        r["observation"]["source_ref"] = "missing.md"
    elif fault == "short_sha":
        r["declared_sha"] = "abc1234"
    elif fault == "secret":
        r["credential"] = "synthetic-not-a-secret"
    elif fault == "observation_extra":
        r["observation"]["user_data"] = {}
    elif fault == "missing_observation":
        r["observation"] = None
    elif fault == "axis":
        r["axis"] = "released"
    elif fault == "target":
        r["target"] = "unrelated-target"
    elif fault == "reason":
        r["reason"] = "a private free-text diagnostic"
    write()
    errors = trace_function(trace_renderer, "trace_errors")({"features": [feature]}, repo_root=root)
    assert any(want in e for e in errors), errors
    with pytest.raises(ValueError, match=want):
        trace_function(trace_renderer, "derive_trace")(feature, repo_root=root)


@pytest.mark.parametrize(
    "axis,target,state,scope",
    [
        ("qa", "qa-backend", "OBSERVED_DEPLOYED", "QA_RUNTIME"),
        ("installation", "android-qa", "OBSERVED_INSTALLED", "ANDROID_INSTALL"),
    ],
)
def test_trace_publication_requires_its_own_authority_and_target_proof(
    trace_renderer, trace_case, axis, target, state, scope
):
    import hashlib

    root, feature, pack, write = trace_case
    r = pack["receipts"][0]
    r.update(axis=axis, target=target, state=state)
    r["observation"]["attestation_scope"] = scope
    write()
    errors = trace_function(trace_renderer, "trace_errors")
    assert any(
        "RECEIPT_AUTHORIZATION" in e for e in errors({"features": [feature]}, repo_root=root)
    )
    r["authorization_refs"] = [
        {"path": "act.md", "sha256": hashlib.sha256((root / "act.md").read_bytes()).hexdigest()}
    ]
    write()
    assert errors({"features": [feature]}, repo_root=root) == []
    # A perfect CODE_MERGE receipt remains insufficient for the QA target.
    r["observation"]["attestation_scope"] = "CODE_MERGE"
    write()
    assert any("RECEIPT_SCOPE" in e for e in errors({"features": [feature]}, repo_root=root))


@pytest.mark.parametrize(
    "fault,want",
    [
        ("duplicate", "RECEIPT_DUPLICATE"),
        ("parent", "RECEIPT_PARENT"),
        ("self", "RECEIPT_CYCLE"),
        ("cycle", "RECEIPT_CYCLE"),
        ("branch", "RECEIPT_HEAD"),
        ("cross", "RECEIPT_PARENT"),
    ],
)
def test_trace_refuses_ambiguous_receipt_graph(trace_renderer, trace_case, fault, want):
    from copy import deepcopy

    root, feature, pack, write = trace_case
    first = pack["receipts"][0]
    second = deepcopy(first) | {"id": "r2", "supersedes": "r1"}
    if fault == "duplicate":
        pack["receipts"].append(deepcopy(first))
    elif fault == "parent":
        first["supersedes"] = "absent"
    elif fault == "self":
        first["supersedes"] = "r1"
    elif fault == "cycle":
        first["supersedes"] = "r2"
        pack["receipts"].append(second)
    elif fault == "branch":
        pack["receipts"] += [second, deepcopy(second) | {"id": "r3"}]
    elif fault == "cross":
        second.update(
            axis="qa", target="qa-backend", state="HOLD", observation=None, reason="OPERATOR_HOLD"
        )
        pack["receipts"].append(second)
    write()
    found = trace_function(trace_renderer, "trace_errors")({"features": [feature]}, repo_root=root)
    assert any(want in e for e in found), found


def test_trace_successor_updates_only_its_axis_without_editing_inventory(
    trace_renderer, trace_case
):
    import json
    from copy import deepcopy

    root, feature, pack, write = trace_case
    derive = trace_function(trace_renderer, "derive_trace")
    before_feature = json.dumps(feature, sort_keys=True)
    before = derive(feature, repo_root=root)
    successor = deepcopy(pack["receipts"][0]) | {
        "id": "r2",
        "state": "HOLD",
        "supersedes": "r1",
        "observation": None,
        "reason": "EVIDENCE_DIVERGENCE",
    }
    pack["receipts"].append(successor)
    write()
    assert derive(feature, repo_root=root)[("code", "native-consumer")]["state"] == "HOLD"
    assert before[("code", "native-consumer")]["state"] == "MERGED"
    assert json.dumps(feature, sort_keys=True) == before_feature


@pytest.mark.parametrize(
    "bad",
    [
        None,
        [],
        "private",
        {"schema_version": "wrong"},
        {"schema_version": "capability-receipts/1.0.0", "capability_id": "other", "receipts": []},
    ],
)
def test_trace_malformed_public_package_fails_closed(trace_renderer, trace_case, bad):
    import json

    root, feature, _, _ = trace_case
    (root / "receipts.json").write_text(json.dumps(bad))
    assert trace_function(trace_renderer, "trace_errors")({"features": [feature]}, repo_root=root)


def test_trace_duplicate_json_fields_are_not_admitted(trace_renderer, trace_case):
    root, feature, _, _ = trace_case
    (root / "receipts.json").write_text('{"receipts":[],"receipts":[]}')
    assert any(
        "RECEIPT_JSON" in e
        for e in trace_function(trace_renderer, "trace_errors")(
            {"features": [feature]}, repo_root=root
        )
    )


def test_trace_deep_missing_parent_is_a_diagnostic_not_a_crash(trace_renderer, trace_case):
    from copy import deepcopy

    root, feature, pack, write = trace_case
    first = pack["receipts"][0]
    first["supersedes"] = "r2"
    pack["receipts"].append(deepcopy(first) | {"id": "r2", "supersedes": "missing"})
    write()
    assert any(
        "RECEIPT_PARENT" in e
        for e in trace_function(trace_renderer, "trace_errors")(
            {"features": [feature]}, repo_root=root
        )
    )


def test_trace_positive_receipt_cannot_also_declare_operator_hold(trace_renderer, trace_case):
    root, feature, pack, write = trace_case
    pack["receipts"][0]["reason"] = "OPERATOR_HOLD"
    write()
    assert any(
        "RECEIPT_STATE" in e
        for e in trace_function(trace_renderer, "trace_errors")(
            {"features": [feature]}, repo_root=root
        )
    )


def test_trace_render_reports_separate_axes_and_source_scope(trace_renderer, trace_case):
    root, feature, _, _ = trace_case
    rendered = trace_renderer["render"](
        {"features": [feature], "base_sha": "fixture"}, repo_root=root
    )
    assert "Code livré — reçu MERGED" in rendered
    assert "QA — UNKNOWN" in rendered
    assert "Installation — UNKNOWN" in rendered
    assert "CODE_MERGE" in rendered
    assert "Cohérence structurelle" in rendered
    assert "autorisation implicite" in rendered


def test_trace_render_fails_closed_before_producing_status(trace_renderer, trace_case):
    root, feature, pack, write = trace_case
    pack["receipts"][0]["observation"]["observed_sha"] = "b" * 40
    write()
    with pytest.raises(ValueError, match="RECEIPT_SHA"):
        trace_renderer["render"]({"features": [feature], "base_sha": "fixture"}, repo_root=root)


def test_trace_untraced_render_keeps_historical_table(trace_renderer, trace_case):
    from copy import deepcopy

    root, feature, _, _ = trace_case
    legacy = deepcopy(feature)
    del legacy["traceability"]
    legacy["id"] = "legacy"
    inv = {"features": [legacy], "base_sha": "fixture"}
    result = trace_renderer["render"](inv, repo_root=root)
    assert (
        "| Documented work | REWRITE_NATIVE | MISSION → Travail documenté | 0 | — | — | — |"
        in result
    )
    assert "Cohérence structurelle" not in result
    assert result == trace_renderer["render"](inv)


def test_repo_pilot_trace_and_four_archived_references_are_navigable(trace_renderer):
    inv = _inventory()
    pilot = next(f for f in inv["features"] if f["id"] == "documented-muscle-exposure")
    assert "non implémenté" not in pilot["native_destination"]
    assert "traceability" in pilot
    assert trace_function(trace_renderer, "trace_errors")(inv, repo_root=ROOT) == []
    text = (ROOT / "docs/strategy/SPEC_REGISTRY.md").read_text()
    for name in ["BUILD_SCOPE.md", "COMPARATIVE_SOURCE_CONTRACT.md", "UX_BOARD.md"]:
        target = (
            "../../openspec/changes/archive/2026-11-24-ux11-contextual-training-instrument/" + name
        )
        assert target in text
        assert (ROOT / "docs/strategy" / target).is_file()
    target = "../../openspec/changes/archive/2026-11-24-da09-c-training-memory/proposal.md"
    assert target in text
    assert (ROOT / "docs/strategy" / target).is_file()


def test_generated_inventory_is_reproducible(trace_renderer):
    path = ROOT / "openspec/specs/mobile/feature-migration-map/inventory.md"
    assert path.read_text() == trace_renderer["render"](_inventory(), repo_root=ROOT)


def test_public_trace_stays_navigable_after_own_change_archival(trace_renderer, tmp_path):
    import json
    import shutil

    feature = next(f for f in _inventory()["features"] if f["id"] == "documented-muscle-exposure")
    pack = json.loads((ROOT / feature["traceability"]["receipts_ref"]).read_text())
    paths = [r["path"] for r in feature["traceability"]["references"]] + [
        feature["traceability"]["receipts_ref"]
    ]
    for r in pack["receipts"]:
        if r["observation"]:
            paths.append(r["observation"]["source_ref"])
        paths += [a["path"] for a in r["authorization_refs"]]
    for path in paths:
        target = tmp_path / path
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / path, target)
    active = tmp_path / "openspec/changes/gov-trace-01"
    active.mkdir(parents=True, exist_ok=True)
    errors = trace_function(trace_renderer, "trace_errors")
    assert errors({"features": [feature]}, repo_root=tmp_path) == []
    destination = tmp_path / "openspec/changes/archive/2026-12-01-gov-trace-01"
    destination.parent.mkdir(exist_ok=True)
    active.rename(destination)
    assert errors({"features": [feature]}, repo_root=tmp_path) == []


def test_trace_rejects_git_metadata_and_ignored_or_untracked_local_files(trace_renderer, tmp_path):
    import subprocess

    subprocess.run(["/usr/bin/git", "init", "-q", str(tmp_path)], check=True)
    (tmp_path / "docs").mkdir()
    (tmp_path / "docs/public.md").write_text("public indexed fixture")
    (tmp_path / "docs/local.md").write_text("local-only synthetic fixture")
    subprocess.run(["/usr/bin/git", "-C", str(tmp_path), "add", "docs/public.md"], check=True)
    resolve = trace_function(trace_renderer, "resolve_reference")
    assert resolve(tmp_path, {"kind": "source", "path": "docs/public.md"}).name == "public.md"
    for path in [".git/HEAD", "docs/local.md"]:
        with pytest.raises(ValueError, match="REFERENCE_PRIVATE"):
            resolve(tmp_path, {"kind": "source", "path": path})


def test_trace_rejects_wrong_case_even_on_case_insensitive_filesystem(trace_renderer, tmp_path):
    target = tmp_path / "CLOSEOUT.md"
    target.write_text("public synthetic")
    with pytest.raises(ValueError, match="REFERENCE_(CASE|MISSING)"):
        trace_function(trace_renderer, "resolve_reference")(
            tmp_path, {"kind": "source", "path": "ClOsEoUt.md"}
        )


@pytest.mark.parametrize("bad_kind", [[], {}])
def test_trace_invalid_yaml_kind_is_a_schema_diagnostic(trace_renderer, tmp_path, bad_kind):
    with pytest.raises(ValueError, match="REFERENCE_SCHEMA"):
        trace_function(trace_renderer, "resolve_reference")(
            tmp_path, {"kind": bad_kind, "path": "proof.md"}
        )


def test_public_qualification_does_not_assign_later_commit_to_uncommitted_native_proof():
    import json

    pack = json.loads((ROOT / "docs/pilot/da-readiness-01/TRACE_RECEIPTS.json").read_text())
    native = next(r for r in pack["receipts"] if r["axis"] == "qualification")
    # The available native evidence names an uncommitted candidate/manifest, not its later PR SHA.
    assert native["state"] == "HOLD"
    assert native["observation"] is None
    assert native["declared_sha"] is None
