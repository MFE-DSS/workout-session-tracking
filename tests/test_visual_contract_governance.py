"""DA-GOV-01 — governance of the visual contract gate (docs/strategy/AUREN_VISUAL_CONTRACT.md).

The pixel comparison itself runs in the CI job `visual-contract` (Playwright, pinned image).
This guard protects what makes that comparison trustworthy:

* a baseline never changes silently: every PNG is in the manifest with its sha256 and
  the operator's approval; a PNG without an entry, or an entry without its PNG, fails;
* every governed fixture has a baseline, and every baseline belongs to a fixture;
* the gate can never write a baseline by itself (`updateSnapshots: 'none'`, no
  `--update-snapshots` in CI);
* local runs and CI render in the SAME pinned image, and Playwright stays a dev-only
  dependency at the image's exact version;
* the contract names every baseline and every LOCKED visual id.
"""
from __future__ import annotations

import hashlib
import json
import re
from datetime import date
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
MOBILE = ROOT / "clients" / "mobile"
GATE = MOBILE / "visual-contract"
BASELINES = GATE / "baselines"
MANIFEST = json.loads((BASELINES / "manifest.json").read_text(encoding="utf-8"))
CONTRACT = (ROOT / "docs" / "strategy" / "AUREN_VISUAL_CONTRACT.md").read_text(encoding="utf-8")
CI = (ROOT / ".github" / "workflows" / "ci.yml").read_text(encoding="utf-8")
RUN_SH = (GATE / "run.sh").read_text(encoding="utf-8")
CONFIG = (GATE / "playwright.config.ts").read_text(encoding="utf-8")
FIXTURES_TS = (MOBILE / "src" / "ui" / "contract" / "fixtures.ts").read_text(encoding="utf-8")
PACKAGE = json.loads((MOBILE / "package.json").read_text(encoding="utf-8"))

IMAGE = MANIFEST["renderer"]["image"]
LOCKED_IDS = ("CALIBRATION-LINE-V1", "REFERENCE-MARKER-V1", "ACTIVE-CURSOR-V1", "FRAME-C-V1", "SEMANTIC-TOKENS-V1",
              "INSTRUMENT-SURFACE-B1", "INSTRUMENT-SURFACE-B2", "INSTRUMENT-CONTROLS-B3", "RECESSED-WINDOW-V1",
              "NUMERIC-READOUT-V1", "SESSION-CARD-R1", "AUREN-MARK-V1", "PUSH-A-BODYMAP-TRIPTYCH-V1",
              "BODYMAP-ZONES-V1", "EXECUTION-SCREEN-V1", "MISSION-SCREEN-V1",
              "COMPLETE-SCREEN-V1")


def _fixture_ids() -> set[str]:
    return set(re.findall(r"\{ id: '([a-z0-9-]+)', contract:", FIXTURES_TS))


def _manifest_ids() -> set[str]:
    rows = MANIFEST["baselines"]
    assert isinstance(rows, list), "baseline rows must be a list"
    assert all(isinstance(row, dict) and isinstance(row.get("id"), str) for row in rows)
    identities = [row["id"] for row in rows]
    assert len(identities) == len(set(identities)), "duplicate baseline identity"
    return set(identities)


def _declared_experience_ids(source: str, name: str) -> set[str]:
    block = re.search(rf"\b{name}\s*=\s*\[(.*?)\]\s+as const", source, re.S)
    assert block, f"{name} declaration absent"
    identities = re.findall(r"['\"](experience-[a-z0-9-]+)['\"]", block.group(1))
    assert len(identities) == len(set(identities)), f"duplicate in {name}"
    return set(identities)


