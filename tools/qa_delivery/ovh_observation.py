"""Bounded authenticated readonly OVH observations. Never install or deploy.

The qualified administrator/host and pinned SSH identity are explicit trust
assumptions. Neither an app label nor copied public JSON substitutes for routing.
"""

from __future__ import annotations

import hashlib
import ipaddress
import json
import os
import re
import selectors
import shutil
import ssl
import subprocess
import time
from datetime import UTC, datetime

import httpx

RESOURCE = "auren-qa-rel03"
ORIGIN = "https://qa.spignos.com"
MAX_OUTPUT = 64 * 1024
POLICY_KEYS = {
    "environment_id",
    "resource",
    "origin",
    "peer_ip",
    "uid",
    "mounts",
    "ports",
    "container_ip",
    "network",
    "restart_policy",
    "memory_bytes",
    "nano_cpus",
    "pids_limit",
    "configuration_sha256",
    "routing_sha256",
    "feature_profiles",
}
REQUEST_KEYS = {"schema_version", "nonce", "candidate_sha256", "environment_id", "resource"}
OBSERVATION_KEYS = (POLICY_KEYS - {"resource", "origin", "peer_ip"}) | {
    "schema_version",
    "nonce",
    "candidate_sha256",
    "observed_at",
    "container_id",
    "image_id",
    "running",
    "health",
    "writer_count",
    "routing",
}
V3_POLICY = "qa-ovh-observation-policy/3.0.0"
V3_SOURCE = "4abe0c1c25536b0557e6933d70488f4f2935821c"
V3_IMAGE = "sha256:30ce094fa174c02e3c7b032c05d919198f91e81f94b59743366c570f847c9ad7"
V3_CONFIG = "179df83526e5fcb7594a74d65c7866fe70b2a1632514fdac5e84b8e765949cc7"
V3_PROFILE = {
    "profile_file": "/etc/auren-sci/runtime-profile.json",
    "profile_sha256": "7393823870a2dc71e6d3ef273e27b5897c6a014d81be7d010ec46c9ebfabf083",
}
V3_EXTRA = {
    "schema_version",
    "gid",
    "source_sha",
    "image_id",
    "memory_swap_bytes",
    "runtime_profile",
}
V3_MOUNTS = [
    {"type": "volume", "source": "auren-qa-rel03-data", "destination": "/var/lib/qa", "rw": True},
    {
        "type": "volume",
        "source": "auren-sciops01-activate-20261129-r1-config",
        "destination": "/etc/secrets",
        "rw": False,
    },
    {
        "type": "volume",
        "source": "auren-sciops01-activate-20261129-r1-profile",
        "destination": "/etc/auren-sci",
        "rw": False,
    },
]


V4_POLICY = "qa-ovh-observation-policy/4.0.0"
V4_SOURCE = "0d3f9fdc41c31e3071309b448108d106d777892a"
V4_IMAGE = "sha256:b1163487638da5c57e1968be80eb285c017b38e0a46daeaa5abd68d65e9aee08"
V4_CONFIG = "898f5247e924228ebf219ff061f0adec5ed8beb01e9c0935fdab91f8394485d0"
V4_PROFILE = {
    "profile_file": "/etc/auren-sci/runtime-profile.json",
    "profile_sha256": "45dfe6151c76036ac639a8df35e539096b2de7683654e1510265f2144f0706bc",
}
V4_MOUNTS = [
    V3_MOUNTS[0],
    {
        "type": "volume",
        "source": "auren-fenetre01-qa-20261201-config",
        "destination": "/etc/secrets",
        "rw": False,
    },
    {
        "type": "volume",
        "source": "auren-fenetre01-qa-20261201-profile",
        "destination": "/etc/auren-sci",
        "rw": False,
    },
]


def validate_v4_policy(policy):
    """Admit only v4 pins, then inherit every unchanged v3 common guard."""
    require(policy["schema_version"] == V4_POLICY)
    require(policy["source_sha"] == V4_SOURCE and policy["image_id"] == V4_IMAGE)
    require(policy["configuration_sha256"] == V4_CONFIG and policy["runtime_profile"] == V4_PROFILE)
    require(policy["mounts"] == V4_MOUNTS and all(type(m["rw"]) is bool for m in policy["mounts"]))
    # Only identities just checked above are substituted for shared validation.
    # Actual v4 evidence is never relabelled or returned as a v3 observation.
    validate_v3_policy(
        {
            **policy,
            "schema_version": V3_POLICY,
            "source_sha": V3_SOURCE,
            "image_id": V3_IMAGE,
            "configuration_sha256": V3_CONFIG,
            "runtime_profile": V3_PROFILE,
            "mounts": V3_MOUNTS,
        }
    )
    return policy


