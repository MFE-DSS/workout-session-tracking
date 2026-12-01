"""Render inventory.yaml as inventory.md — one table per family, never edited by hand.

Usage: python3 render_inventory.py   (writes inventory.md next to this file)
"""

from __future__ import annotations

import hashlib
import json
import re
import subprocess
from collections import Counter
from datetime import date
from pathlib import Path, PurePosixPath

import yaml

HERE = Path(__file__).resolve().parent
FAMILIES = {
    "mission": "Mission",
    "seance": "Séance",
    "compte": "Compte",
    "profil": "Profil",
    "progres": "Progrès",
    "recuperation": "Récupération",
    "programmes": "Programmes",
    "reference": "Référence",
    "social": "Social",
    "exploitation": "Exploitation",
}

PILOT = "documented-muscle-exposure"
KINDS = {"product", "spec", "contract", "admission", "change", "source", "test"}


def resolve_reference(repo_root: Path, ref: dict) -> Path:
    """Resolve public checkout files only; this does not attest their assertions."""
    if (
        not isinstance(ref, dict)
        or not isinstance(ref.get("kind"), str)
        or ref["kind"] not in KINDS
    ):
        raise ValueError("REFERENCE_SCHEMA")
    keys = {"kind", "path", "contract_version"} if ref["kind"] == "contract" else {"kind", "path"}
    if set(ref) != keys or (
        ref["kind"] == "contract" and not isinstance(ref["contract_version"], str)
    ):
        raise ValueError("REFERENCE_SCHEMA")
    path = ref["path"]
    if (
        not isinstance(path, str)
        or not path
        or path.startswith(("/", "~"))
        or any(c in path for c in "\\:%?#\x00\r\n")
        or any(p in {"", ".", ".."} for p in path.split("/"))
        or str(PurePosixPath(path)) != path
    ):
        raise ValueError("REFERENCE_PATH")
    if ref["kind"] in {"spec", "change"}:
        _reference_layout(ref["kind"], path)
    return _public_file(Path(repo_root).resolve(), path)


def _reference_layout(kind, path):
    parts = path.split("/")
    if parts[:3] == ["openspec", "changes", "archive"]:
        if len(parts) < 5 or not re.fullmatch(r"\d{4}-\d{2}-\d{2}-[a-z0-9][a-z0-9-]*", parts[3]):
            raise ValueError("REFERENCE_LAYOUT")
        try:
            date.fromisoformat(parts[3][:10])
        except ValueError:
            raise ValueError("REFERENCE_LAYOUT") from None
        tail = parts[4:]
    elif parts[:2] == ["openspec", "changes"] and len(parts) >= 4:
        tail = parts[3:]
    elif parts[:2] == ["openspec", "specs"]:
        tail = ["specs", *parts[2:]]
    else:
        raise ValueError("REFERENCE_LAYOUT")
    if kind == "spec":
        valid = len(tail) >= 3 and tail[0] == "specs" and tail[-1] == "spec.md"
    else:
        valid = len(tail) == 1 and tail[0] in {"proposal.md", "design.md", "tasks.md"}
    if not valid:
        raise ValueError("REFERENCE_LAYOUT")


def _public_file(root, path):
    if any(part in {".git", ".superpowers", ".env"} for part in path.split("/")):
        raise ValueError("REFERENCE_PRIVATE")
    target = root
    for part in path.split("/"):
        if target.is_dir() and part not in {entry.name for entry in target.iterdir()}:
            raise ValueError(f"REFERENCE_MISSING {path}")
        target /= part
        if target.is_symlink():
            raise ValueError("REFERENCE_SYMLINK")
    if not target.is_file():
        raise ValueError(f"REFERENCE_MISSING {path}")
    if (root / ".git").exists():
        # A public checkout reference must be indexed, not a local/ignored file.
        # Fixed argv: no path or other caller-controlled value is passed as an argument.
        indexed = subprocess.run(
            ["/usr/bin/git", "ls-files", "-z"],
            cwd=root,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            check=True,
        ).stdout
        if path.encode("utf-8") not in indexed.split(b"\x00"):
            raise ValueError("REFERENCE_PRIVATE")
    return target


