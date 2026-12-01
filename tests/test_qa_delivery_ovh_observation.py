"""Synthetic host/TLS boundaries; no host commands or remote mutation."""

import hashlib
import ssl
from copy import deepcopy
from datetime import UTC, datetime

import httpx
import pytest


def fixture():
    from tools.qa_delivery.server import FEATURE_PROFILES

    policy = dict(
        environment_id="qa-rel03",
        resource="auren-qa-rel03",
        origin="https://qa.spignos.com",
        peer_ip="8.8.8.8",
        uid=10001,
        mounts=[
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
        ],
        ports=[],
        container_ip="172.23.0.2",
        network="auren-qa-rel03-internal",
        restart_policy="no",
        memory_bytes=1073741824,
        nano_cpus=1000000000,
        pids_limit=128,
        configuration_sha256="c" * 64,
        routing_sha256="d" * 64,
        feature_profiles=FEATURE_PROFILES,
    )
    request = dict(
        schema_version="qa-ovh-observation-request/2.0.0",
        nonce="a" * 64,
        candidate_sha256="b" * 64,
        environment_id="qa-rel03",
        resource="auren-qa-rel03",
    )
    observation = dict(
        schema_version="qa-ovh-observation/2.0.0",
        nonce=request["nonce"],
        candidate_sha256=request["candidate_sha256"],
        observed_at="2026-11-15T12:00:00Z",
        environment_id="qa-rel03",
        container_id="f" * 64,
        image_id="sha256:" + "e" * 64,
        running=True,
        health="healthy",
        writer_count=1,
        **{
            k: deepcopy(v)
            for k, v in policy.items()
            if k not in {"resource", "origin", "peer_ip", "environment_id"}
        },
        routing={
            "origin": policy["origin"],
            "peer_ip": policy["peer_ip"],
            "container_id": "f" * 64,
            "upstream": "http://172.23.0.2:8080",
            "loaded_configuration_sha256": policy["routing_sha256"],
        },
    )
    return policy, request, observation


def v3_fixture():
    """Sanitized identities from29November; no secret configuration bytes."""
    p, q, r = fixture()
    p.update(
        schema_version="qa-ovh-observation-policy/3.0.0",
        environment_id="qa-rel03-rc01-20261117",
        gid=10001,
        source_sha="4abe0c1c25536b0557e6933d70488f4f2935821c",
        image_id="sha256:30ce094fa174c02e3c7b032c05d919198f91e81f94b59743366c570f847c9ad7",
        configuration_sha256="179df83526e5fcb7594a74d65c7866fe70b2a1632514fdac5e84b8e765949cc7",
        memory_bytes=2147483648,
        memory_swap_bytes=2147483648,
        runtime_profile={
            "profile_file": "/etc/auren-sci/runtime-profile.json",
            "profile_sha256": "7393823870a2dc71e6d3ef273e27b5897c6a014d81be7d010ec46c9ebfabf083",
        },
    )
    p["mounts"][1]["source"] = "auren-sciops01-activate-20261129-r1-config"
    p["mounts"].append(
        {
            "type": "volume",
            "source": "auren-sciops01-activate-20261129-r1-profile",
            "destination": "/etc/auren-sci",
            "rw": False,
        }
    )
    q.update(schema_version="qa-ovh-observation-request/3.0.0", environment_id=p["environment_id"])
    r.pop("health")
    r.update(
        {
            k: deepcopy(v)
            for k, v in p.items()
            if k not in {"schema_version", "resource", "origin", "peer_ip"}
        }
    )
    r.update(
        schema_version="qa-ovh-observation/3.0.0",
        docker_health=None,
        ambient_sci_variables=0,
        runtime_generation_sha256="2" * 64,
    )
    r["files"] = {}
    for key, uid, mode, digest in [
        ("configuration", 10001, 0o600, p["configuration_sha256"]),
        ("runtime_profile", 0, 0o440, p["runtime_profile"]["profile_sha256"]),
    ]:
        parents = [{"uid": 0, "gid": 0, "mode": 0o755} for _ in range(6)]
        parents.append({"uid": uid, "gid": 10001, "mode": 0o700 if uid else 0o550})
        r["files"][key] = {
            "sha256": digest,
            "uid": uid,
            "gid": 10001,
            "mode": mode,
            "links": 1,
            "parents": parents,
        }
    return p, q, r


