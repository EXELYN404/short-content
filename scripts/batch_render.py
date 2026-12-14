#!/usr/bin/env python3
"""Sequentially build and render a list of kinetic episodes on GitHub Actions."""
import json, os, subprocess, sys, time, urllib.request

REPO = "EXELYN404/short-content"
BRANCH = "feat/google-vs-ai"
TOKEN = os.environ["GITHUB_TOKEN"]
TOPICS = [("idroid", "exelyn_idroid"), ("portwatch", "exelyn_portwatch"),
          ("phonebox", "exelyn_phonebox"), ("kiri", "exelyn_kiri")]


def api(path, method="GET", payload=None):
    req = urllib.request.Request(f"https://api.github.com{path}", method=method)
    req.add_header("Authorization", f"Bearer {TOKEN}")
    req.add_header("Accept", "application/vnd.github+json")
    data = None
    if payload is not None:
        data = json.dumps(payload).encode()
        req.add_header("Content-Type", "application/json")
    with urllib.request.urlopen(req, data=data, timeout=60) as r:
        body = r.read()
        return json.loads(body) if body else {}


def sh(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout


def log(msg):
    print(f"{time.strftime('%H:%M:%S')} {msg}", flush=True)


def set_config(slug, key):
    cfg = {"slug": slug, "title": f"Repo viral: {slug.split('_')[-1].title()}",
           "script": f"input/{key}_script.txt", "storyboard": f"input/{key}_storyboard.json",
           "tts_script": f"input/{key}_tts.txt"}
    with open(".github/video-config.json", "w") as f:
        json.dump(cfg, f, indent=2)
        f.write("\n")
    sh("git", "add", ".github/video-config.json")
    sh("git", "commit", "--allow-empty", "-m", f"chore(video): render {slug}\n\nCo-authored-by: openhands <openhands@all-hands.dev>")
    for _ in range(4):
        try:
            sh("git", "pull", "-q", "--rebase", "--autostash", "origin", BRANCH)
            sh("git", "push", "-q", "origin", BRANCH)
            return sh("git", "rev-parse", "HEAD").strip()
        except subprocess.CalledProcessError:
            time.sleep(20)
    raise RuntimeError("push failed")


def dispatch():
    api(f"/repos/{REPO}/actions/workflows/tts-google-vs-ai.yml/dispatches", "POST",
        {"ref": BRANCH, "inputs": {"composition": "KineticExplainer"}})


def wait_for(sha, limit=3600):
    start = time.time()
    while time.time() - start < limit:
        runs = api(f"/repos/{REPO}/actions/runs?head_sha={sha}&per_page=5").get("workflow_runs", [])
        if runs:
            run = runs[0]
            if run["status"] == "completed":
                return run["id"], run["conclusion"]
        time.sleep(45)
    return None, "timeout"


def wait_idle(limit=5400):
    start = time.time()
    while time.time() - start < limit:
        runs = api(f"/repos/{REPO}/actions/runs?per_page=5").get("workflow_runs", [])
        busy = [r["id"] for r in runs if r["status"] in ("in_progress", "queued")]
        if not busy:
            return
        log(f"waiting for running workflows: {busy}")
        time.sleep(60)


def main():
    log("batch start")
    wait_idle()
    for key, slug in TOPICS:
        for attempt in (1, 2):
            log(f"--- {slug} attempt {attempt}")
            sha = set_config(slug, key)
            dispatch()
            time.sleep(20)
            run_id, conclusion = wait_for(sha)
            log(f"{slug}: run {run_id} -> {conclusion}")
            if conclusion == "success":
                sh("git", "pull", "-q", "--rebase", "--autostash", "origin", BRANCH)
                path = f"output/{slug}.mp4"
                size = os.path.getsize(path) if os.path.exists(path) else 0
                log(f"{slug}: {path} {size} bytes")
                if size > 1_000_000:
                    break
            time.sleep(30)
    log("batch done")


if __name__ == "__main__":
    main()
