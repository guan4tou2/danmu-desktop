import json
import re
import shlex
import tomllib
from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parents[2]


def test_docker_smoke_waits_for_ws_before_fire():
    workflow = REPO_ROOT / ".github" / "workflows" / "docker-build.yml"
    body = workflow.read_text(encoding="utf-8")

    ws_wait = body.find("WebSocket route is up")
    fire_smoke = body.find("=== Smoke test: /fire + WS delivery ===")

    assert "-p 4001:4001" not in body
    assert "ws://127.0.0.1:4001" not in body
    assert "ws://127.0.0.1:8080/ws" in body
    assert ws_wait != -1, "Docker smoke test must wait for the /ws route before /fire"
    assert fire_smoke != -1, "Docker smoke test /fire section was not found"
    assert ws_wait < fire_smoke, "WS readiness wait must run before the /fire smoke test"


def test_deployment_docs_do_not_reintroduce_dedicated_ws_port():
    docs = [
        ".env.example",
        "README.md",
        "README-CH.md",
        "DEPLOYMENT.md",
        "server/README.md",
    ]
    for rel in docs:
        body = (REPO_ROOT / rel).read_text(encoding="utf-8")
        assert "4001" not in body, f"{rel} should describe /ws on the web port"
        assert "WS_PORT" not in body, f"{rel} should not document a dedicated WS port"


def test_deployment_docs_do_not_document_legacy_4000_transport():
    docs = [
        ".env.example",
        "README.md",
        "README-CH.md",
        "DEPLOYMENT.md",
        "server/README.md",
    ]
    for rel in docs:
        body = (REPO_ROOT / rel).read_text(encoding="utf-8")
        assert "4000" not in body, f"{rel} should not document legacy port 4000"
        assert "8080" not in body, f"{rel} should not document the private app port"
        assert "HTTP_PORT" not in body, f"{rel} should not document a second HTTP port"


def test_transport_config_uses_private_app_port_not_legacy_4000():
    active_files = [
        "docker-compose.yml",
        "server/Dockerfile",
        "nginx/nginx.conf",
        "nginx/nginx-https.conf",
        ".github/workflows/docker-build.yml",
    ]
    for rel in active_files:
        body = (REPO_ROOT / rel).read_text(encoding="utf-8")
        assert "4000" not in body, f"{rel} should not use legacy port 4000"
        assert "8080" in body, f"{rel} should use the private app upstream port"


def test_formal_compose_profiles_publish_one_https_port_with_custom_self_signed():
    body = (REPO_ROOT / "docker-compose.yml").read_text(encoding="utf-8")

    assert '"${HTTPS_PORT:-443}:443"' in body
    assert "${HTTP_PORT" not in body
    assert "httpchallenge" not in body
    assert "tlschallenge=true" in body


def test_setup_allows_custom_single_https_port_without_4000_fallback():
    body = (REPO_ROOT / "setup.sh").read_text(encoding="utf-8")

    assert 'read -rp "HTTPS/WSS port [${https_port}]: "' in body
    assert '_set_env HTTPS_PORT "$https_port"' in body
    assert "Pick a free custom HTTPS/WSS port, then rerun setup." in body
    assert "_accept_occupied_port" not in body
    assert "defaulting to 4080/4000" not in body
    assert "Port 443 is required" not in body


def test_setup_mode_menu_matches_user_facing_deployment_scenarios():
    body = (REPO_ROOT / "setup.sh").read_text(encoding="utf-8")

    assert "1) IP/localhost + HTTP (dev/testing only, no Desktop release)" in body
    assert "2) IP + HTTPS self-signed (LAN / VPS, no domain required)" in body
    assert "3) Domain + HTTPS self-signed (domain/private DNS, no Let's Encrypt)" in body
    assert "4) Domain + HTTPS Let's Encrypt (public domain, requires port 443)" in body
    assert 'read -rp "Mode [1/2/3/4]: " mode' in body
    assert '2) _PROFILE="https"; _DEPLOYMENT_TARGET="ip-https" ;;' in body
    assert '3) _PROFILE="https"; _DEPLOYMENT_TARGET="domain-https-self-signed" ;;' in body
    assert '4) _PROFILE="traefik"; _DEPLOYMENT_TARGET="domain-https-letsencrypt" ;;' in body
    assert "Server IP for HTTPS cert SAN" in body
    assert "Domain/hostname for HTTPS cert SAN" in body
    assert "Server IP is required for IP + HTTPS mode" in body
    assert "Domain is required for Domain + HTTPS self-signed mode" in body
    assert 'local _url_host="${server_ip:-${server_domain:-${domain:-localhost}}}"' in body