def v4_fixture():
    """Closed prospective v4 fixture; this is not live deployment evidence."""
    p, q, r = v3_fixture()
    p.update(
        schema_version="qa-ovh-observation-policy/4.0.0",
        source_sha="0d3f9fdc41c31e3071309b448108d106d777892a",
        image_id="sha256:b1163487638da5c57e1968be80eb285c017b38e0a46daeaa5abd68d65e9aee08",
        configuration_sha256="898f5247e924228ebf219ff061f0adec5ed8beb01e9c0935fdab91f8394485d0",
        runtime_profile={
            "profile_file": "/etc/auren-sci/runtime-profile.json",
            "profile_sha256": "45dfe6151c76036ac639a8df35e539096b2de7683654e1510265f2144f0706bc",
        },
    )
    p["mounts"][1]["source"] = "auren-fenetre01-qa-20261201-config"
    p["mounts"][2]["source"] = "auren-fenetre01-qa-20261201-profile"
    q["schema_version"] = "qa-ovh-observation-request/4.0.0"
    for key in ("source_sha", "image_id", "configuration_sha256", "runtime_profile", "mounts"):
        r[key] = deepcopy(p[key])
    r["schema_version"] = "qa-ovh-observation/4.0.0"
    r["files"]["configuration"]["sha256"] = p["configuration_sha256"]
    r["files"]["runtime_profile"]["sha256"] = p["runtime_profile"]["profile_sha256"]
    return p, q, r


def v3_runtime_fixture(generation=3):
    p, q, r = (v3_fixture if generation == 3 else v4_fixture)()
    host = {
        "Privileged": False,
        "ReadonlyRootfs": True,
        "CapAdd": [],
        "CapDrop": ["ALL"],
        "SecurityOpt": ["no-new-privileges"],
        "Devices": [],
        "PidMode": "",
        "IpcMode": "private",
        "Tmpfs": {"/tmp": "rw,noexec,nosuid,size=67108864,mode=1777"},
        "NetworkMode": p["network"],
        "PortBindings": {},
        "PublishAllPorts": False,
        "RestartPolicy": {"Name": "no"},
        "Memory": 2147483648,
        "MemorySwap": 2147483648,
        "NanoCpus": 1000000000,
        "PidsLimit": 128,
    }
    container = {
        "Id": r["container_id"],
        "Image": p["image_id"],
        "Name": "/auren-qa-rel03",
        "State": {"Running": True, "Health": None, "StartedAt": "2026-11-29T11:27:00Z"},
        "HostConfig": host,
        "Config": {
            "User": "10001:10001",
            "Entrypoint": ["python", "-m", "tools.qa_delivery.bootstrap"],
            "Cmd": [
                "--config",
                "/etc/secrets/qa-config.json",
                "--activation",
                "/var/lib/qa/activation.json",
            ],
            "SCIEnv": [],
        },
        "NetworkSettings": {
            "Ports": {"8080/tcp": None},
            "Networks": {p["network"]: {"IPAddress": p["container_ip"]}},
        },
        "Mounts": [
            {
                "Type": m["type"],
                "Name": m["source"],
                "Source": "/var/lib/docker/volumes/" + m["source"] + "/_data",
                "Destination": m["destination"],
                "RW": m["rw"],
            }
            for m in p["mounts"]
        ],
    }
    activation = {
        "container_id": container["Id"],
        "image_id": container["Image"],
        "started_at": container["State"]["StartedAt"],
        "configuration_sha256": p["configuration_sha256"],
    }
    return p, q, r, container, activation


@pytest.mark.parametrize("generation", [3, 4])
def test_v3_collector_projects_absence_and_pinned_files_without_secret_values(generation):
    from deploy.qa.observe_ovh import project_runtime

    p, _, r, c, a = v3_runtime_fixture(generation)
    c["Config"]["NEVER_EMIT"] = "SYNTHETIC_SENTINEL_PRIVATE_VALUE"
    result = project_runtime(p, a, c, [c["Id"][:12]], files=r["files"])
    assert result["docker_health"] is None and "health" not in result
    assert result["files"] == r["files"] and result["ambient_sci_variables"] == 0
    assert result["gid"] == 10001 and result["memory_swap_bytes"] == 2147483648
    assert "SYNTHETIC_SENTINEL_PRIVATE_VALUE" not in __import__("json").dumps(result)


