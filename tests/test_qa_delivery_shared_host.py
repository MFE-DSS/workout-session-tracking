"""Shared-host isolation/routing witnesses; no remote firewall modifications."""

import hashlib
from copy import deepcopy

import pytest

from deploy.qa.observe_ovh import qa_vhost, verify_loaded_routing, verify_network
from tests.test_qa_delivery_ovh_observation import fixture


def network_fixture():
    policy, _, _ = fixture()
    container = {
        "Id": "f" * 64,
        "NetworkSettings": {
            "Networks": {policy["network"]: {"NetworkID": "a" * 64, "IPAddress": "172.23.0.2"}}
        },
    }
    network = {
        "Id": "a" * 64,
        "Name": policy["network"],
        "Driver": "bridge",
        "Scope": "local",
        "Internal": True,
        "EnableIPv6": False,
        "Labels": {"org.auren.qa": "rel03"},
        "Containers": {container["Id"]: {"IPv4Address": "172.23.0.2/16"}},
        "IPAM": {"Config": [{"Subnet": "172.23.0.0/16", "Gateway": "172.23.0.1"}]},
        "Options": {
            "com.docker.network.bridge.name": "br-auren-qa",
            "com.docker.network.bridge.enable_icc": "false",
        },
    }
    input_rules = b"-P INPUT ACCEPT\n-A INPUT -i br-auren-qa -j AUREN-QA-IN\n-A INPUT -j OTHER\n"
    qa_rules = b"-N AUREN-QA-IN\n-A AUREN-QA-IN -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT\n-A AUREN-QA-IN -j DROP\n"
    return policy, container, network, input_rules, qa_rules


def test_dedicated_internal_network_and_host_filter_are_both_required():
    policy, container, network, input_rules, qa_rules = network_fixture()
    verify_network(policy, container, network, input_rules, qa_rules)
    for damage in (
        "default",
        "external",
        "extra",
        "host_filter",
        "early_accept",
        "ipv6",
        "gateway",
    ):
        p, c, n, i, q = deepcopy((policy, container, network, input_rules, qa_rules))
        if damage == "default":
            n["Name"] = "bridge"
        if damage == "external":
            n["Internal"] = False
        if damage == "extra":
            c["NetworkSettings"]["Networks"]["other"] = {}
        if damage == "host_filter":
            q = b"-N AUREN-QA-IN\n-A AUREN-QA-IN -j ACCEPT\n"
        if damage == "early_accept":
            i = b"-A INPUT -j ACCEPT\n" + i
        if damage == "ipv6":
            n["EnableIPv6"] = True
        if damage == "gateway":
            n["Options"]["com.docker.network.bridge.name"] = "other"
        with pytest.raises(ValueError):
            verify_network(p, c, n, i, q)


@pytest.mark.parametrize(
    "damage", ["policy_ip", "endpoint_ip", "network_ip", "subnet", "extra_member"]
)
def test_upstream_pin_must_match_both_real_docker_projections(damage):
    policy, container, network, input_rules, qa_rules = network_fixture()
    if damage == "policy_ip":
        policy["container_ip"] = "172.23.0.3"
    elif damage == "endpoint_ip":
        container["NetworkSettings"]["Networks"][policy["network"]]["IPAddress"] = "172.23.0.3"
    elif damage == "network_ip":
        network["Containers"][container["Id"]]["IPv4Address"] = "172.23.0.3/16"
    elif damage == "subnet":
        network["IPAM"]["Config"][0]["Subnet"] = "172.24.0.0/16"
    else:
        network["Containers"]["e" * 64] = {"IPv4Address": "172.23.0.3/16"}
    with pytest.raises(ValueError, match="qa_ovh"):
        verify_network(policy, container, network, input_rules, qa_rules)


@pytest.mark.parametrize(
    "address",
    ["127.0.0.1", "8.8.8.8", "169.254.1.2", "::1", "172.23.0.2;return 200", "172.023.0.2"],
)
def test_vhost_rejects_nonprivate_or_noncanonical_upstream(address):
    policy, _, _ = fixture()
    policy["container_ip"] = address
    with pytest.raises(ValueError):
        qa_vhost(policy)