def validate_v3_policy(policy):
    require(set(policy) == POLICY_KEYS | V3_EXTRA)
    require(policy["schema_version"] == V3_POLICY)
    # Reuse every common v2 guard, without allowing new mounts in v2.
    common = {k: v for k, v in policy.items() if k in POLICY_KEYS}
    common["mounts"] = [
        V3_MOUNTS[0],
        {
            "type": "volume",
            "source": "auren-qa-rel03-config",
            "destination": "/etc/secrets",
            "rw": False,
        },
    ]
    validate_policy(common)
    require(policy["environment_id"] == "qa-rel03-rc01-20261117")
    require(policy["mounts"] == V3_MOUNTS and all(type(m["rw"]) is bool for m in policy["mounts"]))
    require(type(policy["gid"]) is int and policy["gid"] == 10001)
    require(policy["source_sha"] == V3_SOURCE and policy["image_id"] == V3_IMAGE)
    require(policy["configuration_sha256"] == V3_CONFIG and policy["runtime_profile"] == V3_PROFILE)
    require(
        policy["nano_cpus"] == 1000000000
        and policy["memory_bytes"] == 2147483648
        and policy["pids_limit"] == 128
    )
    require(type(policy["memory_swap_bytes"]) is int and policy["memory_swap_bytes"] == 2147483648)
    return policy


def validate_files(files, policy):
    require(isinstance(files, dict) and set(files) == {"configuration", "runtime_profile"})
    for name, uid, mode, digest in [
        ("configuration", 10001, 0o600, policy["configuration_sha256"]),
        ("runtime_profile", 0, 0o440, policy["runtime_profile"]["profile_sha256"]),
    ]:
        f = files[name]
        require(
            isinstance(f, dict) and set(f) == {"sha256", "uid", "gid", "mode", "links", "parents"}
        )
        require(all(type(f[k]) is int for k in ["uid", "gid", "mode", "links"]))
        require(
            (f["sha256"], f["uid"], f["gid"], f["mode"], f["links"])
            == (digest, uid, 10001, mode, 1)
        )
        require(isinstance(f["parents"], list) and len(f["parents"]) == 7)
        for i, p in enumerate(f["parents"]):
            require(isinstance(p, dict) and set(p) == {"uid", "gid", "mode"})
            require(all(type(p[k]) is int and p[k] >= 0 for k in p) and p["mode"] <= 0o777)
            if i < 6:
                require(p["uid"] == 0 and p["mode"] & 0o022 == 0)
            else:
                require(p == {"uid": uid, "gid": 10001, "mode": 0o700 if uid else 0o550})


def require(ok):
    if not ok:
        raise ValueError("qa_ovh_observation_refused")


def _same_json(left, right):
    return json.dumps(left, sort_keys=True, separators=(",", ":"), allow_nan=False) == json.dumps(
        right, sort_keys=True, separators=(",", ":"), allow_nan=False
    )


def _hex(value, size=64):
    return isinstance(value, str) and re.fullmatch(f"[a-f0-9]{{{size}}}", value) is not None