@pytest.mark.parametrize(
    "damage",
    [
        "unhealthy",
        "starting",
        "missing_health",
        "uid",
        "gid",
        "ambient",
        "source_path",
        "mount_rw",
        "swap",
        "file_digest",
        "file_permissions",
        "activation",
    ],
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_collector_refuses_runtime_or_file_divergence(generation, damage):
    from deploy.qa.observe_ovh import project_runtime

    p, _, r, c, a = v3_runtime_fixture(generation)
    if damage in {"unhealthy", "starting"}:
        c["State"]["Health"] = {"Status": damage}
    elif damage == "missing_health":
        c["State"].pop("Health")
    elif damage in {"uid", "gid"}:
        c["Config"]["User"] = "0:10001" if damage == "uid" else "10001:0"
    elif damage == "ambient":
        c["Config"]["SCIEnv"] = ["MUSCLE_OBSERVED_LOAD_OTHER=SYNTHETIC_PRIVATE"]
    elif damage == "source_path":
        c["Mounts"][2]["Source"] = "/tmp/other"
    elif damage == "mount_rw":
        c["Mounts"][2]["RW"] = True
    elif damage == "swap":
        c["HostConfig"]["MemorySwap"] += 1
    elif damage == "file_digest":
        r["files"]["configuration"]["sha256"] = "0" * 64
    elif damage == "file_permissions":
        r["files"]["runtime_profile"]["mode"] = 0o644
    elif damage == "activation":
        a["container_id"] = "0" * 64
    with pytest.raises(ValueError, match="qa_ovh"):
        project_runtime(p, a, c, [c["Id"][:12]], files=r["files"])


@pytest.mark.parametrize("generation", [3, 4])
def test_v3_missing_file_authority_never_projects_success(generation):
    from deploy.qa.observe_ovh import project_runtime

    p, _, _, c, a = v3_runtime_fixture(generation)
    with pytest.raises(ValueError):
        project_runtime(p, a, c, [c["Id"][:12]])


@pytest.mark.parametrize(
    "damage", [None, "digest", "mode", "hardlink", "symlink", "fifo", "large", "acl", "replace"]
)
def test_pinned_file_reads_real_fd_and_refuses_untrusted_or_replaced_bytes(
    tmp_path, monkeypatch, damage
):
    import os

    from deploy.qa import observe_ovh as collector

    if not hasattr(collector.os, "listxattr"):
        # macOS host lacks this Linux API: only ACL acquisition is a controlled
        # seam here. Linux CI executes the real ACL API and all real FD reads.
        monkeypatch.setattr(collector.os, "listxattr", lambda *_: [], raising=False)
    path = tmp_path / "qa-config.json"
    data = b'{"private":"SYNTHETIC_SENTINEL"}'
    path.write_bytes(data)
    path.chmod(0o600)
    expected = hashlib.sha256(data).hexdigest()
    if damage == "digest":
        expected = "0" * 64
    elif damage == "mode":
        path.chmod(0o644)
    elif damage == "hardlink":
        os.link(path, tmp_path / "alias")
    elif damage == "symlink":
        path.rename(tmp_path / "real")
        path.symlink_to(tmp_path / "real")
    elif damage == "fifo":
        path.unlink()
        os.mkfifo(path, 0o600)
    elif damage == "large":
        path.write_bytes(b"x" * 65537)
        expected = hashlib.sha256(path.read_bytes()).hexdigest()
    elif damage == "acl":
        monkeypatch.setattr(collector.os, "listxattr", lambda *_: ["system.posix_acl_access"])
    elif damage == "replace":
        original = os.read
        done = []

        def read(fd, n):
            value = original(fd, n)
            if not done:
                done.append(True)
                other = tmp_path / "replacement"
                other.write_bytes(data)
                other.chmod(0o600)
                os.replace(other, path)
            return value

        monkeypatch.setattr(collector.os, "read", read)
    parent = os.open(tmp_path, os.O_RDONLY | os.O_DIRECTORY)
    try:
        if damage:
            with pytest.raises(ValueError, match="qa_ovh"):
                collector.read_pinned_file(
                    parent, path.name, expected, os.getuid(), os.getgid(), 0o600
                )
        else:
            blob, evidence = collector.read_pinned_file(
                parent, path.name, expected, os.getuid(), os.getgid(), 0o600
            )
            assert blob == data and evidence == {
                "sha256": expected,
                "uid": os.getuid(),
                "gid": os.getgid(),
                "mode": 0o600,
                "links": 1,
            }
    finally:
        os.close(parent)


def test_failed_file_reads_close_their_fds(tmp_path, monkeypatch):
    import os
    from pathlib import Path

    from deploy.qa.observe_ovh import read_pinned_file

    if not hasattr(os, "listxattr"):
        monkeypatch.setattr(os, "listxattr", lambda *_: [], raising=False)
    p = tmp_path / "qa-config.json"
    p.write_bytes(b"private")
    p.chmod(0o600)
    parent = os.open(tmp_path, os.O_RDONLY | os.O_DIRECTORY)
    try:
        fdroot = Path("/proc/self/fd") if Path("/proc/self/fd").exists() else Path("/dev/fd")
        before = len(list(fdroot.iterdir()))
        for _ in range(20):
            with pytest.raises(ValueError):
                read_pinned_file(parent, p.name, "0" * 64, os.getuid(), os.getgid(), 0o600)
        assert len(list(fdroot.iterdir())) == before
    finally:
        os.close(parent)


@pytest.mark.parametrize("generation", [3, 4])
def test_v3_admits_pinned_profile_without_inventing_docker_health(generation):
    from deploy.qa.observe_ovh import validate_policy as collector_policy
    from tools.qa_delivery.ovh_observation import validate_observation, validate_policy

    p, q, r = (v3_fixture if generation == 3 else v4_fixture)()
    assert validate_policy(p) == p
    collector_policy(p)
    assert (
        validate_observation(
            r, q, p, p["image_id"], now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC)
        )
        == r
    )
    assert "health" not in r and r["docker_health"] is None