def test_shared_host_vhost_uses_public_address_and_no_request_logging():
    policy, _, _ = fixture()
    text = qa_vhost(policy)
    assert "proxy_pass http://172.23.0.2:8080;" in text
    assert "127.0.0.1:8088" not in text
    assert "listen 8.8.8.8:443 ssl;" in text
    assert "listen 443 ssl;" not in text
    assert "access_log off;" in text
    assert "location ^~ /.well-known/acme-challenge/" in text
    assert text.count("server_name qa.spignos.com;") == 2
    config = (
        "# configuration file /etc/nginx/sites-enabled/zz-auren-qa-rel03.conf:\n" + text
    ).encode()
    policy["routing_sha256"] = hashlib.sha256(config).hexdigest()
    identities = {
        "master": {"pid": 10, "start_ticks": 12},
        "workers": [{"pid": 11, "start_ticks": 13}],
        "container_id": "f" * 64,
    }
    loaded = {"configuration_sha256": policy["routing_sha256"], **identities, "qa_vhost": text}
    verify_loaded_routing(policy, loaded, config, identities)
    wildcard = config.replace(b"listen 8.8.8.8:443", b"listen 443")
    loaded["configuration_sha256"] = policy["routing_sha256"] = hashlib.sha256(wildcard).hexdigest()
    loaded["qa_vhost"] = wildcard.decode().split("\n", 1)[1]
    with pytest.raises(ValueError):
        verify_loaded_routing(policy, loaded, wildcard, identities)


def test_same_ip_replacement_requires_new_root_routing_receipt():
    policy, _, _ = fixture()
    text = qa_vhost(policy)
    config = (
        "# configuration file /etc/nginx/sites-enabled/zz-auren-qa-rel03.conf:\n" + text
    ).encode()
    policy["routing_sha256"] = hashlib.sha256(config).hexdigest()
    identities = {
        "master": {"pid": 10, "start_ticks": 12},
        "workers": [{"pid": 11, "start_ticks": 13}],
        "container_id": "e" * 64,
    }
    # Historical shape: no assertion about which container was actually qualified.
    old = {
        "configuration_sha256": policy["routing_sha256"],
        "master": identities["master"],
        "workers": identities["workers"],
        "qa_vhost": text,
    }
    with pytest.raises(ValueError, match="qa_ovh"):
        verify_loaded_routing(policy, old, config, identities)
    stale = {**old, "container_id": "f" * 64}
    with pytest.raises(ValueError, match="qa_ovh"):
        verify_loaded_routing(policy, stale, config, identities)
    verify_loaded_routing(policy, {**stale, "container_id": "e" * 64}, config, identities)


def test_isolation_checker_never_repairs_or_flushes_existing_foreign_rules(monkeypatch):
    import subprocess

    from deploy.qa import isolate_network as installer

    policy, container, network, _, _ = network_fixture()
    network["Labels"] = {"org.auren.qa": "rel03"}
    calls = []

    def command(args, **kwargs):
        import json

        calls.append(args)
        if args[1:] == ["network", "ls", "--format", "{{.Name}}"]:
            return subprocess.CompletedProcess(args, 0, stdout=(policy["network"] + "\n").encode())
        if args[1] == "network":
            return subprocess.CompletedProcess(args, 0, stdout=json.dumps([network]).encode())
        return subprocess.CompletedProcess(
            args, 0, stdout=b"-N AUREN-QA-IN\n-A AUREN-QA-IN -j ACCEPT\n"
        )

    monkeypatch.setattr(installer.os, "geteuid", lambda: 0)
    monkeypatch.setattr(installer, "command", command)
    with pytest.raises(ValueError, match="conflict"):
        installer.execute(apply=True)
    assert all("-S" in c or c[1] == "network" for c in calls)
    assert not any("-F" in c or "-A" in c or "-I" in c for c in calls)