def test_deployment_docs_present_scenario_based_setup_choices():
    docs = {
        "README.md": [
            "IP + HTTPS self-signed",
            "Domain + HTTPS self-signed",
            "Domain + HTTPS Let's Encrypt",
        ],
        "README-CH.md": [
            "IP + HTTPS 自簽",
            "Domain + HTTPS 自簽",
            "Domain + HTTPS Let's Encrypt",
        ],
        "DEPLOYMENT.md": [
            "IP + HTTPS self-signed",
            "Domain + HTTPS self-signed",
            "Domain + HTTPS Let's Encrypt",
        ],
    }
    for rel, expected in docs.items():
        body = (REPO_ROOT / rel).read_text(encoding="utf-8")
        for text in expected:
            assert text in body, f"{rel} should document setup scenario: {text}"


def test_release_docs_do_not_advertise_installers_or_windows_updater_metadata():
    readme = (REPO_ROOT / "README.md").read_text(encoding="utf-8")
    readme_ch = (REPO_ROOT / "README-CH.md").read_text(encoding="utf-8")
    features = (REPO_ROOT / "docs" / "FEATURES.md").read_text(encoding="utf-8")
    changelog = (REPO_ROOT / "CHANGELOG.md").read_text(encoding="utf-8")

    assert "Available as both installer and portable version" not in readme
    assert "Auto-update from GitHub Releases" not in readme
    assert "creating GitHub Releases with auto-update metadata" not in readme
    assert "portable desktop package" in readme
    assert "Windows updater metadata is not published" in readme

    assert "可攜式桌面套件" in readme_ch
    assert "不發布更新 metadata" in readme_ch

    assert "Windows NSIS + portable" not in features
    assert "macOS .dmg" not in features
    assert "first-run gate prompts host/port" not in features
    assert "Windows portable x64" in features
    assert "`.exe`" in features
    assert "macOS arm64 `.zip`" in features
    assert "Windows updater metadata is" in features
    assert "intentionally unpublished" in features

    assert "## [Unreleased]\n\n(no items pending)" not in changelog
    assert "portable-only desktop packaging policy" in changelog
    assert "Windows updater metadata remains unpublished" in changelog


def test_obsolete_desktop_compose_override_is_removed():
    assert not (REPO_ROOT / "docker-compose.desktop.yml").exists()


def test_legacy_raw_ws_entrypoints_are_removed():
    assert not (REPO_ROOT / "server" / "ws_app.py").exists()
    assert not (REPO_ROOT / "server" / "ws" / "server.py").exists()

    pyproject = (REPO_ROOT / "server" / "pyproject.toml").read_text(encoding="utf-8")
    assert "serve-ws" not in pyproject


def test_raw_ws_bind_host_setting_is_removed_from_active_config():
    active_files = [
        "server/config.py",
        "docker-compose.yml",
        ".env.example",
    ]
    for rel in active_files:
        body = (REPO_ROOT / rel).read_text(encoding="utf-8")
        assert "WS_HOST" not in body, f"{rel} should not expose a raw WS bind host"


def test_formal_paths_use_https_wss_443_wording():
    docs = [
        "README.md",
        "README-CH.md",
        "DEPLOYMENT.md",
        "server/README.md",
    ]
    for rel in docs:
        body = (REPO_ROOT / rel).read_text(encoding="utf-8")
        assert "/ws" in body, f"{rel} should describe the unified /ws path"
        assert "443" in body, f"{rel} should document 443 as the formal HTTPS/WSS port"
        assert "wss://" in body, f"{rel} should document the WSS desktop/viewer path"


def test_runtime_dependencies_require_idna_security_floor():
    pyproject = REPO_ROOT / "server" / "pyproject.toml"
    data = tomllib.loads(pyproject.read_text(encoding="utf-8"))
    deps = [dep.replace(" ", "").lower() for dep in data["project"]["dependencies"]]

    assert "idna>=3.15" in deps


def test_desktop_release_targets_are_portable_only():
    package = REPO_ROOT / "danmu-desktop" / "package.json"
    data = json.loads(package.read_text(encoding="utf-8"))
    build = data["build"]

    assert build["win"]["target"] == ["portable"]
    assert build["mac"]["target"] == ["zip"]


