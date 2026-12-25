/* Deterministic 9:16 preview player for EXELYN content batch */
(function () {
  const stage = document.querySelector(".stage");
  const scenes = Array.from(document.querySelectorAll(".scene"));
  const capEl = document.querySelector(".caption-text");
  const fill = document.querySelector(".hud-fill");
  const timeEl = document.querySelector(".hud-time");
  const btn = document.querySelector(".hud-btn");

  const total = Number(stage.dataset.total || 30);
  const cues = window.SHORT && Array.isArray(window.SHORT.cues) ? window.SHORT.cues : [];

  function fit() {
    const s = Math.min(window.innerWidth / 1080, window.innerHeight / 1920) * 0.97;
    stage.style.transform = "translate(-50%, -50%) scale(" + s + ")";
  }
  window.addEventListener("resize", fit);
  fit();

  let t = 0;
  let playing = true;
  let last = performance.now();
  let currentCue = null;

  const params = new URLSearchParams(location.search);
  if (params.has("t")) {
    t = Math.max(0, Math.min(total - 0.01, Number(params.get("t")) || 0));
  }
  if (params.get("paused") === "1") playing = false;

  function fmt(v) {
    const m = Math.floor(v / 60);
    const s = Math.floor(v % 60);
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function applyScenes() {
    scenes.forEach((scene) => {
      const start = Number(scene.dataset.start || 0);
      const dur = Number(scene.dataset.dur || 0);
      const active = t >= start && t < start + dur;
      if (active === scene.classList.contains("on")) return;
      scene.classList.toggle("on", active);
      if (active) {
        // restart entrance animations when a scene re-enters the timeline
        const animated = scene.querySelectorAll(".rise, .pop");
        animated.forEach((el) => {
          el.style.animation = "none";
          void el.offsetWidth;
          el.style.animation = "";
        });
      }
    });
  }

  function applyCue() {
    const cue = cues.find((c) => t >= c[0] && t < c[0] + c[1]);
    if (cue === currentCue) return;
    currentCue = cue;
    capEl.textContent = cue ? cue[2] : "";
    capEl.classList.remove("swap");
    if (cue) {
      void capEl.offsetWidth;
      capEl.classList.add("swap");
    }
  }

  function render() {
    applyScenes();
    applyCue();
    fill.style.width = ((t / total) * 100).toFixed(2) + "%";
    timeEl.textContent = fmt(t) + " / " + fmt(total);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (playing) {
      t += dt;
      if (t >= total) t = 0;
    }
    render();
    requestAnimationFrame(frame);
  }

  function toggle() {
    playing = !playing;
    btn.textContent = playing ? "PAUSE" : "PLAY";
  }

  btn.addEventListener("click", toggle);
  window.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      toggle();
    }
    if (e.key === "r" || e.key === "R") {
      t = 0;
      render();
    }
  });

  if (!playing) btn.textContent = "PLAY";
  render();
  requestAnimationFrame((now) => {
    last = now;
    requestAnimationFrame(frame);
  });
})();