@pytest.mark.parametrize(
    "damage",
    [
        "extra",
        "version",
        "uid",
        "gid",
        "source",
        "image",
        "config",
        "profile",
        "rw",
        "extra_mount",
        "cpu",
        "memory",
        "swap",
        "pids",
    ],
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_policy_refuses_unadmitted_topology_or_authority(generation, damage):
    from deploy.qa.observe_ovh import validate_policy as collector_policy
    from tools.qa_delivery.ovh_observation import validate_policy

    p, _, _ = (v3_fixture if generation == 3 else v4_fixture)()
    if damage == "extra":
        p["unknown"] = "SYNTHETIC_SENTINEL_NEVER_EMIT"
    elif damage == "version":
        p["schema_version"] = "qa-ovh-observation-policy/2.0.0"
    elif damage in {"uid", "gid"}:
        p[damage] = 0
    elif damage == "source":
        p["source_sha"] = "a" * 40
    elif damage == "image":
        p["image_id"] = "sha256:" + "a" * 64
    elif damage == "config":
        p["configuration_sha256"] = "a" * 64
    elif damage == "profile":
        p["runtime_profile"]["profile_sha256"] = "a" * 64
    elif damage == "rw":
        p["mounts"][2]["rw"] = True
    elif damage == "extra_mount":
        p["mounts"].append({"type": "bind", "source": "/", "destination": "/host", "rw": False})
    else:
        p[
            {
                "cpu": "nano_cpus",
                "memory": "memory_bytes",
                "swap": "memory_swap_bytes",
                "pids": "pids_limit",
            }[damage]
        ] += 1
    for fn in [validate_policy, collector_policy]:
        with pytest.raises(ValueError):
            fn(p)


@pytest.mark.parametrize(
    "damage",
    [
        "unhealthy",
        "starting",
        "healthy",
        "missing_health",
        "invented_health",
        "old_request",
        "old_record",
        "nonce",
        "future",
        "old",
        "candidate",
        "owner",
        "profile",
        "digest",
        "parent",
        "mode",
        "links",
        "ambient",
        "swap",
    ],
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_observation_refuses_partial_or_misbound_evidence(generation, damage):
    from tools.qa_delivery.ovh_observation import validate_observation

    p, q, r = (v3_fixture if generation == 3 else v4_fixture)()
    if damage in {"unhealthy", "starting", "healthy"}:
        r["docker_health"] = {"Status": damage}
    elif damage == "missing_health":
        r.pop("docker_health")
    elif damage == "invented_health":
        r["health"] = "healthy"
    elif damage == "old_request":
        q["schema_version"] = "qa-ovh-observation-request/2.0.0"
    elif damage == "old_record":
        r["schema_version"] = "qa-ovh-observation/2.0.0"
    elif damage == "nonce":
        r["nonce"] = "0" * 64
    elif damage == "candidate":
        r["candidate_sha256"] = "0" * 64
    elif damage == "owner":
        r["environment_id"] = "qa-foreign"
    elif damage in {"old", "future"}:
        r["observed_at"] = "2026-11-15T11:00:00Z" if damage == "old" else "2026-11-15T13:00:00Z"
    elif damage == "profile":
        r["runtime_profile"]["profile_file"] = "/tmp/not-admitted"
    elif damage == "digest":
        r["files"]["configuration"]["sha256"] = "0" * 64
    elif damage == "parent":
        r["files"]["runtime_profile"]["parents"][3]["mode"] = 0o777
    elif damage == "mode":
        r["files"]["runtime_profile"]["mode"] = 0o660
    elif damage == "links":
        r["files"]["runtime_profile"]["links"] = 2
    elif damage == "ambient":
        r["ambient_sci_variables"] = 1
    elif damage == "swap":
        r["memory_swap_bytes"] += 1
    with pytest.raises(ValueError, match="qa_ovh"):
        validate_observation(
            r, q, p, p["image_id"], now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC)
        )


@pytest.mark.parametrize(
    "damage",
    [
        None,
        "http1",
        "http2",
        "http_bool1",
        "http_bool2",
        "version_bool",
        "elapsed",
        "generation",
        "version2",
        "tls",
        "peer",
        "redirect",
        "docker",
        "routing",
        "image",
    ],
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_requires_independent_https_and_stable_operational_readback(
    generation, damage, monkeypatch
):
    from datetime import timedelta

    from test_qa_delivery_releases import candidate

    import tools.qa_delivery.ovh_observation as client
    from tools.qa_delivery.ovh_observation import observe_ovh

    current = [datetime.now(UTC)]

    class Clock(datetime):
        @classmethod
        def now(cls, tz=None):
            return current[0]

    monkeypatch.setattr(client, "datetime", Clock)
    p, _, r = (v3_fixture if generation == 3 else v4_fixture)()
    c = candidate()
    c["target"] = {
        "provider": "OVH",
        "url": "https://qa.spignos.com",
        "environment_id": p["environment_id"],
        "source_sha": p["source_sha"],
        "configuration_sha256": p["configuration_sha256"],
        "feature_profiles": p["feature_profiles"],
        "ownership_anchor_sha256": "0" * 64,
        "deployment_reference": "ovh:auren-qa-rel03/" + p["image_id"],
    }
    version = {
        "source_sha": p["source_sha"],
        "environment_id": p["environment_id"],
        "ownership_anchor_sha256": "0" * 64,
        "server_schema": c["compatibility"]["server_schema"],
        "api_contracts": [c["compatibility"]["api"]],
        "inventory": c["compatibility"]["inventory"],
        "data_scope": "SYNTHETIC_ONLY",
        "feature_profiles": p["feature_profiles"],
        "packaging_digest": "1" * 64,
        "authority": {"generation": 1},
    }
    proof = {
        "provider": {
            "kind": "OVH",
            "image_reference": {},
            "ssh": {"host": p["peer_ip"]},
            "policy": p,
        },
        "version": version,
    }
    calls = []
    counts = {}
    context = ssl.create_default_context()
    if damage == "tls":
        context.check_hostname = False

    class Network:
        def get_extra_info(self, name):
            if name == "socket":

                class Socket:
                    def getpeername(self):
                        return ("1.1.1.1" if damage == "peer" else p["peer_ip"], 443)

                return Socket()
            if name == "ssl_object":

                class TLS:
                    def getpeercert(self):
                        return {"subject": "synthetic"}

                tls = TLS()
                tls.context = context
                return tls

    def http(request):
        path = request.url.path
        calls.append(path)
        counts[path] = counts.get(path, 0) + 1
        if damage == "redirect":
            return httpx.Response(302, headers={"location": "https://other.invalid"})
        body = (
            deepcopy(version)
            if path == "/__qa_version"
            else {"status": "ok", "transport_only": True}
        )
        if path == "/__qa_health" and damage == "http" + str(counts[path]):
            body["status"] = "bad"
        if path == "/__qa_health" and damage == "http_bool" + str(counts[path]):
            body["transport_only"] = 1
        if path == "/__qa_health" and counts[path] == 2 and damage == "elapsed":
            current[0] += timedelta(seconds=61)
        if path == "/__qa_version" and counts[path] == 2 and damage == "version_bool":
            body["authority"]["generation"] = True
        if path == "/__qa_version" and counts[path] == 2 and damage == "version2":
            body["source_sha"] = "0" * 40
        return httpx.Response(200, json=body, extensions={"network_stream": Network()})

    def ssh(_, request):
        assert request["schema_version"] == f"qa-ovh-observation-request/{generation}.0.0"
        calls.append("ssh")
        result = deepcopy(r)
        result.update(
            nonce=request["nonce"],
            candidate_sha256=request["candidate_sha256"],
            observed_at=current[0].isoformat(),
        )
        if damage == "generation" and calls.count("ssh") == 2:
            result["runtime_generation_sha256"] = "3" * 64
        if damage == "docker":
            result["docker_health"] = {"Status": "unhealthy"}
        if damage == "routing" and calls.count("ssh") == 2:
            result["routing"]["loaded_configuration_sha256"] = "0" * 64
        return result

    def image(*_):
        return {
            "source_sha": p["source_sha"],
            "image_id": p["image_id"] if damage != "image" else "sha256:" + "0" * 64,
        }

    with httpx.Client(transport=httpx.MockTransport(http)) as http_client:
        if damage:
            with pytest.raises(ValueError, match="qa_ovh_target"):
                observe_ovh(c, proof, http_client, ssh, image)
        else:
            assert observe_ovh(c, proof, http_client, ssh, image) == c["target"]
            assert calls == [
                "ssh",
                "/__qa_version",
                "/__qa_health",
                "/__qa_version",
                "/__qa_health",
                "ssh",
            ]


def test_fresh_observation_requires_runtime_routing_not_only_healthy_container():
    from tools.qa_delivery.ovh_observation import validate_observation

    policy, request, record = fixture()
    assert (
        validate_observation(
            record,
            request,
            policy,
            record["image_id"],
            now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC),
        )
        == record
    )


@pytest.mark.parametrize("old", ["request", "observation", "policy"])
def test_loopback_generation_cannot_authorize_direct_bridge_transport(old):
    from tools.qa_delivery.ovh_observation import validate_observation

    policy, request, record = fixture()
    if old == "request":
        request["schema_version"] = "qa-ovh-observation-request/1.0.0"
    elif old == "observation":
        record["schema_version"] = "qa-ovh-observation/1.0.0"
    else:
        policy.pop("container_ip")
        policy["ports"] = [{"host_ip": "127.0.0.1", "host_port": 8088, "container_port": 8080}]
    with pytest.raises(ValueError, match="qa_ovh"):
        validate_observation(
            record,
            request,
            policy,
            record["image_id"],
            now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC),
        )