def validate_policy(policy):
    if isinstance(policy, dict) and policy.get("schema_version") == V4_POLICY:
        return validate_v4_policy(policy)
    if isinstance(policy, dict) and policy.get("schema_version") == V3_POLICY:
        return validate_v3_policy(policy)
    require(isinstance(policy, dict) and set(policy) == POLICY_KEYS)
    require(policy["origin"] == ORIGIN and policy["resource"] == RESOURCE)
    require(re.fullmatch("qa-[a-z0-9_-]{3,60}", policy["environment_id"]))
    ip = ipaddress.ip_address(policy["peer_ip"])
    require(
        not ip.is_loopback and not ip.is_private and not ip.is_multicast and not ip.is_unspecified
    )
    require(policy["uid"] == 10001 and type(policy["uid"]) is int)
    require(policy["network"] == "auren-qa-rel03-internal" and policy["restart_policy"] == "no")
    require(
        policy["mounts"]
        == [
            {
                "type": "volume",
                "source": "auren-qa-rel03-data",
                "destination": "/var/lib/qa",
                "rw": True,
            },
            {
                "type": "volume",
                "source": "auren-qa-rel03-config",
                "destination": "/etc/secrets",
                "rw": False,
            },
        ]
    )
    address = ipaddress.ip_address(policy["container_ip"])
    require(
        isinstance(address, ipaddress.IPv4Address)
        and str(address) == policy["container_ip"]
        and any(
            address in ipaddress.ip_network(n)
            for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")
        )
        and policy["ports"] == []
    )
    require(_hex(policy["configuration_sha256"]) and _hex(policy["routing_sha256"]))
    for key, upper in [
        ("memory_bytes", 2 * 1024**3),
        ("nano_cpus", 2 * 10**9),
        ("pids_limit", 256),
    ]:
        require(type(policy[key]) is int and 0 < policy[key] <= upper)
    from tools.qa_delivery.releases import FEATURE_PROFILES

    require(policy["feature_profiles"] == FEATURE_PROFILES)
    return policy


def validate_request(request):
    require(isinstance(request, dict) and set(request) == REQUEST_KEYS)
    require(
        request["schema_version"]
        in {
            "qa-ovh-observation-request/2.0.0",
            "qa-ovh-observation-request/3.0.0",
            "qa-ovh-observation-request/4.0.0",
        }
        and request["resource"] == RESOURCE
        and _hex(request["nonce"])
        and _hex(request["candidate_sha256"])
        and re.fullmatch("qa-[a-z0-9_-]{3,60}", request["environment_id"])
    )
    return request


def validate_observation(record, request, policy, image_id, now=None):
    try:
        validate_request(request)
        validate_policy(policy)
        v3 = policy.get("schema_version") in {V3_POLICY, V4_POLICY}
        version = policy["schema_version"].rsplit("/", 1)[1] if v3 else "2.0.0"
        keys = (
            OBSERVATION_KEYS
            if not v3
            else (OBSERVATION_KEYS - {"health"})
            | (V3_EXTRA - {"schema_version"})
            | {"files", "docker_health", "ambient_sci_variables", "runtime_generation_sha256"}
        )
        require(isinstance(record, dict) and set(record) == keys)
        require(record["schema_version"] == "qa-ovh-observation/" + version)
        require(request["schema_version"] == "qa-ovh-observation-request/" + version)
        require(
            record["nonce"] == request["nonce"]
            and record["candidate_sha256"] == request["candidate_sha256"]
        )
        observed = datetime.fromisoformat(record["observed_at"].replace("Z", "+00:00"))
        require(observed.utcoffset() is not None)
        age = ((now or datetime.now(UTC)) - observed).total_seconds()
        require(-10 <= age <= 60)
        require(
            _hex(record["container_id"])
            and record["image_id"] == image_id
            and re.fullmatch("sha256:[a-f0-9]{64}", image_id)
        )
        require(
            record["running"] is True
            and (record["docker_health"] is None if v3 else record["health"] == "healthy")
            and type(record["writer_count"]) is int
            and record["writer_count"] == 1
        )
        for key in POLICY_KEYS - {"resource", "origin", "peer_ip"}:
            require(_same_json(record[key], policy[key]) if v3 else record[key] == policy[key])
        if v3:
            require(_hex(record["runtime_generation_sha256"]))
            for key in V3_EXTRA - {"schema_version"}:
                require(_same_json(record[key], policy[key]) if v3 else record[key] == policy[key])
            require(
                type(record["ambient_sci_variables"]) is int
                and record["ambient_sci_variables"] == 0
            )
            require(all(type(m["rw"]) is bool for m in record["mounts"]))
            validate_files(record["files"], policy)
        require(record["environment_id"] == request["environment_id"])
        require(
            record["routing"]
            == {
                "origin": ORIGIN,
                "peer_ip": policy["peer_ip"],
                "container_id": record["container_id"],
                "upstream": f"http://{policy['container_ip']}:8080",
                "loaded_configuration_sha256": policy["routing_sha256"],
            }
        )
        return record
    except (ValueError, TypeError, KeyError, AttributeError):
        raise ValueError("qa_ovh_observation_refused") from None