def test_release_workflow_does_not_upload_installer_artifacts():
    workflow = REPO_ROOT / ".github" / "workflows" / "build.yml"
    body = workflow.read_text(encoding="utf-8")

    assert "Danmu Desktop*-mac-arm64.dmg" not in body
    assert "Danmu-Desktop*-mac-arm64.zip" in body
    assert "Danmu-Desktop*-win-x64.exe" in body
    assert "artifacts/Electron-App-windows-latest/latest.yml" not in body


def test_desktop_artifact_names_match_updater_metadata_urls():
    package = REPO_ROOT / "danmu-desktop" / "package.json"
    workflow = REPO_ROOT / ".github" / "workflows" / "build.yml"
    data = json.loads(package.read_text(encoding="utf-8"))
    body = workflow.read_text(encoding="utf-8")

    assert data["build"]["artifactName"] == "Danmu-Desktop-${version}-${os}-${arch}.${ext}"
    assert "Danmu-Desktop*-mac-arm64.zip" in body
    assert "Danmu-Desktop*-win-x64.exe" in body


def workflow_jobs(name):
    path = REPO_ROOT / ".github" / "workflows" / f"{name}.yml"
    return yaml.safe_load(path.read_text(encoding="utf-8"))["jobs"]


# 公開揭露的簽章例外只限這些版本；每個版本都要有自己的發行說明標明風險。
DISCLOSED_UNSIGNED_VERSIONS = ("5.15.1", "5.15.2", "5.16.0", "5.17.0")


def test_only_disclosed_versions_use_the_signing_exception():
    jobs = workflow_jobs("build")
    steps = jobs["build"]["steps"]
    listed = "contains(fromJSON('[" + ", ".join(f'"{v}"' for v in DISCLOSED_UNSIGNED_VERSIONS)
    listed += "]'), inputs.version)"
    for platform, marker in (("Windows", "NotSigned"), ("macOS", "--mac --arm64")):
        condition = f"runner.os == '{platform}' && "
        (special,) = [s for s in steps if s.get("if") == condition + listed]
        (signed,) = [s for s in steps if s.get("if") == condition + "!" + listed]
        assert marker in special["run"]
        assert "env" not in special
        assert "electron-builder.release.cjs" in signed["run"]
        assert "CSC_LINK" in signed["env"]
    verify = next(s["run"] for s in steps if "codesign --verify" in s.get("run", ""))
    disclosed = " || ".join(f'"$APP_VERSION" == {v}' for v in DISCLOSED_UNSIGNED_VERSIONS)
    assert f"if [[ {disclosed} ]]" in verify
    assert "Signature=adhoc" in verify
    assert "xcrun stapler validate" in verify
    assert "spctl --assess" in verify
    for version in DISCLOSED_UNSIGNED_VERSIONS:
        notes = (REPO_ROOT / f".github/release-notes-{version}.md").read_text(encoding="utf-8")
        assert all(label in notes for label in ("未簽章", "ad-hoc", "未經 Apple 公證")), version


def test_desktop_release_attests_and_verifies_all_files_before_upload():
    jobs = workflow_jobs("build")
    for job in (workflow_jobs("test")["desktop-release"], jobs["release"]):
        assert job["permissions"]["id-token"] == "write"
        assert job["permissions"]["attestations"] == "write"
    steps = jobs["release"]["steps"]
    attest = next(s for s in steps if s.get("uses", "").startswith("actions/attest@"))
    assert attest["with"]["subject-path"] == "artifacts/*"
    before = "\n".join(s.get("run", "") for s in steps[: steps.index(attest)])
    assert "scripts/release_integrity.py" in before
    after = "\n".join(s.get("run", "") for s in steps[steps.index(attest) + 1 :])
    check, publish = after.split("gh release create")
    assert "for file in artifacts/*" in check
    assert 'gh attestation verify "$file" --repo "$GITHUB_REPOSITORY"' in check
    assert '--source-digest "$GITHUB_SHA" --source-ref refs/heads/main' in check
    assert " | ".join(DISCLOSED_UNSIGNED_VERSIONS) + ")" in check
    assert 'notes=".github/release-notes-$APP_VERSION.md"' in check
    assert publish.index("scripts/release_integrity.py") < publish.index("gh release edit")