@pytest.mark.parametrize(
    "damage",
    [
        "nonce",
        "time",
        "future",
        "image",
        "writer",
        "root",
        "mount",
        "port",
        "route",
        "unknown",
        "config",
    ],
)
def test_observation_rejects_replay_runtime_or_routing_mismatch(damage):
    from tools.qa_delivery.ovh_observation import validate_observation

    policy, request, record = fixture()
    if damage == "nonce":
        record["nonce"] = "0" * 64
    if damage == "time":
        record["observed_at"] = "2026-11-15T11:58:00Z"
    if damage == "future":
        record["observed_at"] = "2026-11-15T12:00:31Z"
    if damage == "image":
        record["image_id"] = "sha256:" + "0" * 64
    if damage == "writer":
        record["writer_count"] = 2
    if damage == "root":
        record["uid"] = 0
    if damage == "mount":
        record["mounts"].append({"source": "/var/run/docker.sock"})
    if damage == "port":
        record["ports"].append({"host_ip": "0.0.0.0", "host_port": 8088, "container_port": 8080})
    if damage == "route":
        record["routing"]["upstream"] = "http://127.0.0.1:9999"
    if damage == "unknown":
        record["Env"] = ["secret"]
    if damage == "config":
        record["configuration_sha256"] = "0" * 64
    with pytest.raises(ValueError, match="qa_ovh"):
        validate_observation(
            record,
            request,
            policy,
            "sha256:" + "e" * 64,
            now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC),
        )