def ssh_command(private, references=None):
    try:
        require(set(private) == {"host", "user", "port", "known_hosts_sha256"})
        references = references or {
            "identity_file": os.environ.get("AUREN_QA_OVH_IDENTITY_FILE", ""),
            "known_hosts_file": os.environ.get("AUREN_QA_OVH_KNOWN_HOSTS_FILE", ""),
        }
        require(
            set(references) == {"identity_file", "known_hosts_file"}
            and _hex(private["known_hosts_sha256"])
        )
        require(str(ipaddress.ip_address(private["host"])) == private["host"])
        require(
            private["user"] == "qa-audit" and type(private["port"]) is int and private["port"] == 22
        )
        from tools.qa_delivery.server import _private_feature_text

        for key in ("identity_file", "known_hosts_file"):
            require(bool(_private_feature_text(references[key]).strip()))
        require(
            hashlib.sha256(
                _private_feature_text(references["known_hosts_file"]).encode()
            ).hexdigest()
            == private["known_hosts_sha256"]
        )
        executable = shutil.which("ssh")
        require(executable)
        return [
            executable,
            "-F",
            "/dev/null",
            "-T",
            "-o",
            "BatchMode=yes",
            "-o",
            "StrictHostKeyChecking=yes",
            "-o",
            "GlobalKnownHostsFile=/dev/null",
            "-o",
            "UserKnownHostsFile=" + references["known_hosts_file"],
            "-o",
            "IdentitiesOnly=yes",
            "-o",
            "IdentityAgent=none",
            "-o",
            "ForwardAgent=no",
            "-o",
            "ClearAllForwardings=yes",
            "-o",
            "ProxyCommand=none",
            "-o",
            "ProxyJump=none",
            "-o",
            "ConnectTimeout=5",
            "-o",
            "ConnectionAttempts=1",
            "-o",
            "LogLevel=ERROR",
            "-i",
            references["identity_file"],
            "-p",
            "22",
            "qa-audit@" + private["host"],
            "auren-qa-observe-v1",
        ]
    except (OSError, ValueError, TypeError, KeyError):
        raise ValueError("qa_ovh_ssh_configuration_refused") from None


def bounded_ssh(private, request):
    """Single fixed command, 4KiB stdin, 64KiB stdout, 15s wall clock."""
    validate_request(request)
    payload = json.dumps(request, sort_keys=True).encode()
    require(len(payload) <= 4096)
    command = ssh_command(private)
    child = subprocess.Popen(  # noqa: S603 — validated fixed SSH argv, no shell
        command,
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,  # noqa: S603 — validated fixed SSH/command
        env={"PATH": os.environ.get("PATH", "/usr/bin:/bin")},
    )
    try:
        child.stdin.write(payload)
        child.stdin.close()
        deadline = time.monotonic() + 15
        data = bytearray()
        with selectors.DefaultSelector() as selector:
            selector.register(child.stdout, selectors.EVENT_READ)
            while True:
                remaining = deadline - time.monotonic()
                require(remaining > 0)
                ready = selector.select(remaining)
                require(ready)
                chunk = os.read(child.stdout.fileno(), min(8192, MAX_OUTPUT + 1 - len(data)))
                if not chunk:
                    break
                data.extend(chunk)
                require(len(data) <= MAX_OUTPUT)
        require(child.wait(timeout=max(0.01, deadline - time.monotonic())) == 0)
        from tools.qa_delivery.image_receipts import _pairs

        return json.loads(data, object_pairs_hook=_pairs)
    except (OSError, ValueError, subprocess.SubprocessError):
        raise ValueError("qa_ovh_ssh_observation_failed") from None
    finally:
        if child.poll() is None:
            child.kill()
        child.wait()
        child.stdout.close()


