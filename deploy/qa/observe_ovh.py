#!/usr/bin/env python3
"""Install only under distinct administrator authorization, outside app checkout.

Forced command: /usr/local/libexec/auren-qa-observe-v1. No arguments are accepted.
Administrator pins root-owned policy, activation proof and loaded nginx generation.
This is not attestation against a compromised administrator or host.
"""

from __future__ import annotations

import hashlib
import ipaddress
import json
import os
import re
import stat
import subprocess
import sys
from contextlib import ExitStack
from datetime import UTC, datetime
from pathlib import Path

POLICY = Path("/etc/auren-qa/observer-policy.json")
ACTIVATION = Path("/etc/auren-qa/activation-proof.json")
ROUTING = Path("/etc/auren-qa/routing-loaded.json")
RESOURCE = "auren-qa-rel03"
RUNTIME_POLICY_FIELDS = (
    "environment_id",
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
)


POLICY_KEYS = set(RUNTIME_POLICY_FIELDS) | {"resource", "origin", "peer_ip"}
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
        raise ValueError("qa_ovh_collector_refused")


def admin_json(path):
    require(not any(p.is_symlink() for p in (path, *path.parents)))
    for parent in path.parents:
        info = parent.stat()
        require(info.st_uid == 0 and info.st_mode & 0o022 == 0)
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW)
    with os.fdopen(fd) as stream:
        info = os.fstat(stream.fileno())
        require(
            stat.S_ISREG(info.st_mode)
            and info.st_uid == 0
            and info.st_mode & 0o022 == 0
            and info.st_size <= 65536
        )
        return json.load(stream)


def _no_acl(fd):
    # ACLs can grant access beyond the mode bits. Unsupported inspection refuses.
    require(hasattr(os, "listxattr"))
    require(not any("acl" in key.lower() for key in os.listxattr(fd)))


def _identity(info, *, directory=False):
    common = (info.st_dev, info.st_ino, info.st_uid, info.st_gid, info.st_mode, info.st_nlink)
    return common if directory else common + (info.st_size, info.st_mtime_ns, info.st_ctime_ns)


def read_pinned_file(parent, name, digest, uid, gid, mode, *, stack=None, checks=None):
    """Read a bounded regular leaf through an already trusted directory FD."""
    require(isinstance(name, str) and name not in {"", ".", ".."} and "/" not in name)
    try:
        with ExitStack() as local:
            handles = stack if stack is not None else local
            fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=parent)
            handles.callback(os.close, fd)
            before = os.fstat(fd)
            require(stat.S_ISREG(before.st_mode) and 0 < before.st_size <= 65536)
            require(
                (before.st_uid, before.st_gid, stat.S_IMODE(before.st_mode), before.st_nlink)
                == (uid, gid, mode, 1)
            )
            _no_acl(fd)
            chunks, size = [], 0
            while True:
                chunk = os.read(fd, min(8192, 65537 - size))
                if not chunk:
                    break
                chunks.append(chunk)
                size += len(chunk)
                require(size <= 65536)
            data = b"".join(chunks)
            actual = hashlib.sha256(data).hexdigest()
            require(digest is None or actual == digest)
            require(_identity(before) == _identity(os.fstat(fd)) and len(data) == before.st_size)
            bound = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=parent)
            handles.callback(os.close, bound)
            require(_identity(before) == _identity(os.fstat(bound)))
            _no_acl(bound)
            if checks is not None:
                require(stack is not None)
                checks.append((parent, name, fd, before))
            return data, {"sha256": actual, "uid": uid, "gid": gid, "mode": mode, "links": 1}
    except (OSError, TypeError) as exc:
        raise ValueError("qa_ovh_collector_refused") from exc


def _recheck_leaves(checks):
    for parent, name, fd, before in checks:
        require(_identity(before) == _identity(os.fstat(fd)))
        _no_acl(fd)
        bound = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=parent)
        try:
            require(_identity(before) == _identity(os.fstat(bound)))
            _no_acl(bound)
        finally:
            os.close(bound)