def test_ssh_command_is_fixed_and_private_references_are_required(tmp_path):
    from tools.qa_delivery.ovh_observation import ssh_command

    tmp_path.chmod(0o700)
    for name in ("key", "known_hosts"):
        (tmp_path / name).write_text("synthetic-private-reference")
        (tmp_path / name).chmod(0o600)
    private = dict(
        host="8.8.8.8",
        user="qa-audit",
        port=22,
        known_hosts_sha256=hashlib.sha256((tmp_path / "known_hosts").read_bytes()).hexdigest(),
    )
    refs = dict(identity_file=str(tmp_path / "key"), known_hosts_file=str(tmp_path / "known_hosts"))
    command = ssh_command(private, refs)
    assert command[-1] == "auren-qa-observe-v1"
    assert "StrictHostKeyChecking=yes" in command and "IdentitiesOnly=yes" in command
    assert command[-2] == "qa-audit@8.8.8.8"
    with pytest.raises(ValueError, match="qa_ovh"):
        ssh_command({**private, "host": "host; cat /etc/passwd"}, refs)


@pytest.mark.parametrize(
    "damage",
    [None, "copied_responder", "wrong_peer", "unverified_tls", "swapped_container", "redirect"],
)
def test_public_json_never_substitutes_for_bound_container_route(damage, monkeypatch):
    from test_qa_delivery_releases import candidate

    from tools.qa_delivery.ovh_observation import observe_ovh

    policy, _, record = fixture()
    c = candidate()
    c["target"] = dict(
        provider="OVH",
        url="https://qa.spignos.com",
        environment_id="qa-rel03",
        source_sha="a" * 40,
        configuration_sha256=policy["configuration_sha256"],
        feature_profiles=policy["feature_profiles"],
        ownership_anchor_sha256="0" * 64,
        deployment_reference="ovh:auren-qa-rel03/" + record["image_id"],
    )
    version = dict(
        source_sha="a" * 40,
        environment_id="qa-rel03",
        ownership_anchor_sha256="0" * 64,
        server_schema=c["compatibility"]["server_schema"],
        api_contracts=[c["compatibility"]["api"]],
        inventory=c["compatibility"]["inventory"],
        data_scope="SYNTHETIC_ONLY",
        feature_profiles=policy["feature_profiles"],
        packaging_digest="1" * 64,
        authority={"generation": 3},
    )
    proof = dict(
        provider={
            "kind": "OVH",
            "image_reference": {},
            "ssh": {"host": policy["peer_ip"]},
            "policy": policy,
        },
        version=version,
    )
    calls = []

    def ssh(_, request):
        calls.append("ssh")
        result = deepcopy(record)
        result.update(
            nonce=request["nonce"],
            candidate_sha256=request["candidate_sha256"],
            observed_at=datetime.now(UTC).isoformat(),
        )
        if damage == "copied_responder":
            result["routing"]["upstream"] = "http://127.0.0.1:9999"
        if damage == "swapped_container" and len(calls) > 2:
            result["container_id"] = "0" * 64
            result["routing"]["container_id"] = "0" * 64
        return result

    context = ssl.create_default_context()
    if damage == "unverified_tls":
        context.check_hostname = False
        context.verify_mode = ssl.CERT_NONE

    class Network:
        def get_extra_info(self, name):
            if name == "socket":

                class Socket:
                    def getpeername(self):
                        return ("1.1.1.1" if damage == "wrong_peer" else policy["peer_ip"], 443)

                return Socket()
            if name == "ssl_object":

                class TLS:
                    def getpeercert(self):
                        return {"subject": "synthetic-peer"}

                tls = TLS()
                tls.context = context
                return tls

    def http(request):
        calls.append(request.url.path)
        if damage == "redirect":
            return httpx.Response(302, headers={"location": "https://other.invalid"})
        return httpx.Response(
            200,
            json=version
            if request.url.path == "/__qa_version"
            else {"status": "ok", "transport_only": True},
            extensions={"network_stream": Network()},
        )

    with httpx.Client(transport=httpx.MockTransport(http)) as client:
        if damage:
            with pytest.raises(ValueError, match="qa_ovh_target"):
                observe_ovh(
                    c,
                    proof,
                    client,
                    ssh,
                    lambda *_: {"source_sha": "a" * 40, "image_id": record["image_id"]},
                )
        else:
            assert (
                observe_ovh(
                    c,
                    proof,
                    client,
                    ssh,
                    lambda *_: {"source_sha": "a" * 40, "image_id": record["image_id"]},
                )
                == c["target"]
            )
            assert calls == ["ssh", "/__qa_version", "/__qa_health", "ssh"]