AXES = {
    "code": ({"native-consumer"}, {"UNKNOWN", "HOLD", "IMPLEMENTED", "MERGED"}),
    "qualification": ({"android-local-scoped"}, {"UNKNOWN", "HOLD", "VERIFIED_SCOPED"}),
    "qa": ({"qa-backend"}, {"UNKNOWN", "HOLD", "OBSERVED_DEPLOYED"}),
    "installation": ({"android-qa"}, {"UNKNOWN", "HOLD", "OBSERVED_INSTALLED"}),
    "authorization": (
        {"build", "pixels", "qa-release", "data"},
        {"UNKNOWN", "HOLD", "RECORDED_SCOPED"},
    ),
}
SCOPES = {
    "IMPLEMENTED": {"TEST_RUN", "CODE_MERGE"},
    "MERGED": {"CODE_MERGE"},
    "VERIFIED_SCOPED": {"TEST_RUN", "NATIVE_VISUAL"},
    "OBSERVED_DEPLOYED": {"QA_RUNTIME"},
    "OBSERVED_INSTALLED": {"ANDROID_INSTALL"},
    "RECORDED_SCOPED": {"HUMAN_DECISION"},
}
REASONS = {"NO_APPLICABLE_PUBLIC_EVIDENCE", "EVIDENCE_DIVERGENCE", "OPERATOR_HOLD"}


def _hex(value, size):
    return isinstance(value, str) and re.fullmatch(rf"[a-f0-9]{{{size}}}", value) is not None


def _pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("RECEIPT_JSON duplicate key")
        result[key] = value
    return result


def _evidence(repo_root, path, digest):
    if not _hex(digest, 64):
        raise ValueError("EVIDENCE_DIGEST")
    source = resolve_reference(repo_root, {"kind": "source", "path": path})
    if hashlib.sha256(source.read_bytes()).hexdigest() != digest:
        raise ValueError("EVIDENCE_DIGEST")


def _receipt(record, repo_root):
    keys = {
        "id",
        "axis",
        "target",
        "state",
        "supersedes",
        "declared_sha",
        "observation",
        "authorization_refs",
        "reason",
    }
    if not isinstance(record, dict) or set(record) != keys:
        raise ValueError("RECEIPT_SCHEMA")
    if (
        not isinstance(record["id"], str)
        or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,95}", record["id"])
        or (record["supersedes"] is not None and not isinstance(record["supersedes"], str))
        or (
            record["reason"] is not None
            and (not isinstance(record["reason"], str) or record["reason"] not in REASONS)
        )
    ):
        raise ValueError("RECEIPT_SCHEMA")
    axis, target, state = record["axis"], record["target"], record["state"]
    if (
        not all(isinstance(v, str) for v in (axis, target, state))
        or axis not in AXES
        or target not in AXES[axis][0]
        or state not in AXES[axis][1]
    ):
        raise ValueError("RECEIPT_STATE")
    sha, obs, auth = record["declared_sha"], record["observation"], record["authorization_refs"]
    positive = state not in {"UNKNOWN", "HOLD"}
    if positive and record["reason"] is not None:
        raise ValueError("RECEIPT_STATE")
    if (sha is not None and not _hex(sha, 40)) or (positive and sha is None):
        raise ValueError("RECEIPT_SHA")
    if not isinstance(auth, list):
        raise ValueError("RECEIPT_AUTHORIZATION")
    for ref in auth:
        if not isinstance(ref, dict) or set(ref) != {"path", "sha256"}:
            raise ValueError("RECEIPT_AUTHORIZATION")
        _evidence(repo_root, ref["path"], ref["sha256"])
    if positive and axis in {"qa", "installation"} and not auth:
        raise ValueError("RECEIPT_AUTHORIZATION")
    if obs is None:
        if positive:
            raise ValueError("RECEIPT_OBSERVATION")
        return
    if not isinstance(obs, dict) or set(obs) != {
        "observed_sha",
        "attestation_scope",
        "source_ref",
        "source_sha256",
    }:
        raise ValueError("RECEIPT_OBSERVATION")
    if not _hex(obs["observed_sha"], 40) or (sha is not None and sha != obs["observed_sha"]):
        raise ValueError("RECEIPT_SHA")
    if (
        not isinstance(obs["attestation_scope"], str)
        or obs["attestation_scope"] not in set().union(*SCOPES.values(), {"HUMAN_DECISION"})
        or (positive and obs["attestation_scope"] not in SCOPES[state])
    ):
        raise ValueError("RECEIPT_SCOPE")
    _evidence(repo_root, obs["source_ref"], obs["source_sha256"])