def test_browser_tests_run_in_their_own_job_and_still_gate_releases():
    """瀏覽器模組分組平行跑（2026-12-25）。三件事不能漏：主測試工作不重跑它們、
    矩陣恰好涵蓋 test_browser_isolated.py 的每個模組一次、發行工作仍要等 browser-test。"""
    from tests.test_browser_isolated import _BROWSER_MODULES

    jobs = workflow_jobs("test")
    shard_run = "\n".join(step.get("run", "") for step in jobs["pytest-shard"]["steps"])
    assert "grep -v '^tests/test_browser_'" in shard_run
    module_job = jobs["browser-module"]
    groups = module_job["strategy"]["matrix"]["module"]
    listed = [module for group in groups for module in group.split()]
    assert sorted(listed) == sorted(_BROWSER_MODULES)
    assert len(listed) == len(set(listed))
    assert module_job["strategy"]["fail-fast"] is False
    module_run = "\n".join(step.get("run", "") for step in module_job["steps"])
    assert "playwright install" in module_run
    assert "for module in ${{ matrix.module }}" in module_run
    assert 'pytest -v "$module"' in module_run
    gate = jobs["browser-test"]
    assert gate["if"] == "always()"
    assert set(gate["needs"]) == {"plan", "browser-module"}
    assert 'PLAN" == success' in gate["steps"][0]["run"]
    for release in ("desktop-release", "server-release"):
        assert "browser-test" in jobs[release]["needs"], release


REQUIRED_CHECKS = ("test", "browser-test", "js-test", "e2e", "pre-commit", "pip-audit")


def test_required_checks_always_report():
    """沒有 paths 篩選：被篩掉的 workflow 不回報必過檢查，純文件 PR 就合不了。
    改由 plan 工作決定要不要跑；必過檢查的工作名稱不能改。"""
    on = yaml.safe_load((REPO_ROOT / ".github/workflows/test.yml").read_text(encoding="utf-8"))[
        True
    ]
    for event in ("push", "pull_request"):
        assert "paths" not in on[event], event
    jobs = workflow_jobs("test")
    for name in REQUIRED_CHECKS:
        assert name in jobs, name
    for name in ("pytest-shard", "browser-module", "js-test", "e2e"):
        assert jobs[name]["if"] == "needs.plan.outputs.run_tests == 'true'", name
    plan = (REPO_ROOT / "scripts/ci-plan.sh").read_text(encoding="utf-8")
    assert "REQUIRED_CHECKS=(test browser-test js-test e2e pre-commit)" in plan
    assert 'run_tests=true\nreason="default"' in plan.replace("\r", "")


def test_releases_tolerate_skipped_tests_but_not_failed_ones():
    jobs = workflow_jobs("test")
    for release, output in (("desktop-release", "desktop"), ("server-release", "image")):
        condition = jobs[release]["if"]
        assert "!cancelled()" in condition
        assert "!contains(needs.*.result, 'failure')" in condition
        assert "!contains(needs.*.result, 'cancelled')" in condition
        assert f"needs.publish-plan.outputs.{output} == 'true'" in condition
        for need in ("plan", "test", "browser-test", "js-test", "e2e", "pre-commit", "pip-audit"):
            assert need in jobs[release]["needs"], (release, need)


def test_system_e2e_runs_in_ci_against_a_real_server():
    steps = workflow_jobs("test")["e2e"]["steps"]
    (system,) = [s for s in steps if "system-*.spec.js" in s.get("run", "")]
    assert system["env"]["DANMU_E2E_SERVER"] == "http://127.0.0.1:4000"
    assert "ADMIN_PASSWORD=test PORT=4000" in system["run"]
    assert "xvfb-run" in system["run"]


def test_deploy_needs_approval_and_never_fires_on_production():
    deploy = workflow_jobs("test")["deploy"]
    assert deploy["environment"]["name"] == "production"
    assert "server-release" in deploy["needs"]
    assert deploy["concurrency"]["cancel-in-progress"] is False
    run = "\n".join(step.get("run", "") for step in deploy["steps"])
    assert "StrictHostKeyChecking=yes" in run
    assert "scripts/smoke-prod.sh" in run
    smoke = (REPO_ROOT / "scripts/smoke-prod.sh").read_text(encoding="utf-8")
    code = "\n".join(line for line in smoke.splitlines() if not line.lstrip().startswith("#"))
    assert "/fire" not in code
    assert "-X" not in code and "--data" not in code