def test_collector_refuses_private_or_extra_mounts_and_changed_loaded_generation():
    from deploy.qa.observe_ovh import project_runtime, verify_loaded_routing

    policy, _, record = fixture()
    host = {
        "Privileged": False,
        "ReadonlyRootfs": True,
        "CapAdd": [],
        "CapDrop": ["ALL"],
        "SecurityOpt": ["no-new-privileges"],
        "Devices": [],
        "PidMode": "",
        "IpcMode": "private",
        "Tmpfs": {"/tmp": "rw,noexec,nosuid,size=67108864,mode=1777"},
        "NetworkMode": "auren-qa-rel03-internal",
        "PortBindings": {},
        "PublishAllPorts": False,
        "RestartPolicy": {"Name": "no"},
        "Memory": policy["memory_bytes"],
        "NanoCpus": policy["nano_cpus"],
        "PidsLimit": policy["pids_limit"],
    }
    container = {
        "Id": record["container_id"],
        "Image": record["image_id"],
        "Name": "/auren-qa-rel03",
        "State": {
            "Running": True,
            "Health": {"Status": "healthy"},
            "StartedAt": "2026-11-15T12:00:00Z",
        },
        "HostConfig": host,
        "Config": {
            "User": "10001",
            "Entrypoint": ["python", "-m", "tools.qa_delivery.bootstrap"],
            "Cmd": [
                "--config",
                "/etc/secrets/qa-config.json",
                "--activation",
                "/var/lib/qa/activation.json",
            ],
        },
        "NetworkSettings": {
            "Ports": {"8080/tcp": None},
            "Networks": {policy["network"]: {"IPAddress": "172.23.0.2"}},
        },
        "Mounts": [
            {"Type": x["type"], "Name": x["source"], "Destination": x["destination"], "RW": x["rw"]}
            for x in policy["mounts"]
        ],
    }
    activation = {
        "container_id": record["container_id"],
        "image_id": record["image_id"],
        "started_at": container["State"]["StartedAt"],
        "configuration_sha256": policy["configuration_sha256"],
    }
    assert (
        project_runtime(policy, activation, container, [record["container_id"][:12]])["image_id"]
        == record["image_id"]
    )
    unexpected = {**policy, "unexpected_private": "SYNTHETIC_SENTINEL_NEVER_EMIT"}
    with pytest.raises(ValueError, match="qa_ovh"):
        project_runtime(unexpected, activation, container, [record["container_id"][:12]])
    wrong_command = deepcopy(container)
    wrong_command["Config"]["Entrypoint"] = ["python", "-m", "tools.qa_delivery.server"]
    wrong_command["Config"]["Cmd"] = ["--facade-only"]
    with pytest.raises(ValueError, match="qa_ovh_collector"):
        project_runtime(policy, activation, wrong_command, [record["container_id"][:12]])
    container["Mounts"].append({"Type": "bind", "Destination": "/var/run/docker.sock", "RW": True})
    with pytest.raises(ValueError):
        project_runtime(policy, activation, container, [record["container_id"][:12]])
    loaded = {
        "configuration_sha256": policy["routing_sha256"],
        "master": {"pid": 10, "start_ticks": 10},
        "workers": [{"pid": 11, "start_ticks": 11}],
        "qa_vhost": "arbitrary responder",
    }
    with pytest.raises(ValueError):
        verify_loaded_routing(
            policy,
            loaded,
            b"copied-version-upstream",
            {"master": loaded["master"], "workers": loaded["workers"]},
        )


def test_acl_inspection_unavailable_refuses_instead_of_assuming_safe(tmp_path, monkeypatch):
    import os

    from deploy.qa.observe_ovh import read_pinned_file

    monkeypatch.delattr(os, "listxattr", raising=False)
    leaf = tmp_path / "config"
    leaf.write_bytes(b"synthetic")
    leaf.chmod(0o600)
    parent = os.open(tmp_path, os.O_RDONLY | os.O_DIRECTORY)
    try:
        with pytest.raises(ValueError, match="qa_ovh"):
            read_pinned_file(
                parent,
                leaf.name,
                hashlib.sha256(b"synthetic").hexdigest(),
                os.getuid(),
                os.getgid(),
                0o600,
            )
    finally:
        os.close(parent)


