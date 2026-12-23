// PID Playground: a drone that has to hold a target height.
// The simulation core (PIDSim) has no browser code, so it can be tested on its own.
// The widget code at the bottom only runs in a browser page that has #pg-widget.

(function () {
  "use strict";

  // ---------- Simulation core ----------
  var PHYS = {
    GRAVITY: 2.0,       // m/s^2 pulling the drone down (its "weight")
    DRAG: 0.5,          // air resistance
    MAX_THRUST: 6.0,    // propellers cannot push harder than this
    MOTOR_LAG: 0.15,    // seconds for the motors to catch up with a new command
    NOISE: 0.01,        // height sensor jitter, +/- metres
    CEILING: 10.0,      // top of the sky box, metres
    CTRL_DT: 0.02,      // controller runs 50 times a second
    SUBSTEPS: 4,        // physics steps per controller step
    GUST_FORCE: 6.0,    // downward push of a wind gust
    GUST_TIME: 0.5,     // how long a gust lasts, seconds
    INTEGRAL_LIMIT: 20  // anti-windup clamp
  };

  // Settling rules used by the scorecard
  var SCORE = {
    BAND: 0.25,         // "close enough" = within 0.25 m of the target
    HOLD: 1.5,          // must stay inside the band this long to count as settled
    MAX_OVERSHOOT: 10,  // percent
    MAX_SETTLE: 4.0,    // seconds
    MAX_GAP: 0.1,       // metres, average over the last second of the window
    GAP_WINDOW: 1.0,    // seconds
    WINDOW: 8.0,        // each climb is scored over its first 8 seconds, then the card freezes
    MIN_STEP: 1.0       // target moves smaller than this are not scored
  };

  function clamp(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function round(x, places) { var f = Math.pow(10, places); return Math.round(x * f) / f; }

  // Repeatable "random" sensor noise: the same numbers always give the same flight.
  function noiseSource(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createState(target) {
    return {
      t: 0, y: 0, v: 0, thrust: 0, command: 0,
      target: target, integral: 0, lastError: null, error: target,
      gustLeft: 0,
      // scorecard bookkeeping for the current "step"
      stepStartT: 0, stepFrom: 0, peak: 0, bandSince: null, settledAt: null,
      recent: [], gainsChanged: false, disturbed: false, frozen: null
    };
  }

  function setTarget(s, target) {
    s.target = target;
    s.stepStartT = s.t; s.stepFrom = s.y; s.peak = 0;
    s.bandSince = null; s.settledAt = null; s.recent = [];
    s.gainsChanged = false; s.disturbed = s.gustLeft > 0; s.frozen = null;
  }

  function scoring(s) { return s.frozen === null; }

  // A gust during the scoring window makes that climb unfair to score.
  function gust(s) {
    s.gustLeft = PHYS.GUST_TIME;
    if (scoring(s)) s.disturbed = true;
  }

  function gainsChanged(s) {
    if (scoring(s)) s.gainsChanged = true;
  }

  // One controller tick (CTRL_DT seconds). rand() returns 0..1.
  function step(s, g, rand) {
    var measured = s.y + (rand() * 2 - 1) * PHYS.NOISE;
    var error = s.target - measured;
    var derivative = s.lastError === null ? 0 : (error - s.lastError) / PHYS.CTRL_DT;
    s.lastError = error;
    s.error = error;

    var command = g.kp * error + g.ki * s.integral + g.kd * derivative;
    var limited = clamp(command, 0, PHYS.MAX_THRUST);
    // Only keep adding to the integral while the motors are not maxed out (anti-windup)
    if (limited === command) {
      s.integral = clamp(s.integral + error * PHYS.CTRL_DT, -PHYS.INTEGRAL_LIMIT, PHYS.INTEGRAL_LIMIT);
    }
    s.command = limited;

    var dt = PHYS.CTRL_DT / PHYS.SUBSTEPS;
    for (var i = 0; i < PHYS.SUBSTEPS; i++) {
      s.thrust += (s.command - s.thrust) * dt / PHYS.MOTOR_LAG;
      var a = s.thrust - PHYS.GRAVITY - PHYS.DRAG * s.v;
      if (s.gustLeft > 0) { a -= PHYS.GUST_FORCE; s.gustLeft -= dt; }
      s.v += a * dt;
      s.y += s.v * dt;
      if (s.y <= 0) { s.y = 0; if (s.v < 0) s.v = 0; }
      if (s.y >= PHYS.CEILING) { s.y = PHYS.CEILING; if (s.v > 0) s.v = 0; }
    }
    s.t += PHYS.CTRL_DT;
    s.t = Math.round(s.t * 1000) / 1000;
    track(s);
  }

  function track(s) {
    if (!scoring(s)) return;
    var size = s.target - s.stepFrom;
    if (Math.abs(size) > 1e-9) {
      var past = (s.y - s.target) / size * 100;   // percent beyond the target, in the step direction
      if (past > s.peak) s.peak = past;
    }
    var inBand = Math.abs(s.y - s.target) <= SCORE.BAND;
    if (inBand) {
      if (s.bandSince === null) s.bandSince = s.t;
      if (s.settledAt === null && s.t - s.bandSince >= SCORE.HOLD) s.settledAt = s.bandSince;
    } else {
      s.bandSince = null;
      s.settledAt = null;
    }
    s.recent.push(s.y);
    var keep = Math.round(SCORE.GAP_WINDOW / PHYS.CTRL_DT);
    if (s.recent.length > keep) s.recent.shift();
    if (s.t - s.stepStartT >= SCORE.WINDOW - 1e-9) s.frozen = report(s);
  }

  function report(s) {
    if (s.frozen !== null) return s.frozen;
    var avg = 0;
    for (var i = 0; i < s.recent.length; i++) avg += s.recent[i];
    avg = s.recent.length ? avg / s.recent.length : s.y;
    var r = {
      scorable: Math.abs(s.target - s.stepFrom) >= SCORE.MIN_STEP && !s.gainsChanged && !s.disturbed,
      gainsChanged: s.gainsChanged, disturbed: s.disturbed,
      final: s.t - s.stepStartT >= SCORE.WINDOW - 1e-9,
      // rounded exactly as the scorecard shows them, so the tick always matches the number
      overshoot: round(s.peak, 1),
      settleTime: s.settledAt === null ? null : round(s.settledAt - s.stepStartT, 1),
      gap: round(Math.abs(s.target - avg), 2),
      elapsed: s.t - s.stepStartT
    };
    r.okOvershoot = r.overshoot < SCORE.MAX_OVERSHOOT;
    r.okSettle = r.settleTime !== null && r.settleTime <= SCORE.MAX_SETTLE;
    r.okGap = r.settleTime !== null && r.gap < SCORE.MAX_GAP;
    r.pass = r.scorable && r.okOvershoot && r.okSettle && r.okGap;
    return r;
  }

  var PIDSim = { PHYS: PHYS, SCORE: SCORE, createState: createState, setTarget: setTarget,
    gust: gust, gainsChanged: gainsChanged, step: step, report: report, noiseSource: noiseSource };

  if (typeof module !== "undefined" && module.exports) module.exports = PIDSim;
  if (typeof window === "undefined" || typeof document === "undefined") return;

  // ---------- Browser widget ----------
  var CSS = [
    "#pg-widget{border:1px solid var(--table-border-color,#444);border-radius:8px;padding:12px;margin:16px 0;font-size:.9em;}",
    "#pg-widget .pg-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px;}",
    "#pg-widget button{font:inherit;color:var(--fg);background:transparent;border:1px solid var(--table-border-color,#555);border-radius:5px;padding:3px 12px;cursor:pointer;}",
    "#pg-widget button:hover{border-color:var(--links);}",
    "#pg-widget button.pg-active{border-color:var(--links);color:var(--links);}",
    "#pg-widget #pg-run{background:var(--links);color:var(--bg);border-color:var(--links);min-width:90px;}",
    "#pg-widget #pg-defaults{margin-left:auto;}",
    "#pg-widget .pg-sliders{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:10px;}",
    "#pg-widget .pg-sliders label{display:flex;justify-content:space-between;}",
    "#pg-widget .pg-sliders output{font-family:monospace;}",
    "#pg-widget .pg-sliders input{width:100%;margin:2px 0 0;accent-color:var(--links);}",
    "#pg-widget .pg-off{opacity:.3;}",
    "#pg-widget #pg-readout{font-family:monospace;font-size:.9em;opacity:.7;}",
    "#pg-widget .pg-views{display:grid;grid-template-columns:1fr 1fr;gap:8px;}",
    "#pg-widget canvas{width:100%;height:180px;display:block;border:1px solid var(--table-border-color,#444);border-radius:5px;}",
    "#pg-widget #pg-card{margin-top:10px;line-height:1.6;}",
    "#pg-widget .pg-ok{color:#4caf50;}",
    "#pg-widget .pg-bad{color:#e57373;}",
    "#pg-widget .pg-dim{opacity:.65;}",
    "@media (max-width:620px){#pg-widget .pg-views,#pg-widget .pg-sliders{grid-template-columns:1fr;}}"
  ].join("\n");

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    var root = document.getElementById("pg-widget");
    if (!root) return;
    root.hidden = false;
    var fallback = document.getElementById("pg-fallback");
    if (fallback) fallback.hidden = true;
    var styleTag = document.createElement("style");
    styleTag.textContent = CSS;
    document.head.appendChild(styleTag);

    function $(sel) { return root.querySelector(sel); }

    var DEFAULTS = { kp: 1.0, ki: 0, kd: 0 };
    var MODES = { p: ["kp"], pd: ["kp", "kd"], pid: ["kp", "ki", "kd"] };
    var TARGET = 5;
    var HISTORY_SECONDS = 10;
    var MAX_RUN = 60;

    var sliders = { kp: $("#pg-kp"), ki: $("#pg-ki"), kd: $("#pg-kd") };
    var outs = { kp: $("#pg-kp-val"), ki: $("#pg-ki-val"), kd: $("#pg-kd-val") };
    var runBtn = $("#pg-run"), readout = $("#pg-readout"), card = $("#pg-card");
    var scene = $("#pg-scene"), graph = $("#pg-graph");
    var modeBtns = root.querySelectorAll("[data-mode]");

    var state = PIDSim.createState(TARGET);
    var history = [];
    var running = false, hasRun = false, mode = "p";
    var lastFrame = null, carry = 0, runId = 0;
    var noise = PIDSim.noiseSource(1);
    var flown = null;   // the numbers used for the climb being scored

    // Silhouettes are white PNGs; tint them to suit the theme.
    var imgs = { drone: new Image(), tree: new Image() };
    var tintCache = {};
    imgs.drone.onload = imgs.tree.onload = function () { tintCache = {}; draw(); };
    imgs.drone.src = root.getAttribute("data-drone");
    imgs.tree.src = root.getAttribute("data-tree");

    function tinted(img, color) {
      var key = img.src + color;
      if (tintCache[key]) return tintCache[key];
      if (!img.complete || !img.naturalWidth) return null;
      var c = document.createElement("canvas");
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      var x = c.getContext("2d");
      x.drawImage(img, 0, 0);
      x.globalCompositeOperation = "source-in";
      x.fillStyle = color;
      x.fillRect(0, 0, c.width, c.height);
      tintCache[key] = c;
      return c;
    }

    function colors() {
      var cs = getComputedStyle(root);
      function v(name, fb) { var x = cs.getPropertyValue(name).trim(); return x || fb; }
      return { fg: v("--fg", "#bcbdd0"), dim: v("--sidebar-fg", "#8b8fa8"), accent: v("--links", "#2b79a2"),
        target: "#4caf50", tree: "#3f7d4e" };
    }

    function gains() { return { kp: +sliders.kp.value, ki: +sliders.ki.value, kd: +sliders.kd.value }; }
    function sameGains(a, b) { return a && b && a.kp === b.kp && a.ki === b.ki && a.kd === b.kd; }

    function showValues() {
      outs.kp.textContent = (+sliders.kp.value).toFixed(1);
      outs.ki.textContent = (+sliders.ki.value).toFixed(1);
      outs.kd.textContent = (+sliders.kd.value).toFixed(1);
    }

    function setMode(m) {
      mode = m;
      ["kp", "ki", "kd"].forEach(function (k) {
        var on = MODES[m].indexOf(k) !== -1;
        if (!on) sliders[k].value = 0;
        sliders[k].disabled = !on;
        sliders[k].parentNode.classList.toggle("pg-off", !on);
      });
      for (var i = 0; i < modeBtns.length; i++) {
        modeBtns[i].classList.toggle("pg-active", modeBtns[i].getAttribute("data-mode") === m);
      }
      showValues();
      gainsTouched();
    }

    function gainsTouched() {
      if (running) PIDSim.gainsChanged(state);
      updateCard();
    }

    function idle() {
      state = PIDSim.createState(TARGET);
      history = []; hasRun = false; flown = null;
      readout.textContent = "";
      runBtn.textContent = "Start";
      draw();
    }

    function start() {
      state = PIDSim.createState(TARGET);
      history = []; carry = 0; noise = PIDSim.noiseSource(1);
      flown = gains();
      running = true; hasRun = true; lastFrame = null;
      runBtn.textContent = "Stop";
      var id = ++runId;   // an older loop still waiting for a frame sees a different id and quits
      requestAnimationFrame(function (now) { frame(now, id); });
    }

    function stop() {
      running = false;
      runBtn.textContent = "Run again";
      updateCard();
      draw();
    }

    function frame(now, id) {
      if (!running || id !== runId) return;
      if (lastFrame === null) lastFrame = now;
      carry += Math.min((now - lastFrame) / 1000, 0.1);   // don't jump after a hidden tab
      lastFrame = now;
      var g = gains();
      while (carry >= PIDSim.PHYS.CTRL_DT) {
        PIDSim.step(state, g, noise);
        history.push({ t: state.t, y: state.y });
        carry -= PIDSim.PHYS.CTRL_DT;
      }
      while (history.length && history[0].t < state.t - HISTORY_SECONDS) history.shift();
      readout.textContent = "error " + state.error.toFixed(2) + " m  ·  height " + state.y.toFixed(2) +
        " m  ·  " + state.t.toFixed(1) + " s";
      draw();
      updateCard();
      if (state.t >= MAX_RUN) { stop(); return; }
      requestAnimationFrame(function (t) { frame(t, id); });
    }

    // ---------- scorecard ----------
    function item(label, value, ok, final, failedForSure) {
      var cls = final ? (ok ? "pg-ok" : "pg-bad") : (failedForSure ? "pg-bad" : "");
      return "<span class='" + cls + "'>" + label + " <b>" + value + "</b></span>";
    }

    function updateCard() {
      var S = PIDSim.SCORE;
      if (!hasRun) { card.innerHTML = "<span class='pg-dim'>Goals: overshoot under " + S.MAX_OVERSHOOT + "%, settled within " + S.MAX_SETTLE + " s, gap under " + S.MAX_GAP + " m.</span>"; return; }
      var r = PIDSim.report(state);
      if (r.gainsChanged) { card.textContent = "Numbers changed mid-flight. Run again to score them."; return; }
      if (!r.final && !running) { card.textContent = "Stopped before the " + S.WINDOW + " s score. Run again to score it."; return; }
      var settle = r.settleTime === null ? "-" : r.settleTime.toFixed(1) + " s";
      var gap = r.settleTime === null ? "-" : r.gap.toFixed(2) + " m";
      var html =
        item("Overshoot", r.overshoot.toFixed(1) + "%", r.okOvershoot, r.final, !r.okOvershoot) + " &nbsp;·&nbsp; " +
        item("Settled", settle, r.okSettle, r.final, false) + " &nbsp;·&nbsp; " +
        item("Gap", gap, r.okGap, r.final, false);
      var line;
      if (!r.final) line = "<span class='pg-dim'>Scoring... " + r.elapsed.toFixed(1) + " / " + S.WINDOW + " s</span>";
      else if (!sameGains(flown, gains())) line = "Numbers changed since this score. " + (running ? "Stop, then run again." : "Run again to score them.");
      else if (r.pass) line = "<b class='pg-ok'>All three goals met. Nicely tuned!</b>";
      else line = hint(r, flown);
      card.innerHTML = html + "<br>" + line;
    }

    // Hints describe the numbers that were flown, and only suggest sliders the current mode allows.
    function hint(r, g) {
      var addKd = mode !== "p" ? "add Kd" : "switch to PD and add Kd";
      var addKi = mode === "pid" ? "add a little Ki" : "switch to PID and add a little Ki";
      if (state.y < 0.05) return "Can't take off: raise Kp.";
      if (!r.okOvershoot && g.kd < 0.5) return "Shoots past the target: " + addKd + ".";
      if (!r.okOvershoot && g.kd >= 8) return "Still shoots past: lower Kp" + (g.ki > 0 ? " or Ki." : ".");
      if (!r.okOvershoot) return "Still shoots past: more Kd, or less Kp" + (g.ki > 0 ? " or Ki." : ".");
      if (r.settleTime === null) {
        if (state.target - state.y > 1) return "Hangs far below the line: raise Kp.";
        if (g.ki === 0 && state.y < state.target) return "Hangs below the line: " + addKi + ".";
        return "Never settles: lower Ki or add Kd.";
      }
      if (!r.okGap) return g.ki === 0 ? "Sits just below the line: " + addKi + "." : "Almost: a little more Ki.";
      if (!r.okSettle) return "Too slow: a bit more Kp (and Kd to keep it calm).";
      return "";
    }

    // ---------- drawing ----------
    function fitCanvas(cv) {
      var dpr = window.devicePixelRatio || 1;
      var w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      }
      var ctx = cv.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { ctx: ctx, w: w, h: h };
    }

    function draw() { drawScene(); drawGraph(); }

    function axis(ctx, c, x, yPix, x2) {
      ctx.font = "10px monospace"; ctx.fillStyle = c.dim; ctx.strokeStyle = c.dim; ctx.lineWidth = 1;
      for (var m = 0; m <= 10; m += 5) {
        var py = yPix(m);
        ctx.globalAlpha = 0.7; ctx.fillText(m + "m", 2, py + 3);
        ctx.globalAlpha = 0.15; ctx.beginPath(); ctx.moveTo(x, py); ctx.lineTo(x2, py); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function drawScene() {
      var f = fitCanvas(scene), ctx = f.ctx, w = f.w, h = f.h, c = colors();
      ctx.clearRect(0, 0, w, h);
      var left = 28;
      var dw = Math.min(70, (w - left) * 0.3);
      var drone = tinted(imgs.drone, c.fg);
      var dh = drone ? dw * drone.height / drone.width : dw * 0.57;
      var top = dh + 4, ground = h - 8;
      function yPix(m) { return ground - (m / PIDSim.PHYS.CEILING) * (ground - top); }
      axis(ctx, c, left, yPix, w);

      var tree = tinted(imgs.tree, c.tree);   // about 6 m tall, for scale
      if (tree) {
        var th = ground - yPix(6), tw = th * tree.width / tree.height;
        ctx.globalAlpha = 0.7; ctx.drawImage(tree, w - tw - 8, ground - th, tw, th); ctx.globalAlpha = 1;
      }

      var ty = yPix(state.target);
      ctx.strokeStyle = c.target; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(left, ty); ctx.lineTo(w, ty); ctx.stroke(); ctx.setLineDash([]);

      var dx = left + (w - left) * 0.42, dy = yPix(state.y);
      var power = state.thrust / PIDSim.PHYS.MAX_THRUST;
      if (running && power > 0.02) {
        ctx.strokeStyle = c.accent; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.3 + 0.5 * power;
        for (var k = -1; k <= 1; k++) {
          var lx = dx + k * dw * 0.3;
          ctx.beginPath(); ctx.moveTo(lx, dy + 2); ctx.lineTo(lx, dy + 3 + power * 18); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      if (drone) ctx.drawImage(drone, dx - dw / 2, dy - dh, dw, dh);
      else { ctx.fillStyle = c.fg; ctx.fillRect(dx - dw / 2, dy - dh, dw, dh); }
    }

    function drawGraph() {
      var f = fitCanvas(graph), ctx = f.ctx, w = f.w, h = f.h, c = colors();
      ctx.clearRect(0, 0, w, h);
      var l = 28, r = 6, t = 8, b = 8, gw = w - l - r, gh = h - t - b, now = state.t;
      function xPix(s) { return l + gw * (1 - (now - s) / HISTORY_SECONDS); }
      function yPix(m) { return t + gh * (1 - m / PIDSim.PHYS.CEILING); }
      axis(ctx, c, l, yPix, l + gw);

      ctx.strokeStyle = c.target; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(l, yPix(state.target)); ctx.lineTo(l + gw, yPix(state.target)); ctx.stroke();
      ctx.setLineDash([]);

      if (history.length > 1) {
        ctx.strokeStyle = c.accent; ctx.lineWidth = 2; ctx.beginPath();
        history.forEach(function (p, i) {
          if (i === 0) ctx.moveTo(xPix(p.t), yPix(p.y)); else ctx.lineTo(xPix(p.t), yPix(p.y));
        });
        ctx.stroke();
      }
    }

    // ---------- wiring ----------
    ["kp", "ki", "kd"].forEach(function (k) {
      sliders[k].addEventListener("input", function () { showValues(); gainsTouched(); });
    });
    for (var i = 0; i < modeBtns.length; i++) {
      modeBtns[i].addEventListener("click", function () { setMode(this.getAttribute("data-mode")); });
    }
    $("#pg-defaults").addEventListener("click", function () {
      if (running) stop();
      sliders.kp.value = DEFAULTS.kp; sliders.ki.value = DEFAULTS.ki; sliders.kd.value = DEFAULTS.kd;
      setMode("p");
      idle();
      updateCard();
    });
    runBtn.addEventListener("click", function () { if (running) stop(); else start(); });
    window.addEventListener("resize", draw);
    if (typeof ResizeObserver !== "undefined") {   // redraw when the sidebar opens or closes
      var ro = new ResizeObserver(function () { draw(); });
      ro.observe(scene); ro.observe(graph);
    }
    new MutationObserver(function () { tintCache = {}; draw(); })   // theme switch
      .observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    sliders.kp.value = DEFAULTS.kp; sliders.ki.value = DEFAULTS.ki; sliders.kd.value = DEFAULTS.kd;
    setMode("p");
    idle();
    updateCard();
  });
})();