@pytest.mark.parametrize("late_site", [False, True])
def test_qa_loaded_file_preserves_existing_default_server_order(late_site):
    policy, _, _ = fixture()
    text = qa_vhost(policy)
    path = (
        "/etc/nginx/sites-enabled/zz-auren-qa-rel03.conf"
        if late_site
        else "/etc/nginx/conf.d/auren-qa-rel03.conf"
    )
    config = (f"# configuration file {path}:\n" + text).encode()
    policy["routing_sha256"] = hashlib.sha256(config).hexdigest()
    identities = {
        "master": {"pid": 10, "start_ticks": 12},
        "workers": [{"pid": 11, "start_ticks": 13}],
        "container_id": "f" * 64,
    }
    loaded = {"configuration_sha256": policy["routing_sha256"], **identities, "qa_vhost": text}
    if late_site:
        verify_loaded_routing(policy, loaded, config, identities)
    else:
        with pytest.raises(ValueError):
            verify_loaded_routing(policy, loaded, config, identities)


@pytest.mark.parametrize(
    "damage",
    [
        None,
        "stale_activation",
        "stale_route",
        "generation",
        "writer",
        "network",
        "health",
        "request_version",
        "policy_changed",
        "legacy_first",
    ],
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_collect_acquires_fixed_evidence_and_rejects_stale_authorities(
    generation, monkeypatch, damage
):
    """Real collector control flow; external host/ACL acquisition is simulated."""
    import json
    from pathlib import Path

    from deploy.qa import observe_ovh as collector
    from tests.test_qa_delivery_ovh_observation import v3_runtime_fixture

    p, q, r, c, activation = v3_runtime_fixture(generation)
    _, nc, n, ir, qr = network_fixture()
    c["NetworkSettings"] = nc["NetworkSettings"] | {"Ports": {"8080/tcp": None}}
    config = (
        "# configuration file /etc/nginx/sites-enabled/zz-auren-qa-rel03.conf:\n" + qa_vhost(p)
    ).encode()
    p["routing_sha256"] = hashlib.sha256(config).hexdigest()
    identities = {
        "master": {"pid": 10, "start_ticks": 12},
        "workers": [{"pid": 11, "start_ticks": 13}],
        "container_id": c["Id"],
    }
    loaded = {**identities, "configuration_sha256": p["routing_sha256"], "qa_vhost": qa_vhost(p)}
    if damage == "stale_activation":
        activation["container_id"] = "a" * 64
    elif damage == "stale_route":
        loaded["container_id"] = "a" * 64
    elif damage == "generation":
        loaded["workers"] = [{"pid": 11, "start_ticks": 1}]
    elif damage == "network":
        n["Internal"] = False
    elif damage == "health":
        c["State"]["Health"] = {"Status": "unhealthy"}
    elif damage == "request_version":
        q["schema_version"] = "qa-ovh-observation-request/2.0.0"
    calls = []

    def fixed(args, maximum=65536):
        calls.append(args)
        if args[1] == "inspect":
            projection = args[3]
            assert '"Health":{{if index .State "Health"}}' in projection
            assert '"MemorySwap"' in projection and "{{json .Config.Env}}" not in projection
            assert 'printf "%.21s"' in projection and "MUSCLE_OBSERVED_LOAD_" in projection
            return json.dumps(c).encode()
        if args[1:3] == ["network", "inspect"]:
            return json.dumps([n]).encode()
        if args[1] == "ps":
            return (c["Id"][:12] + "\n" + ("other\n" if damage == "writer" else "")).encode()
        if args[1:] == ["-S", "INPUT"]:
            return ir
        if args[1:] == ["-S", "AUREN-QA-IN"]:
            return qr
        assert args == ["/usr/sbin/nginx", "-T"] and maximum == 1024 * 1024
        return config

    def admin(path):
        if damage == "legacy_first":
            raise AssertionError("legacy reader used for v3")
        return {collector.POLICY: p, collector.ACTIVATION: activation, collector.ROUTING: loaded}[
            path
        ]

    def strict(path):
        value = deepcopy(
            {collector.POLICY: p, collector.ACTIVATION: activation, collector.ROUTING: loaded}[path]
        )
        if damage == "policy_changed" and path == collector.POLICY:
            value["routing_sha256"] = "a" * 64
        return value

    def read(path, *_, **__):
        if path == Path("/run/nginx.pid"):
            return "10"
        assert path == Path("/proc/10/task/10/children")
        return "11"

    monkeypatch.setattr(collector.os, "geteuid", lambda: 0)
    monkeypatch.setattr(collector, "admin_json", admin)
    monkeypatch.setattr(collector, "strict_admin_json", strict)
    monkeypatch.setattr(collector, "fixed_read", fixed)

    def directories(path, stack, terminal=None):
        # Host root ownership is external; exercise attest_files itself.
        expected = {
            Path("/var/lib/docker/volumes") / p["mounts"][1]["source"] / "_data": "configuration",
            Path("/var/lib/docker/volumes") / p["mounts"][2]["source"] / "_data": "runtime_profile",
        }
        key = expected[path]
        parents = deepcopy(r["files"][key]["parents"])
        assert terminal == parents[-1]
        return key, parents, []

    def pinned_read(parent, name, digest, uid, gid, mode, **kwargs):
        expected = r["files"][parent]
        assert (digest, uid, gid, mode) == (
            expected["sha256"],
            expected["uid"],
            expected["gid"],
            expected["mode"],
        )
        assert name == ("qa-config.json" if parent == "configuration" else "runtime-profile.json")
        body = {
            "source_sha": p["source_sha"],
            "environment_id": p["environment_id"],
            "muscle_observed_load_runtime": p["runtime_profile"],
        }
        return json.dumps(body).encode(), {k: v for k, v in expected.items() if k != "parents"}

    monkeypatch.setattr(collector, "_trusted_directories", directories)
    monkeypatch.setattr(collector, "read_pinned_file", pinned_read)
    monkeypatch.setattr(
        collector,
        "process_identity",
        lambda pid: identities["master"] if pid == 10 else identities["workers"][0],
    )
    monkeypatch.setattr(Path, "read_text", read)
    if damage and damage != "legacy_first":
        with pytest.raises(ValueError, match="qa_ovh"):
            collector.collect(q)
    else:
        result = collector.collect(q)
        assert result["schema_version"] == f"qa-ovh-observation/{generation}.0.0"
        assert result["docker_health"] is None and "health" not in result
        assert result["files"] == r["files"] and result["nonce"] == q["nonce"]
        from tools.qa_delivery.ovh_observation import validate_observation

        assert validate_observation(result, q, p, p["image_id"]) == result
        assert len(calls) == 6 and len(json.dumps(result).encode()) <= 65536
        if damage is None:
            identities["workers"][0]["start_ticks"] += 1
            loaded["workers"] = deepcopy(identities["workers"])
            second = collector.collect(q)
            assert result.get("runtime_generation_sha256") != second.get(
                "runtime_generation_sha256"
            )


@pytest.mark.parametrize("damage", [None, "replace", "mode", "acl"])
def test_directory_namespace_revalidation_holds_real_fds(tmp_path, monkeypatch, damage):
    import os

    from deploy.qa import observe_ovh as collector

    directory = tmp_path / "volume"
    directory.mkdir(mode=0o700)
    if not hasattr(os, "listxattr"):
        monkeypatch.setattr(os, "listxattr", lambda *_: [], raising=False)
    parent = os.open(tmp_path, os.O_RDONLY | os.O_DIRECTORY)
    child = os.open(directory, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    identity = collector._identity(os.fstat(child), directory=True)
    try:
        if damage == "replace":
            directory.rename(tmp_path / "old")
            directory.mkdir(mode=0o700)
        elif damage == "mode":
            directory.chmod(0o777)
        elif damage == "acl":
            monkeypatch.setattr(os, "listxattr", lambda *_: ["system.posix_acl_access"])
        if damage:
            with pytest.raises(ValueError, match="qa_ovh"):
                collector._recheck_bindings([(parent, directory.name, child, identity)])
        else:
            collector._recheck_bindings([(parent, directory.name, child, identity)])
    finally:
        os.close(child)
        os.close(parent)


def test_trusted_directory_walk_rejects_writable_or_unowned_ancestry(tmp_path, monkeypatch):
    import os
    from contextlib import ExitStack

    from deploy.qa import observe_ovh as collector

    if not hasattr(os, "listxattr"):
        monkeypatch.setattr(os, "listxattr", lambda *_: [], raising=False)
    with ExitStack() as stack:
        with pytest.raises((ValueError, OSError), match="qa_ovh|symbolic"):
            collector._trusted_directories(tmp_path, stack)


@pytest.mark.parametrize(
    "damage", [None, "descriptor", "source", "file_digest", "parent", "traversal", "between_leaves"]
)
@pytest.mark.parametrize("generation", [3, 4])
def test_v3_file_attestation_reads_bounded_bytes_and_discloses_metadata_only(
    generation, tmp_path, monkeypatch, damage
):
    """Real leaf FDs and bytes; trusted fixed root ownership is a test seam."""
    import json
    import os

    from deploy.qa import observe_ovh as collector
    from tests.test_qa_delivery_ovh_observation import v3_fixture, v4_fixture

    p, _, r = (v3_fixture if generation == 3 else v4_fixture)()
    config = {
        "source_sha": p["source_sha"],
        "environment_id": p["environment_id"],
        "muscle_observed_load_runtime": deepcopy(p["runtime_profile"]),
        "private": "SYNTHETIC_NEVER_EMIT",
    }
    profile = b'{"synthetic":"profile bytes"}'
    profile_digest = hashlib.sha256(profile).hexdigest()
    p["runtime_profile"]["profile_sha256"] = profile_digest
    config["muscle_observed_load_runtime"]["profile_sha256"] = profile_digest
    if damage == "descriptor":
        config["muscle_observed_load_runtime"]["profile_file"] = "/untrusted"
    if damage == "source":
        config["source_sha"] = "a" * 40
    config_bytes = json.dumps(config).encode()
    p["configuration_sha256"] = hashlib.sha256(config_bytes).hexdigest()
    if damage == "file_digest":
        p["configuration_sha256"] = "a" * 64
    monkeypatch.setattr(collector, f"V{generation}_PROFILE", p["runtime_profile"])
    roots = []
    for i, (leaf, data) in enumerate(
        [("qa-config.json", config_bytes), ("runtime-profile.json", profile)]
    ):
        root = tmp_path / str(i)
        root.mkdir()
        (root / leaf).write_bytes(data)
        (root / leaf).chmod(0o600 if i == 0 else 0o440)
        roots.append(root)
    if not hasattr(os, "listxattr"):
        monkeypatch.setattr(os, "listxattr", lambda *_: [], raising=False)
    real_read = collector.read_pinned_file

    def leaf_read(parent, name, digest, uid, gid, mode, **kwargs):
        if damage == "between_leaves" and name == "runtime-profile.json":
            replacement = roots[0] / "new"
            replacement.write_bytes(config_bytes)
            replacement.chmod(0o600)
            os.replace(replacement, roots[0] / "qa-config.json")
        # Actual FD permissions/digest/links/bounded read; fixture UID is local.
        data, evidence = real_read(parent, name, digest, os.getuid(), os.getgid(), mode, **kwargs)
        return data, {**evidence, "uid": uid, "gid": gid}

    def directories(path, stack, terminal=None):
        index = 0 if "config" in path.parts[-2] else 1
        assert str(path) == "/var/lib/docker/volumes/" + p["mounts"][index + 1]["source"] + "/_data"
        fd = os.open(roots[index], os.O_RDONLY | os.O_DIRECTORY)
        stack.callback(os.close, fd)
        parents = deepcopy(
            r["files"]["configuration" if index == 0 else "runtime_profile"]["parents"]
        )
        if damage == "parent":
            parents[1]["mode"] = 0o777
        return fd, parents, []

    monkeypatch.setattr(collector, "_trusted_directories", directories)
    monkeypatch.setattr(collector, "read_pinned_file", leaf_read)
    if damage == "traversal":
        # No caller can supply a path/extra root via the request or policy.
        p["runtime_profile"]["profile_file"] = "/etc/auren-sci/../../private"
        with pytest.raises(ValueError):
            collector.validate_policy(p)
    elif damage:
        with pytest.raises(ValueError, match="qa_ovh"):
            collector.attest_files(p)
    else:
        result = collector.attest_files(p)
        assert result["configuration"]["sha256"] == p["configuration_sha256"]
        assert result["runtime_profile"]["sha256"] == profile_digest
        assert "SYNTHETIC_NEVER_EMIT" not in json.dumps(result)