def _admitted_carnet_ids() -> set[str]:
    """Validate receipt coherence; this function grants no human authority."""
    _manifest_ids()
    rows = [row for row in MANIFEST["baselines"]
            if row["id"].startswith("experience-") or row.get("visual_id") == "CARNET-R2"]
    if not rows:
        return set()
    identities = {row["id"] for row in rows}
    assert not identities & CARNET_REJECTED_200, "rejected Linux200 cannot be admitted"
    assert identities == CARNET_R2_NORMAL_IDS, "Carnet admission requires the exact complete normal lot"
    assert _declared_experience_ids(FIXTURES_TS, "EXPERIENCE_CANDIDATES") == (
        CARNET_R2_NORMAL_IDS | CARNET_REJECTED_200
    )
    assert _declared_experience_ids((GATE / "visual.spec.ts").read_text(), "CARNET_IDS") == CARNET_R2_NORMAL_IDS
    for row in rows:
        identity = row["id"]
        width = int(identity[-3:])
        assert row.get("visual_id") == "CARNET-R2", identity
        assert row.get("file") == f"{identity}.png", identity
        assert row.get("width") == width and row.get("height") == 844, identity
        assert row.get("pixels") == f"{width}x844", identity
        assert isinstance(row.get("authority"), str) and row["authority"].strip(), identity
        assert isinstance(row.get("approved_by"), str) and row["approved_by"].startswith("operator"), identity
        assert isinstance(row.get("approved_on"), str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", row["approved_on"])
        try:
            assert date.fromisoformat(row["approved_on"]).isoformat() == row["approved_on"]
        except ValueError as error:
            raise AssertionError(f"invalid admission date: {identity}") from error
        assert isinstance(row.get("sha256"), str) and re.fullmatch(r"[0-9a-f]{64}", row["sha256"]), identity
    return identities


def test_every_baseline_png_is_in_the_manifest_with_its_exact_hash():
    on_disk = {p.name for p in BASELINES.glob("*.png")}
    listed = {b["file"] for b in MANIFEST["baselines"]}
    assert on_disk == listed, f"unlisted: {on_disk - listed} · missing: {listed - on_disk}"
    for b in MANIFEST["baselines"]:
        digest = hashlib.sha256((BASELINES / b["file"]).read_bytes()).hexdigest()
        assert digest == b["sha256"], (
            f"{b['file']} changed without an approved manifest entry — "
            "a new baseline is an operator decision (AUREN_VISUAL_CONTRACT §5)")


def test_every_baseline_records_its_approval():
    _manifest_ids()
    carnet = _admitted_carnet_ids()
    first_use = _admitted_first_use_ids()
    for b in MANIFEST["baselines"]:
        assert b["approved_by"].startswith("operator"), b["id"]
        assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", b["approved_on"]), b["id"]
        if b["id"] in carnet:
            assert b["visual_id"] == "CARNET-R2", b["id"]
        elif b['id'] in first_use:
            assert b['visual_id'] == 'CONNECTED-FIRST-USE-L1', b['id']
        else:
            assert b["visual_id"] in LOCKED_IDS, b["id"]


def test_fixtures_and_baselines_are_the_same_set():
    ids = _fixture_ids() | _admitted_carnet_ids() | _admitted_first_use_ids()
    assert ids, "no fixture parsed from fixtures.ts"
    assert ids == _manifest_ids()
    assert all(b["file"] == f"{b['id']}.png" for b in MANIFEST["baselines"])


def test_the_minimum_calibration_line_set_is_registered():
    required = {"calibration-line-320-target", "calibration-line-390-target",
                "calibration-line-390-push", "calibration-line-390-high-cost"}
    assert required <= _fixture_ids()


def test_the_gate_can_never_write_a_baseline_by_itself():
    assert "updateSnapshots: 'none'" in CONFIG
    assert "maxDiffPixels: 0" in CONFIG
    assert "--update-snapshots" not in CI, "CI must compare, never approve"
    assert 'approve) EXTRA="--update-snapshots=all"' in RUN_SH, "approval stays an explicit mode"


def test_local_and_ci_render_in_the_same_pinned_image():
    assert re.fullmatch(r"mcr\.microsoft\.com/playwright:v[\d.]+-noble@sha256:[0-9a-f]{64}", IMAGE)
    assert f'IMAGE="{IMAGE}"' in RUN_SH
    assert f"image: {IMAGE}" in CI
    assert "--platform linux/amd64" in RUN_SH


def test_playwright_is_a_dev_only_dependency_at_the_image_version():
    version = re.search(r"playwright:v([\d.]+)-", IMAGE).group(1)
    assert PACKAGE["devDependencies"].get("@playwright/test") == version
    assert "@playwright/test" not in PACKAGE.get("dependencies", {})
    assert "playwright" not in PACKAGE.get("dependencies", {})
    assert MANIFEST["renderer"]["playwright"] == version


def test_the_local_gate_verifies_its_dependencies_instead_of_trusting_npm():
    """npm ci on the shared volume exited 0 with missing files one pass in two (2026-10-25).

    The local gate must reuse only an install that matches the lock, verify every install with
    `npm ls`, and retry from an emptied node_modules — never run npm ci unchecked again.
    """
    install = (GATE / "install-deps.sh").read_text(encoding="utf-8")
    assert "bash visual-contract/install-deps.sh" in RUN_SH
    assert "npm ci" not in RUN_SH, "the install goes through install-deps.sh only"
    assert "cmp -s package-lock.json" in install
    assert install.count("npm ls --depth=0") == 2, "both the reused and the fresh install are verified"
    assert "for attempt in 1 2 3" in install


def test_ci_runs_the_visual_gate():
    assert re.search(r"^  visual-contract:\n", CI, re.M), "CI job `visual-contract` missing"
    assert "npx playwright test -c visual-contract/playwright.config.ts" in CI
    assert "EXPO_PUBLIC_GALLERY: contract" in CI


def test_the_contract_names_every_baseline_and_every_locked_id():
    for b in MANIFEST["baselines"]:
        assert b["id"] in CONTRACT, b["id"]
    for vid in LOCKED_IDS:
        assert vid in CONTRACT, vid
    for word in ("LOCKED", "CONSTRAINED", "EXPLORATION", "MUST PRESERVE", "MUST NEVER", "MAY CHANGE"):
        assert word in CONTRACT, word


def test_a_candidate_is_reviewed_never_compared_until_the_operator_approves_it():
    """DA-02.4B.1 — a candidate (candidates.ts) is captured for review, never gated, never a baseline."""
    candidates_ts = (MOBILE / "src" / "ui" / "contract" / "candidates.ts").read_text(encoding="utf-8")
    kinds = set(re.findall(r"candidate: '([A-Z0-9-]+)'", candidates_ts))
    assert kinds, "no candidate parsed from candidates.ts"
    assert not kinds & set(LOCKED_IDS), "a LOCKED element is governed by a baseline, never left as a candidate"
    assert "candidates" not in (GATE / "visual.spec.ts").read_text(encoding="utf-8")
    review_spec = (GATE / "review.spec.ts").read_text(encoding="utf-8")
    assert ".toHaveScreenshot(" not in review_spec, "a review capture compares nothing"
    assert "'baselines'" not in review_spec, "a review capture never writes under baselines/"
    assert 'review) EXTRA="" ; CONFIG="visual-contract/review.config.ts"' in RUN_SH


def test_no_raster_baseline_lives_under_design_auren():
    """The design tree forbids rasters (test_auren_asset_governance); baselines live elsewhere."""
    assert not any((ROOT / "design" / "auren").rglob("*.png"))
    assert BASELINES.is_dir()

# CARNET-I5-VISUAL-ACCEPTANCE-20261216. These controls validate coherence only.
CARNET_R2_NORMAL_IDS = frozenset({
    "experience-programmes-resume-360", "experience-programmes-resume-480",
    "experience-entry-ready-360", "experience-entry-ready-480",
    "experience-entry-editing-360", "experience-entry-editing-480",
    "experience-entry-local-pending-360", "experience-entry-ack-unread-360",
    "experience-entry-readback-360", "experience-entry-refused-360",
    "experience-structure-360", "experience-journal-360",
    "experience-journal-480", "experience-next-360",
})
CARNET_REJECTED_200 = frozenset({
    "experience-entry-editing-360-200", "experience-journal-480-200",
})


def _synthetic_carnet_manifest():
    """In-memory metadata control, never an operator act or an image baseline."""
    manifest = json.loads(json.dumps(MANIFEST))
    manifest["baselines"] = [
        row for row in manifest["baselines"] if row["id"] not in CARNET_R2_NORMAL_IDS
    ]
    for identity in sorted(CARNET_R2_NORMAL_IDS):
        width = int(identity[-3:])
        manifest["baselines"].append({
            "id": identity, "file": identity + ".png", "visual_id": "CARNET-R2",
            "width": width, "height": 844, "pixels": f"{width}x844", "sha256": "1" * 64,
            "approved_by": "operator - SYNTHETIC METADATA CONTROL, NOT A PO ACT",
            "approved_on": "2026-12-16", "authority": "Coherence control only; no authority granted.",
        })
    return manifest


def test_carnet_closed_family_extends_the_real_approval_guard(monkeypatch):
    monkeypatch.setitem(globals(), "MANIFEST", _synthetic_carnet_manifest())
    test_every_baseline_records_its_approval()


def test_carnet_complete_union_extends_the_real_fixture_guard(monkeypatch):
    monkeypatch.setitem(globals(), "MANIFEST", _synthetic_carnet_manifest())
    test_fixtures_and_baselines_are_the_same_set()


def test_historical_metadata_without_carnet_remains_admissible(monkeypatch):
    historical = json.loads(json.dumps(MANIFEST))
    historical["baselines"] = [
        row for row in historical["baselines"] if row["id"] not in CARNET_R2_NORMAL_IDS
    ]
    monkeypatch.setitem(globals(), "MANIFEST", historical)
    test_every_baseline_records_its_approval()
    test_fixtures_and_baselines_are_the_same_set()


def test_duplicate_historical_identity_is_not_hidden_by_set_equality(monkeypatch):
    manifest = json.loads(json.dumps(MANIFEST))
    manifest["baselines"].append(dict(manifest["baselines"][0]))
    monkeypatch.setitem(globals(), "MANIFEST", manifest)
    with pytest.raises(AssertionError):
        test_fixtures_and_baselines_are_the_same_set()


@pytest.mark.parametrize("mutation", [
    "missing", "duplicate", "unknown", "wrong-family", "wrong-file", "wrong-size",
    "missing-authority", "missing-approver", "invalid-date", "invalid-hash",
    "editing-200", "journal-200",
])
def test_carnet_cannot_be_admitted_with_incomplete_or_divergent_metadata(monkeypatch, mutation):
    manifest = _synthetic_carnet_manifest()
    rows = manifest["baselines"]
    row = next(row for row in rows if row["id"] == "experience-entry-ready-360")
    if mutation == "missing":
        rows.remove(row)
    elif mutation == "duplicate":
        rows.append(dict(row))
    elif mutation == "unknown":
        rows.append({**row, "id": "experience-uncovered-360", "file": "experience-uncovered-360.png"})
    elif mutation == "wrong-family":
        row["visual_id"] = "FRAME-C-V1"
    elif mutation == "wrong-file":
        row["file"] = "../unrelated.png"
    elif mutation == "wrong-size":
        row["width"] = 480
    elif mutation == "missing-authority":
        row["authority"] = ""
    elif mutation == "missing-approver":
        row["approved_by"] = ""
    elif mutation == "invalid-date":
        row["approved_on"] = "2026-02-30"
    elif mutation == "invalid-hash":
        row["sha256"] = "not-a-sha256"
    else:
        identity = "experience-entry-editing-360-200" if mutation == "editing-200" else "experience-journal-480-200"
        rows.append({**row, "id": identity, "file": identity + ".png"})
    monkeypatch.setitem(globals(), "MANIFEST", manifest)
    with pytest.raises(AssertionError):
        test_every_baseline_records_its_approval()
        test_fixtures_and_baselines_are_the_same_set()

# L1: this validates receipt consistency, never the PO decision itself.
def _first_use_test_manifest():
    value = json.loads(json.dumps(MANIFEST))
    value["baselines"] = [r for r in value["baselines"] if not r["id"].startswith("first-use-")]
    for state in (
        "mission-first-use",
        "profile-readback",
        "profile-insufficient",
        "preparation-editing",
        "proposal-ready",
        "proposal-refused",
        "start-unknown",
        "read-unavailable",
    ):
        for width in (360, 480):
            identity = f"first-use-{state}-{width}"
            value["baselines"].append(
                {
                    "id": identity,
                    "file": identity + ".png",
                    "visual_id": "CONNECTED-FIRST-USE-L1",
                    "width": width,
                    "height": 844,
                    "pixels": f"{width}x844",
                    "sha256": "a" * 64,
                    "approved_by": "operator synthetic test only",
                    "approved_on": "2026-12-19",
                    "authority": "COUNTERFACTUAL_TEST_NOT_A_PO_DECISION",
                }
            )
    return value


def test_first_use_closed_family_is_structurally_admitted_only_as_a_complete_lot(monkeypatch):
    monkeypatch.setitem(globals(), "MANIFEST", _first_use_test_manifest())
    assert len(_admitted_first_use_ids()) == 16
    test_fixtures_and_baselines_are_the_same_set()
    test_every_baseline_records_its_approval()


@pytest.mark.parametrize(
    "bad",
    [
        "missing",
        "duplicate",
        "unknown",
        "linux200",
        "authority",
        "approver",
        "date",
        "digest",
        "dimensions",
        "renderer",
    ],
)
def test_first_use_refuses_incomplete_or_unapproved_reference_metadata(monkeypatch, bad):
    value = _first_use_test_manifest()
    row = value["baselines"][-1]
    if bad == "missing":
        value["baselines"].pop()
    elif bad == "duplicate":
        value["baselines"].append(dict(row))
    elif bad == "unknown":
        row["id"] = "first-use-foreign-480"
    elif bad == "linux200":
        row["id"] = "first-use-preparation-editing-480-200"
    elif bad == "authority":
        row["authority"] = ""
    elif bad == "approver":
        row["approved_by"] = "automatic validator"
    elif bad == "date":
        row["approved_on"] = "2026-02-30"
    elif bad == "digest":
        row["sha256"] = "not-a-digest"
    elif bad == "dimensions":
        row["height"] = 1688
    elif bad == "renderer":
        value["renderer"]["image"] = "unattested:latest"
    monkeypatch.setitem(globals(), "MANIFEST", value)
    with pytest.raises(AssertionError):
        _admitted_first_use_ids()


def test_first_use_without_real_approval_does_not_create_any_baseline(monkeypatch):
    before = set(BASELINES.glob("first-use-*.png"))
    value = json.loads(json.dumps(MANIFEST))
    value["baselines"] = [r for r in value["baselines"] if not r["id"].startswith("first-use-")]
    monkeypatch.setitem(globals(), "MANIFEST", value)
    assert _admitted_first_use_ids() == set()
    assert set(BASELINES.glob("first-use-*.png")) == before


def test_first_use_fixture_data_matches_the_pinned_canonical_producer_examples():
    fixture = (MOBILE / "src/ui/contract/FirstUseJourneyFixture.tsx").read_text()
    block = re.search(r"export const FIRST_USE_DATA = (\{.*?\}) as const;", fixture, re.S)
    assert block, "First-use data must be auditable independently of the view"
    actual = json.loads(block.group(1))
    source = ROOT / "docs/science/sci-p02-initial-policy/stage2-v3/producer-fixtures.v3.json"
    rows = json.loads(source.read_text())
    assert actual == {
        "blueprint": rows[0]["request"]["blueprint"],
        "insufficient_blueprint": rows[2]["request"]["blueprint"],
        "ready": rows[0]["response"],
        "refused": rows[2]["response"],
    }
    assert hashlib.sha256(source.read_bytes()).hexdigest() in fixture


FIRST_USE_NORMAL_IDS = frozenset(
    {
        "first-use-mission-first-use-360",
        "first-use-mission-first-use-480",
        "first-use-profile-readback-360",
        "first-use-profile-readback-480",
        "first-use-profile-insufficient-360",
        "first-use-profile-insufficient-480",
        "first-use-preparation-editing-360",
        "first-use-preparation-editing-480",
        "first-use-proposal-ready-360",
        "first-use-proposal-ready-480",
        "first-use-proposal-refused-360",
        "first-use-proposal-refused-480",
        "first-use-start-unknown-360",
        "first-use-start-unknown-480",
        "first-use-read-unavailable-360",
        "first-use-read-unavailable-480",
    }
)


def _declared_first_use_ids(source: str, name: str) -> set[str]:
    block = re.search(rf"\b{name}\s*=\s*\[(.*?)\]\s+as const", source, re.S)
    assert block, f"{name} missing"
    values = re.findall(r"['\"](first-use-[a-z0-9-]+)['\"]", block.group(1))
    assert len(values) == len(set(values)) == 16, "first-use identity duplicated or uncovered"
    return set(values)


def _admitted_first_use_ids() -> set[str]:
    """Receipt shape only; explicit PO authority must still be independently recorded."""
    _manifest_ids()
    assert _declared_first_use_ids(FIXTURES_TS, "FIRST_USE_CANDIDATES") == FIRST_USE_NORMAL_IDS
    assert (
        _declared_first_use_ids((GATE / "visual.spec.ts").read_text(), "FIRST_USE_IDS")
        == FIRST_USE_NORMAL_IDS
    )
    rows = [
        r
        for r in MANIFEST["baselines"]
        if r["id"].startswith("first-use-") or r.get("visual_id") == "CONNECTED-FIRST-USE-L1"
    ]
    if not rows:
        return set()
    assert {r["id"] for r in rows} == FIRST_USE_NORMAL_IDS, (
        "first-use admission requires the exact complete normal lot"
    )
    assert (
        MANIFEST["renderer"]["image"] == IMAGE and MANIFEST["renderer"]["platform"] == "linux/amd64"
    )
    assert (
        MANIFEST["renderer"]["playwright"] == "1.63.0"
        and MANIFEST["renderer"]["screenshot_scale"] == "css"
    )
    for row in rows:
        identity = row["id"]
        width = int(identity[-3:])
        assert row.get("visual_id") == "CONNECTED-FIRST-USE-L1"
        assert row.get("file") == identity + ".png"
        assert type(row.get("width")) is int and row["width"] == width
        assert (
            type(row.get("height")) is int
            and row["height"] == 844
            and row.get("pixels") == f"{width}x844"
        )
        assert isinstance(row.get("authority"), str) and row["authority"].strip()
        assert isinstance(row.get("approved_by"), str) and re.match(
            r"^operator(?:\s|$)", row["approved_by"]
        )
        assert isinstance(row.get("approved_on"), str)
        try:
            assert date.fromisoformat(row["approved_on"]).isoformat() == row["approved_on"]
        except ValueError as error:
            raise AssertionError("invalid first-use approval date") from error
        assert isinstance(row.get("sha256"), str) and re.fullmatch(r"[0-9a-f]{64}", row["sha256"])
    return FIRST_USE_NORMAL_IDS