@pytest.mark.parametrize(
    "field", ["uid", "gid", "memory_bytes", "memory_swap_bytes", "nano_cpus", "pids_limit"]
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_rejects_numeric_coercion_in_host_record(generation, field):
    from tools.qa_delivery.ovh_observation import validate_observation

    p, q, r = (v3_fixture if generation == 3 else v4_fixture)()
    r[field] = float(r[field])
    with pytest.raises(ValueError):
        validate_observation(
            r, q, p, p["image_id"], now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC)
        )


@pytest.mark.parametrize("generation", [3, 4])
def test_reconciled_candidate_cannot_downgrade_to_v2_before_acquisition(generation):
    from test_qa_delivery_releases import candidate

    from tools.qa_delivery.ovh_observation import observe_ovh

    p, _, _ = fixture()
    v3, _, _ = (v3_fixture if generation == 3 else v4_fixture)()
    c = candidate()
    c["target"] = {
        "provider": "OVH",
        "url": "https://qa.spignos.com",
        "environment_id": p["environment_id"],
        "feature_profiles": p["feature_profiles"],
        "source_sha": v3["source_sha"],
        "configuration_sha256": v3["configuration_sha256"],
        "deployment_reference": "ovh:auren-qa-rel03/" + v3["image_id"],
    }
    p["configuration_sha256"] = v3["configuration_sha256"]
    proof = {
        "provider": {
            "kind": "OVH",
            "policy": p,
            "image_reference": {},
            "ssh": {"host": p["peer_ip"]},
        },
        "version": {},
    }

    def forbidden(*_):
        raise AssertionError("v3 downgrade reached acquisition")

    with pytest.raises(ValueError, match="qa_ovh_target"):
        observe_ovh(c, proof, None, forbidden, forbidden)


@pytest.mark.parametrize("field", ["source_sha", "configuration_sha256", "deployment_reference"])
@pytest.mark.parametrize("older", [2, 3])
def test_v4_any_pinned_identity_forbids_downgrade_before_acquisition(field, older):
    from test_qa_delivery_releases import candidate

    from tools.qa_delivery.ovh_observation import observe_ovh

    p, _, _ = (fixture if older == 2 else v3_fixture)()
    v4, _, _ = v4_fixture()
    c = candidate()
    c["target"] = {
        "provider": "OVH",
        "url": p["origin"],
        "environment_id": p["environment_id"],
        "feature_profiles": p["feature_profiles"],
        "source_sha": "1" * 40,
        "configuration_sha256": p["configuration_sha256"],
        "deployment_reference": "ovh:auren-qa-rel03/sha256:" + "1" * 64,
    }
    c["target"][field] = (
        "ovh:auren-qa-rel03/" + v4["image_id"] if field == "deployment_reference" else v4[field]
    )
    proof = {
        "provider": {
            "kind": "OVH",
            "policy": p,
            "image_reference": {},
            "ssh": {"host": p["peer_ip"]},
        },
        "version": {},
    }

    def forbidden(*_):
        raise AssertionError("closed v4 identity downgraded before acquisition")

    with pytest.raises(ValueError, match="qa_ovh_target"):
        observe_ovh(c, proof, None, forbidden, forbidden)


@pytest.mark.parametrize("generation", [3, 4])
@pytest.mark.parametrize("request_version,record_version", [(2, 3), (3, 4), (4, 3), (4, 2)])
def test_pinned_observation_requires_matching_versions(generation, request_version, record_version):
    from tools.qa_delivery.ovh_observation import validate_observation

    p, q, r = (v3_fixture if generation == 3 else v4_fixture)()
    q["schema_version"] = f"qa-ovh-observation-request/{request_version}.0.0"
    r["schema_version"] = f"qa-ovh-observation/{record_version}.0.0"
    with pytest.raises(ValueError):
        validate_observation(
            r, q, p, p["image_id"], now=datetime(2026, 11, 15, 12, 0, 20, tzinfo=UTC)
        )


def test_new_tuple_remains_refused_by_version_three_on_both_sides():
    from deploy.qa.observe_ovh import validate_policy as collector
    from tools.qa_delivery.ovh_observation import validate_policy as client

    p, _, _ = v4_fixture()
    p["schema_version"] = "qa-ovh-observation-policy/3.0.0"
    for fn in (collector, client):
        with pytest.raises(ValueError):
            fn(p)


@pytest.mark.parametrize("generation", [3, 4])
def test_mount_enumeration_is_canonical_but_policy_order_remains_closed(generation):
    from deploy.qa.observe_ovh import project_runtime
    from deploy.qa.observe_ovh import validate_policy as collector
    from tools.qa_delivery.ovh_observation import validate_policy as client

    p, _, r, c, a = v3_runtime_fixture(generation)
    c["Mounts"].reverse()
    result = project_runtime(p, a, c, [c["Id"][:12]], files=r["files"])
    assert result["mounts"] == p["mounts"]
    p["mounts"].reverse()
    for fn in (collector, client):
        with pytest.raises(ValueError):
            fn(p)