def _trusted_directories(path, stack, terminal=None):
    """Open every ancestor without following links; keep namespace bindings alive."""
    require(path.is_absolute() and ".." not in path.parts)
    fd = os.open("/", os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    stack.callback(os.close, fd)
    bindings, parents = [], []
    for index, component in enumerate(path.parts):
        if index:
            parent = fd
            fd = os.open(component, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=parent)
            stack.callback(os.close, fd)
            bindings.append((parent, component, fd, _identity(os.fstat(fd), directory=True)))
        info = os.fstat(fd)
        _no_acl(fd)
        metadata = {"uid": info.st_uid, "gid": info.st_gid, "mode": stat.S_IMODE(info.st_mode)}
        if terminal is not None and index == len(path.parts) - 1:
            require(metadata == terminal)
        else:
            require(info.st_uid == 0 and info.st_mode & 0o022 == 0)
        parents.append(metadata)
    return fd, parents, bindings


def _recheck_bindings(bindings):
    for parent, name, child, identity in bindings:
        bound = os.open(name, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=parent)
        try:
            require(
                identity
                == _identity(os.fstat(bound), directory=True)
                == _identity(os.fstat(child), directory=True)
            )
            _no_acl(bound)
        finally:
            os.close(bound)


def strict_admin_json(path):
    # Static administrator paths only; initial v2 acquisition stays unchanged.
    with ExitStack() as stack:
        parent, _, bindings = _trusted_directories(path.parent, stack)
        info = os.stat(path.name, dir_fd=parent, follow_symlinks=False)
        require(info.st_uid == 0 and info.st_mode & 0o022 == 0)
        checks = []
        data, _ = read_pinned_file(
            parent,
            path.name,
            None,
            0,
            info.st_gid,
            stat.S_IMODE(info.st_mode),
            stack=stack,
            checks=checks,
        )
        _recheck_bindings(bindings)
        _recheck_leaves(checks)
        return json.loads(data)


def attest_files(policy):
    """Only the two fixed Docker volume roots; no request-provided path or bytes."""
    mounts, profile = (
        (V4_MOUNTS, V4_PROFILE)
        if policy.get("schema_version") == V4_POLICY
        else (V3_MOUNTS, V3_PROFILE)
    )
    result = {}
    with ExitStack() as stack:
        all_bindings, checks = [], []
        for key, mount, leaf, uid, mode, digest in [
            (
                "configuration",
                mounts[1],
                "qa-config.json",
                10001,
                0o600,
                policy["configuration_sha256"],
            ),
            (
                "runtime_profile",
                mounts[2],
                "runtime-profile.json",
                0,
                0o440,
                profile["profile_sha256"],
            ),
        ]:
            root = Path("/var/lib/docker/volumes") / mount["source"] / "_data"
            parent, parents, bindings = _trusted_directories(
                root, stack, {"uid": uid, "gid": 10001, "mode": 0o700 if uid else 0o550}
            )
            data, evidence = read_pinned_file(
                parent, leaf, digest, uid, 10001, mode, stack=stack, checks=checks
            )
            if key == "configuration":
                config = json.loads(data)
                require(
                    config["source_sha"] == policy["source_sha"]
                    and config["environment_id"] == policy["environment_id"]
                )
                require(config["muscle_observed_load_runtime"] == policy["runtime_profile"])
            result[key] = {**evidence, "parents": parents}
            all_bindings.extend(bindings)
        _recheck_bindings(all_bindings)
        _recheck_leaves(checks)
    validate_files(result, policy)
    return result


def fixed_read(args, maximum=65536):
    # All call sites pass fixed executables/commands; no user-provided shell.
    with __import__("tempfile").TemporaryFile() as output:
        child = subprocess.Popen(  # noqa: S603 — fixed administrator readonly command table, no shell
            args,
            stdout=output,
            stderr=subprocess.DEVNULL,  # noqa: S603 — fixed readonly command table
            env={"PATH": "/usr/sbin:/usr/bin:/sbin:/bin"},
        )
        try:
            import time

            deadline = time.monotonic() + 4
            while child.poll() is None:
                require(output.tell() <= maximum and time.monotonic() < deadline)
                time.sleep(0.02)
            require(child.returncode == 0 and output.tell() <= maximum)
            output.seek(0)
            return output.read(maximum + 1)
        finally:
            if child.poll() is None:
                child.kill()
            child.wait()


def process_identity(pid):
    require(type(pid) is int and pid > 1)
    # Linux start ticks distinguish PID reuse. Children generation pins reloads.
    raw = Path(f"/proc/{pid}/stat").read_text()
    tail = raw[raw.rindex(")") + 2 :].split()
    return {"pid": pid, "start_ticks": int(tail[19])}


def qa_http_vhost():
    return """server {
    listen 80;
    listen [::]:80;
    server_name qa.spignos.com;
    access_log off;
    error_log /dev/null crit;
    location ^~ /.well-known/acme-challenge/ {
        root /var/lib/auren-qa-acme;
        default_type text/plain;
        try_files $uri =404;
    }
    location / {
        return 404;
    }
}
"""


def qa_vhost(policy):
    address = ipaddress.ip_address(policy["peer_ip"])
    require(
        not address.is_private
        and not address.is_loopback
        and not address.is_unspecified
        and not address.is_multicast
    )
    peer = f"[{address}]" if address.version == 6 else str(address)
    upstream = private_address(policy["container_ip"])
    return (
        qa_http_vhost()
        + """server {
    listen 443 ssl;
    server_name qa.spignos.com;
    ssl_certificate /etc/letsencrypt/live/qa.spignos.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/qa.spignos.com/privkey.pem;
    access_log off;
    error_log /dev/null crit;
    location / {
        proxy_pass http://CONTAINER_IP:8080;
        proxy_set_header Host qa.spignos.com;
        proxy_set_header X-Forwarded-Proto https;
    }
}
""".replace("listen 443 ssl;", f"listen {peer}:443 ssl;").replace("CONTAINER_IP", upstream)
    )


def private_address(value):
    address = ipaddress.ip_address(value)
    require(
        isinstance(address, ipaddress.IPv4Address)
        and str(address) == value
        and any(
            address in ipaddress.ip_network(n)
            for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")
        )
    )
    return str(address)


def validate_policy(policy):
    """Close the administrator input before any projection reaches SSH stdout."""
    if isinstance(policy, dict) and policy.get("schema_version") == V4_POLICY:
        return validate_v4_policy(policy)
    if isinstance(policy, dict) and policy.get("schema_version") == V3_POLICY:
        return validate_v3_policy(policy)
    require(
        isinstance(policy, dict)
        and set(policy) == set(RUNTIME_POLICY_FIELDS) | {"resource", "origin", "peer_ip"}
    )
    require(policy["resource"] == RESOURCE and policy["origin"] == "https://qa.spignos.com")
    require(
        isinstance(policy["environment_id"], str)
        and re.fullmatch("qa-[a-z0-9_-]{3,60}", policy["environment_id"])
    )
    peer = ipaddress.ip_address(policy["peer_ip"])
    require(
        not peer.is_private
        and not peer.is_loopback
        and not peer.is_multicast
        and not peer.is_unspecified
    )
    private_address(policy["container_ip"])
    require(type(policy["uid"]) is int and policy["uid"] == 10001)
    require(
        policy["ports"] == []
        and policy["network"] == "auren-qa-rel03-internal"
        and policy["restart_policy"] == "no"
    )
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
    for key, maximum in (
        ("memory_bytes", 2 * 1024**3),
        ("nano_cpus", 2 * 10**9),
        ("pids_limit", 256),
    ):
        require(type(policy[key]) is int and 0 < policy[key] <= maximum)
    for key in ("configuration_sha256", "routing_sha256"):
        require(isinstance(policy[key], str) and re.fullmatch("[a-f0-9]{64}", policy[key]))
    require(
        policy["feature_profiles"]
        == {
            "BODY": "body-measurements/1.0.0",
            "NUT": "nutrition-manual/1.0.0",
            "LIBRARY": "owned-library/1.0.0",
            "BUILDER": "program-builder/1.0.0",
        }
    )


def verify_loaded_routing(policy, loaded, config, identities):
    require(
        set(loaded) == {"configuration_sha256", "master", "workers", "qa_vhost", "container_id"}
    )
    require(
        loaded["container_id"] == identities["container_id"]
        and re.fullmatch("[a-f0-9]{64}", loaded["container_id"])
    )
    require(
        hashlib.sha256(config).hexdigest()
        == loaded["configuration_sha256"]
        == policy["routing_sha256"]
    )
    require(loaded["master"] == identities["master"] and loaded["workers"] == identities["workers"])
    expected = qa_vhost(policy)
    require(loaded["qa_vhost"] == expected)
    text = config.decode("utf-8")
    marker = "# configuration file /etc/nginx/sites-enabled/zz-auren-qa-rel03.conf:\n"
    require(text.count(marker) == 1)
    section = text.split(marker, 1)[1].split("# configuration file ", 1)[0].strip() + "\n"
    require(
        section == expected
        and len(re.findall(r"\bserver_name\s+[^;]*\bqa\.spignos\.com\b", text)) == 2
    )


def verify_network(policy, container, network, input_rules, qa_rules):
    """Acquire all these inputs on every observation; no app-provided network facts."""
    name = "auren-qa-rel03-internal"
    require(policy["network"] == network["Name"] == name)
    require(network["Driver"] == "bridge" and network["Scope"] == "local")
    require(network["Internal"] is True and network["EnableIPv6"] is False)
    require(
        network["Options"]
        == {
            "com.docker.network.bridge.name": "br-auren-qa",
            "com.docker.network.bridge.enable_icc": "false",
        }
    )
    require(network.get("Labels", {}).get("org.auren.qa") == "rel03")
    require(set(network["Containers"]) == {container["Id"]})
    attached = container["NetworkSettings"]["Networks"]
    require(set(attached) == {name} and attached[name]["NetworkID"] == network["Id"])
    address = private_address(policy["container_ip"])
    require(attached[name]["IPAddress"] == address)
    endpoint = ipaddress.ip_interface(network["Containers"][container["Id"]]["IPv4Address"])
    require(str(endpoint.ip) == address)
    subnets = network["IPAM"]["Config"]
    require(len(subnets) == 1 and endpoint.network == ipaddress.ip_network(subnets[0]["Subnet"]))
    require(
        endpoint.ip not in (endpoint.network.network_address, endpoint.network.broadcast_address)
    )
    rules = [line for line in input_rules.decode().splitlines() if line.startswith("-A INPUT ")]
    require(
        rules
        and rules[0] == "-A INPUT -i br-auren-qa -j AUREN-QA-IN"
        and rules.count(rules[0]) == 1
    )
    lines = qa_rules.decode().splitlines()
    require(
        lines
        in [
            [
                "-N AUREN-QA-IN",
                f"-A AUREN-QA-IN -m conntrack --ctstate {states} -j ACCEPT",
                "-A AUREN-QA-IN -j DROP",
            ]
            for states in ("RELATED,ESTABLISHED", "ESTABLISHED,RELATED")
        ]
    )


def project_runtime(policy, activation, container, writers, *, files=None):
    """Pure projection; caller supplies actually acquired fixed-command output."""
    validate_policy(policy)
    state, host = container["State"], container["HostConfig"]
    require(container["Name"] == "/" + RESOURCE and state["Running"] is True)
    v3 = policy.get("schema_version") in {V3_POLICY, V4_POLICY}
    if v3:
        require("Health" in state and state["Health"] is None)
        require(container["Config"]["User"] == "10001:10001")
        require(container["Config"]["SCIEnv"] == [])
        require(host["MemorySwap"] == policy["memory_swap_bytes"])
        require(container["Image"] == policy["image_id"])
        validate_files(files, policy)
        require(
            all(
                m["Source"] == "/var/lib/docker/volumes/" + m["Name"] + "/_data"
                and type(m["RW"]) is bool
                for m in container["Mounts"]
            )
        )
    else:
        require(state["Health"]["Status"] == "healthy")
        require(container["Config"]["User"] == "10001")
    require(not host["Privileged"])
    require(container["Config"]["Entrypoint"] == ["python", "-m", "tools.qa_delivery.bootstrap"])
    require(
        container["Config"]["Cmd"]
        == [
            "--config",
            "/etc/secrets/qa-config.json",
            "--activation",
            "/var/lib/qa/activation.json",
        ]
    )
    require(
        host["ReadonlyRootfs"] is True
        and host["CapAdd"] in (None, [])
        and host["CapDrop"] == ["ALL"]
        and "no-new-privileges" in host["SecurityOpt"]
    )
    require(
        host["Devices"] in (None, []) and host["PidMode"] == "" and host["IpcMode"] == "private"
    )
    require(host["Tmpfs"] == {"/tmp": "rw,noexec,nosuid,size=67108864,mode=1777"})  # noqa: S108 — bounded container tmpfs policy, no host temp path
    require(host["NetworkMode"] == policy["network"])
    require(host["PortBindings"] in (None, {}) and host["PublishAllPorts"] is False)
    require(container["NetworkSettings"]["Ports"] == {"8080/tcp": None})
    require(policy["ports"] == [])
    address = private_address(policy["container_ip"])
    attached = container["NetworkSettings"]["Networks"]
    require(
        set(attached) == {policy["network"]} and attached[policy["network"]]["IPAddress"] == address
    )
    mounts = [
        {
            "type": m["Type"],
            "source": m.get("Name", ""),
            "destination": m["Destination"],
            "rw": m["RW"],
        }
        for m in container["Mounts"]
    ]
    require(
        sorted(mounts, key=lambda m: m["destination"])
        == sorted(policy["mounts"], key=lambda m: m["destination"])
    )
    require(set(activation) == {"container_id", "image_id", "started_at", "configuration_sha256"})
    require(
        activation
        == {
            "container_id": container["Id"],
            "image_id": container["Image"],
            "started_at": state["StartedAt"],
            "configuration_sha256": policy["configuration_sha256"],
        }
    )
    require(len(writers) == 1 and container["Id"].startswith(writers[0]))
    result = {
        **{key: policy[key] for key in RUNTIME_POLICY_FIELDS},
        "container_id": container["Id"],
        "image_id": container["Image"],
        "running": True,
        "health": "healthy",
        "writer_count": 1,
        "uid": 10001,
        "mounts": policy["mounts"],
        "ports": policy["ports"],
        "restart_policy": host["RestartPolicy"]["Name"],
        "memory_bytes": host["Memory"],
        "nano_cpus": host["NanoCpus"],
        "pids_limit": host["PidsLimit"],
        "routing": {
            "origin": policy["origin"],
            "peer_ip": policy["peer_ip"],
            "container_id": container["Id"],
            "upstream": f"http://{address}:8080",
            "loaded_configuration_sha256": policy["routing_sha256"],
        },
    }
    if v3:
        result.pop("health")
        result.update({key: policy[key] for key in V3_EXTRA - {"schema_version"}})
        result.update(files=files, docker_health=None, ambient_sci_variables=0)
    return result


def collect(request):
    require(os.geteuid() == 0)
    require(
        set(request)
        == {"schema_version", "nonce", "candidate_sha256", "environment_id", "resource"}
    )
    require(
        request["schema_version"]
        in {
            "qa-ovh-observation-request/2.0.0",
            "qa-ovh-observation-request/3.0.0",
            "qa-ovh-observation-request/4.0.0",
        }
        and request["resource"] == RESOURCE
    )
    require(
        all(
            isinstance(request[k], str) and re.fullmatch("[a-f0-9]{64}", request[k])
            for k in ("nonce", "candidate_sha256")
        )
    )
    v3 = request["schema_version"] in {
        "qa-ovh-observation-request/3.0.0",
        "qa-ovh-observation-request/4.0.0",
    }
    read_admin = strict_admin_json if v3 else admin_json
    policy = read_admin(POLICY)
    validate_policy(policy)
    version = request["schema_version"].rsplit("/", 1)[1]
    require(
        policy.get("schema_version") == "qa-ovh-observation-policy/" + version
        if v3
        else policy.get("schema_version") not in {V3_POLICY, V4_POLICY}
    )
    require(request["environment_id"] == policy["environment_id"])
    fields = (
        "Privileged",
        "ReadonlyRootfs",
        "CapAdd",
        "CapDrop",
        "SecurityOpt",
        "Devices",
        "PidMode",
        "IpcMode",
        "Tmpfs",
        "NetworkMode",
        "PortBindings",
        "PublishAllPorts",
        "RestartPolicy",
        "Memory",
        "NanoCpus",
        "PidsLimit",
    )
    if v3:
        fields += ("MemorySwap",)
    host = ",".join('"' + name + '":{{json .HostConfig.' + name + "}}" for name in fields)
    projection = (
        '{"Id":{{json .Id}},"Name":{{json .Name}},"Image":{{json .Image}},"State":{"Running":{{json .State.Running}},"StartedAt":{{json .State.StartedAt}},"Health":{"Status":{{json .State.Health.Status}}}},"HostConfig":{'
        + host
        + '},"Mounts":{{json .Mounts}},"Config":{"User":{{json .Config.User}},"Entrypoint":{{json .Config.Entrypoint}},"Cmd":{{json .Config.Cmd}}},"NetworkSettings":{"Ports":{{json .NetworkSettings.Ports}},"Networks":{{json .NetworkSettings.Networks}}}}'
    )
    if v3:
        projection = projection.replace(
            '"Health":{"Status":{{json .State.Health.Status}}}',
            '"Health":{{if index .State "Health"}}{"Status":{{json .State.Health.Status}}}{{else}}null{{end}}',
        )
        # Inspect never emits the ambient environment. Only SCI-prefixed entries
        # are acquired, and any such entry refuses this exact launcher profile.
        sci = '{{ $sep := "" }}[{{range .Config.Env}}{{if eq (printf "%.21s" .) "MUSCLE_OBSERVED_LOAD_"}}{{$sep}}{{json .}}{{$sep = ","}}{{end}}{{end}}]'
        projection = projection.replace(
            '"User":{{json .Config.User}}', '"SCIEnv":' + sci + ',"User":{{json .Config.User}}'
        )
    container = json.loads(
        fixed_read(["/usr/bin/docker", "inspect", "--format", projection, RESOURCE])
    )
    container = [container]
    require(len(container) == 1)
    container = container[0]
    network = json.loads(
        fixed_read(["/usr/bin/docker", "network", "inspect", "auren-qa-rel03-internal"])
    )
    require(isinstance(network, list) and len(network) == 1)
    verify_network(
        policy,
        container,
        network[0],
        fixed_read(["/usr/sbin/iptables", "-S", "INPUT"]),
        fixed_read(["/usr/sbin/iptables", "-S", "AUREN-QA-IN"]),
    )
    writers = (
        fixed_read(
            [
                "/usr/bin/docker",
                "ps",
                "--filter",
                "volume=auren-qa-rel03-data",
                "--format",
                "{{.ID}}",
            ]
        )
        .decode()
        .splitlines()
    )
    read_admin = strict_admin_json if v3 else admin_json
    files = attest_files(policy) if v3 else None
    result = project_runtime(policy, read_admin(ACTIVATION), container, writers, files=files)
    loaded = read_admin(ROUTING)
    master = int(Path("/run/nginx.pid").read_text().strip())
    children = Path(f"/proc/{master}/task/{master}/children").read_text().split()
    identities = {
        "master": process_identity(master),
        "workers": [process_identity(int(p)) for p in children],
        "container_id": container["Id"],
    }
    verify_loaded_routing(
        policy, loaded, fixed_read(["/usr/sbin/nginx", "-T"], 1024 * 1024), identities
    )
    if v3:
        generation = {**identities, "started_at": container["State"]["StartedAt"]}
        result["runtime_generation_sha256"] = hashlib.sha256(
            json.dumps(generation, sort_keys=True, separators=(",", ":"), allow_nan=False).encode()
        ).hexdigest()
    return {
        **result,
        "schema_version": "qa-ovh-observation/" + version,
        "nonce": request["nonce"],
        "candidate_sha256": request["candidate_sha256"],
        "observed_at": datetime.now(UTC).isoformat(),
    }


def main():
    try:
        require(
            len(sys.argv) == 1
            and os.environ.get("SSH_ORIGINAL_COMMAND", "auren-qa-observe-v1")
            == "auren-qa-observe-v1"
        )
        raw = sys.stdin.buffer.read(4097)
        require(len(raw) <= 4096)
        response = json.dumps(collect(json.loads(raw)), sort_keys=True).encode()
        require(len(response) <= 65536)
        sys.stdout.buffer.write(response)
    except (ValueError, OSError, KeyError, TypeError, AttributeError):
        print("qa_ovh_collector_refused", file=sys.stderr)
        raise SystemExit(1) from None


if __name__ == "__main__":
    main()