def _trace_records(feature, repo_root):
    if "traceability" not in feature:
        return []
    trace = feature["traceability"]
    if (
        feature.get("id") != PILOT
        or not isinstance(trace, dict)
        or set(trace) != {"schema_version", "references", "receipts_ref"}
        or trace.get("schema_version") != "capability-trace/1.0.0"
        or not isinstance(trace.get("references"), list)
        or not trace["references"]
    ):
        raise ValueError("TRACE_SCHEMA")
    for ref in trace["references"]:
        resolve_reference(repo_root, ref)
    source = resolve_reference(repo_root, {"kind": "source", "path": trace["receipts_ref"]})
    try:
        pack = json.loads(source.read_text(encoding="utf-8"), object_pairs_hook=_pairs)
    except (ValueError, UnicodeError):
        raise ValueError("RECEIPT_JSON") from None
    if (
        not isinstance(pack, dict)
        or set(pack) != {"schema_version", "capability_id", "receipts"}
        or pack["schema_version"] != "capability-receipts/1.0.0"
        or pack["capability_id"] != PILOT
        or not isinstance(pack["receipts"], list)
    ):
        raise ValueError("RECEIPT_SCHEMA")
    records = pack["receipts"]
    by_id = {}
    for record in records:
        _receipt(record, repo_root)
        if record["id"] in by_id:
            raise ValueError("RECEIPT_DUPLICATE")
        by_id[record["id"]] = record
    for record in records:
        parent = record["supersedes"]
        if parent is not None:
            if parent not in by_id or any(
                record[k] != by_id[parent][k] for k in ("axis", "target")
            ):
                raise ValueError("RECEIPT_PARENT")
    for record in records:
        seen, cursor = set(), record["id"]
        while cursor is not None:
            if cursor in seen:
                raise ValueError("RECEIPT_CYCLE")
            seen.add(cursor)
            cursor = by_id[cursor]["supersedes"]
    replaced = {r["supersedes"] for r in records}
    heads = Counter((r["axis"], r["target"]) for r in records if r["id"] not in replaced)
    if any(n != 1 for n in heads.values()):
        raise ValueError("RECEIPT_HEAD")
    return records


def trace_errors(inv: dict, *, repo_root: Path) -> list[str]:
    """Structural coherence only: never an OPS observation or permission."""
    errors = []
    for feature in inv["features"]:
        try:
            _trace_records(feature, repo_root)
        except (ValueError, OSError) as exc:
            errors.append(str(exc))
    return errors


def derive_trace(feature: dict, *, repo_root: Path) -> dict[tuple[str, str], dict]:
    records = _trace_records(feature, repo_root)
    replaced = {r["supersedes"] for r in records}
    return {(r["axis"], r["target"]): r for r in records if r["id"] not in replaced}


def _cell(value) -> str:
    if isinstance(value, list):
        value = " · ".join(str(v) for v in value) if value else "—"
    return str(value).replace("|", "/").replace("\n", " ")