def observe_ovh(candidate, proof, client, ssh_runner=bounded_ssh, image_acquirer=None):
    from tools.qa_delivery.image_receipts import acquire_image_receipt
    from tools.qa_delivery.pipeline import digest

    try:
        target = candidate["target"]
        provider = proof["provider"]
        require(set(provider) == {"kind", "image_reference", "ssh", "policy"})
        require(provider["kind"] == "OVH" and target["provider"] == "OVH")
        policy = validate_policy(provider["policy"])
        v3 = policy.get("schema_version") in {V3_POLICY, V4_POLICY}
        contract_version = policy["schema_version"].rsplit("/", 1)[1] if v3 else "2.0.0"
        for closed_policy, source, config, image in [
            (V3_POLICY, V3_SOURCE, V3_CONFIG, V3_IMAGE),
            (V4_POLICY, V4_SOURCE, V4_CONFIG, V4_IMAGE),
        ]:
            if (
                target["source_sha"] == source
                or target["configuration_sha256"] == config
                or target["deployment_reference"] == "ovh:auren-qa-rel03/" + image
            ):
                require(policy.get("schema_version") == closed_policy)
        require(
            provider["ssh"]["host"] == policy["peer_ip"]
            and target["url"] == ORIGIN
            and target["configuration_sha256"] == policy["configuration_sha256"]
            and target["feature_profiles"] == policy["feature_profiles"]
            and target["environment_id"] == policy["environment_id"]
        )
        image = (image_acquirer or acquire_image_receipt)(
            provider["image_reference"], client, os.environ.get("GH_TOKEN", "")
        )
        require(image["source_sha"] == target["source_sha"])
        require(target["deployment_reference"] == "ovh:" + RESOURCE + "/" + image["image_id"])
        if v3:
            require(
                image["source_sha"] == policy["source_sha"]
                and image["image_id"] == policy["image_id"]
            )

        def observe():
            request = {
                "schema_version": "qa-ovh-observation-request/" + contract_version,
                "nonce": os.urandom(32).hex(),
                "candidate_sha256": digest(candidate),
                "environment_id": target["environment_id"],
                "resource": RESOURCE,
            }
            return validate_observation(
                ssh_runner(provider["ssh"], request), request, policy, image["image_id"]
            )

        before = observe()

        def get(path):
            with client.stream(
                "GET", ORIGIN + path, follow_redirects=False, timeout=15
            ) as response:
                require(response.status_code == 200)
                stream = response.extensions.get("network_stream")
                require(stream is not None)
                sock = stream.get_extra_info("socket")
                tls = stream.get_extra_info("ssl_object")
                require(
                    sock is not None
                    and tls is not None
                    and tls.context.check_hostname
                    and tls.context.verify_mode == ssl.CERT_REQUIRED
                    and bool(tls.getpeercert())
                )
                require(str(ipaddress.ip_address(sock.getpeername()[0])) == policy["peer_ip"])
                data = bytearray()
                for part in response.iter_bytes():
                    data.extend(part)
                    require(len(data) <= MAX_OUTPUT)
                from tools.qa_delivery.image_receipts import _pairs

                return json.loads(data, object_pairs_hook=_pairs)

        version = get("/__qa_version")
        require(version == proof["version"])
        require(
            version["source_sha"] == target["source_sha"]
            and version["environment_id"] == target["environment_id"]
            and version["ownership_anchor_sha256"] == target["ownership_anchor_sha256"]
            and version["server_schema"] == candidate["compatibility"]["server_schema"]
            and version["api_contracts"] == [candidate["compatibility"]["api"]]
            and version["inventory"] == candidate["compatibility"]["inventory"]
            and version["data_scope"] == "SYNTHETIC_ONLY"
            and version["feature_profiles"] == policy["feature_profiles"]
            and _hex(version["packaging_digest"])
            and type(version["authority"]["generation"]) is int
            and version["authority"]["generation"] > 0
        )
        health = get("/__qa_health")
        expected_health = {"status": "ok", "transport_only": True}
        require(_same_json(health, expected_health) if v3 else health == expected_health)
        if v3:
            require(_same_json(get("/__qa_version"), version))
            require(_same_json(get("/__qa_health"), expected_health))
        after = observe()
        if v3:
            final_now = datetime.now(UTC)
            for record in (before, after):
                validate_observation(
                    record,
                    {
                        "schema_version": "qa-ovh-observation-request/" + contract_version,
                        "nonce": record["nonce"],
                        "candidate_sha256": digest(candidate),
                        "environment_id": policy["environment_id"],
                        "resource": RESOURCE,
                    },
                    policy,
                    image["image_id"],
                    now=final_now,
                )
            require(
                datetime.fromisoformat(before["observed_at"].replace("Z", "+00:00"))
                <= datetime.fromisoformat(after["observed_at"].replace("Z", "+00:00"))
            )
        ignore = {"nonce", "observed_at"}
        require(
            {k: v for k, v in before.items() if k not in ignore}
            == {k: v for k, v in after.items() if k not in ignore}
        )
        return target
    except (OSError, ValueError, KeyError, TypeError, AttributeError, httpx.HTTPError):
        raise ValueError("qa_ovh_target_proof_required") from None