def test_test_only_changes_do_not_rebuild_the_image_or_ask_for_a_deploy():
    plan = "\n".join(step.get("run", "") for step in workflow_jobs("test")["publish-plan"]["steps"])
    assert "':(exclude)server/tests'" in plan
    pr_paths = yaml.safe_load(
        (REPO_ROOT / ".github/workflows/docker-build.yml").read_text(encoding="utf-8")
    )
    on = pr_paths.get("on", pr_paths.get(True))
    assert "!server/tests/**" in on["pull_request"]["paths"]
    # The exclusion is only safe while the image never copies the tests.
    dockerfile = (REPO_ROOT / "server/Dockerfile").read_text(encoding="utf-8")
    assert not _copies_server_tests(dockerfile)
    for mutant in (
        "COPY server/ ./",
        "COPY server ./",
        "COPY --chown=appuser:appuser server/ ./",
        'COPY ["server/", "./"]',
        "COPY --link . /app",
        "COPY server/tests/ tests/",
        "COPY server/app.py \\\n    server/ ./",
    ):
        assert _copies_server_tests(mutant), mutant


def _copies_server_tests(dockerfile):
    """True when a COPY from the build context would bring server/tests along."""
    joined = re.sub(r"\\\n", " ", dockerfile)
    for line in joined.splitlines():
        parts = line.strip().split(None, 1)
        if len(parts) < 2 or parts[0].upper() not in ("COPY", "ADD"):
            continue
        rest = parts[1].strip()
        while rest.startswith("--"):
            flag, _, rest = rest.partition(" ")
            if flag.startswith("--from"):
                rest = ""
            rest = rest.strip()
        if not rest:
            continue
        operands = json.loads(rest) if rest.startswith("[") else shlex.split(rest)
        for src in operands[:-1]:
            norm = src.strip().rstrip("/").removeprefix("./") or "."
            if norm in (".", "*", "server", "server/*", "server/.") or norm.startswith(
                "server/tests"
            ):
                return True
    return False


def test_pytest_shards_cover_every_test_file_once_and_keep_the_coverage_floor():
    import re

    jobs = workflow_jobs("test")
    shard = jobs["pytest-shard"]
    shards = shard["strategy"]["matrix"]["shard"]
    run = next(s["run"] for s in shard["steps"] if "pytest" in s.get("run", ""))
    n = int(re.search(r"-v n=(\d+)", run).group(1))
    assert shards == list(range(1, n + 1))
    assert "--cov-fail-under=0" in run
    tests_dir = REPO_ROOT / "server" / "tests"
    files = sorted(
        f"tests/{p.name}"
        for p in tests_dir.glob("test_*.py")
        if not p.name.startswith("test_browser_")
    )
    split = [[f for i, f in enumerate(files) if i % n == k - 1] for k in shards]
    assert sorted(sum(split, [])) == files
    assert all(split)
    gate = jobs["test"]
    assert gate["if"] == "always()"
    assert set(gate["needs"]) == {"plan", "pytest-shard"}
    gate_run = "\n".join(s.get("run", "") for s in gate["steps"])
    assert "coverage combine" in gate_run
    assert "uv run coverage report\n" in gate_run
    assert "black --check" in gate_run and "flake8" in gate_run


def test_docs_the_tests_read_are_not_treated_as_documentation_only():
    """純文件的變更會略過測試；測試會讀的文件改了卻不跑測試，壞掉也不會被發現。
    每個測試打開的根目錄 .md 都要列在 ci-plan.sh 的 TESTED_DOCS。"""
    import re

    plan = (REPO_ROOT / "scripts/ci-plan.sh").read_text(encoding="utf-8")
    tested = re.search(r"^TESTED_DOCS='(.+)'$", plan, re.M).group(1)
    pattern = re.compile(tested)
    tests_dir = REPO_ROOT / "server" / "tests"
    names = set()
    for path in tests_dir.glob("*.py"):
        names.update(
            re.findall(r"[\"']([A-Za-z0-9_-]+\.md)[\"']", path.read_text(encoding="utf-8"))
        )
    read = {name for name in names if (REPO_ROOT / name).is_file()} | {"docs/FEATURES.md"}
    assert read, "expected the tests to read some root documentation"
    for name in sorted(read):
        assert pattern.match(name), f"{name} is read by a test but not in TESTED_DOCS"