def _trace_section(feature, repo_root):
    states = derive_trace(feature, repo_root=repo_root)
    code = states.get(("code", "native-consumer"), {}).get("state", "UNKNOWN")
    qa = states.get(("qa", "qa-backend"), {}).get("state", "UNKNOWN")
    installed = states.get(("installation", "android-qa"), {}).get("state", "UNKNOWN")
    lines = [
        f"### {feature['id']}",
        "",
        "Cohérence structurelle des reçus publics uniquement : aucune nouvelle observation OPS, "
        "autorisation implicite ou certification d'installation. Les SHA rapportés restent ceux "
        "des objets et contextes cités, pas une attestation du HEAD courant.",
        "",
        ("Code livré — reçu MERGED" if code == "MERGED" else f"Code — {code}")
        + f" ; QA — {qa} ; Installation — {installed}.",
        "",
        "| Axe / cible | Reçu / état rapporté | SHA déclaré | SHA observé par le reçu | Portée | Pièce publique |",
        "|---|---|---|---|---|---|",
    ]
    for (axis, target), record in sorted(states.items()):
        obs = record["observation"]
        evidence = f"[source](../../../../{obs['source_ref']})" if obs else "—"
        lines.append(
            f"| {axis} / {target} | {record['id']} / {record['state']} "
            f"| {record['declared_sha'] or '—'} | {obs['observed_sha'] if obs else '—'} "
            f"| {obs['attestation_scope'] if obs else '—'} | {evidence} |"
        )
    lines += ["", "Références :"]
    for ref in feature["traceability"]["references"]:
        lines.append(f"- {ref['kind']} : [{ref['path']}](../../../../{ref['path']})")
    lines += [
        "",
        f"Historique : [reçus publics](../../../../{feature['traceability']['receipts_ref']}).",
        "",
    ]
    return lines


def render(inv: dict, *, repo_root: Path | None = None) -> str:
    repo_root = repo_root if repo_root is not None else HERE.parents[3]
    errors = trace_errors(inv, repo_root=repo_root)
    if errors:
        raise ValueError("; ".join(errors))
    features = inv["features"]
    routes = sum(len(f["routes"]) for f in features)
    statuses = Counter(f["status"] for f in features)
    lines = [
        "# Inventaire des fonctions web → destination native (MOB-00)",
        "",
        f"Généré depuis `inventory.yaml` (base `{inv['base_sha']}`) — ne pas éditer à la main.",
        f"**{len(features)} fonctions**, **{routes} routes** rattachées, "
        + ", ".join(f"{s} {n}" for s, n in sorted(statuses.items()))
        + ".",
        "« (proposé) » = proposition de l'agent, à trancher par l'opérateur.",
        "",
    ]
    for key, title in FAMILIES.items():
        rows = [f for f in features if f["family"] == key]
        if not rows:
            continue
        lines += [
            f"## {title}",
            "",
            "| Fonction | Statut | Destination native | Routes | Propriétaire du domaine | Dépendances | Risque |",
            "|---|---|---|---|---|---|---|",
        ]
        for f in rows:
            status = f["status"] + (" (proposé)" if f.get("proposed") else "")
            lines.append(
                f"| {_cell(f['feature'])} | {status} | {_cell(f['native_destination'])} | {len(f['routes'])} "
                f"| {_cell(f['domain_owner'])} | {_cell(f['dependencies'])} | {_cell(f['migration_risk'])} |"
            )
        lines.append("")
        for feature in rows:
            if "traceability" in feature:
                lines += _trace_section(feature, repo_root)
    return "\n".join(lines)


if __name__ == "__main__":
    inventory = yaml.safe_load((HERE / "inventory.yaml").read_text(encoding="utf-8"))
    (HERE / "inventory.md").write_text(render(inventory), encoding="utf-8")
    print("inventory.md written")
