// Costume picker + particle effects + Prontera Christmas overlay.
// Original drawings only (canvas), inspired by the player's reference images.
// Costume body/head sprite sheets live in assets/parts/costume-*.{json,png,pal.png}
// and are applied by the loader patch in build/soul_linker-*.js, which reads
// localStorage key "ro-costume-v1". Female characters only; "none" keeps the
// original appearance (including the Frieren female-mage skin).
(function () {
  "use strict";
  var KEY = "ro-costume-v1";
  var COSTUMES = [
    { id: "none", name: "無時裝（原外觀）", wing: "#cccccc", wing2: "#eeeeee", particle: null, desc: "保留原本外觀／芙莉蓮" },
    { id: "angel-blue", name: "藍翼天使", wing: "#5aaaff", wing2: "#bee6ff", particle: "bubble", desc: "水泡特效" },
    { id: "angel-black", name: "黑翼天使", wing: "#2d2d46", wing2: "#7878a0", particle: "sparkle-dark", desc: "紫黑閃光" },
    { id: "angel-gold", name: "金翼天使", wing: "#ffcd5a", wing2: "#fff0be", particle: "sparkle-gold", desc: "金色閃光" },
    { id: "angel-pink", name: "粉翼天使", wing: "#ff96be", wing2: "#ffd7e6", particle: "heart", desc: "愛心特效" },
    { id: "angel-white", name: "白翼天使", wing: "#f0f0fa", wing2: "#c8d2eb", particle: "feather", desc: "羽毛特效" },
    { id: "xmas", name: "聖誕時裝", wing: "#ff788c", wing2: "#ffdce1", particle: "snow", desc: "雪花＋兔仔" }
  ];
  function current() {
    try {
      var v = localStorage.getItem(KEY) || "none";
      return COSTUMES.some(function (c) { return c.id === v; }) ? v : "none";
    } catch (e) { return "none"; }
  }
  function costume() {
    var id = current();
    return COSTUMES.filter(function (c) { return c.id === id; })[0];
  }

  // ---------- DOM: button + panel ----------
  var btn = document.createElement("button");
  btn.id = "costume-btn"; btn.type = "button"; btn.textContent = "👗 造型";
  btn.setAttribute("aria-label", "選擇時裝造型");
  var panel = document.createElement("div");
  panel.id = "costume-panel"; panel.className = "hidden";
  panel.innerHTML =
    '<div class="costume-card">' +
    '<div class="costume-head"><b>時裝造型</b><button type="button" id="costume-close" aria-label="關閉">✕</button></div>' +
    '<p class="costume-note">女性角色適用。揀完特效即時生效；角色外觀要重新進入大廳／戰鬥（或切換角色）先會換上。</p>' +
    '<div class="costume-grid"></div></div>';
  var canvas = document.createElement("canvas");
  canvas.id = "costume-fx";
  function mount() {
    document.body.appendChild(canvas);
    document.body.appendChild(btn);
    document.body.appendChild(panel);
    var grid = panel.querySelector(".costume-grid");
    COSTUMES.forEach(function (c) {
      var item = document.createElement("button");
      item.type = "button"; item.className = "costume-item"; item.dataset.id = c.id;
      var cv = document.createElement("canvas"); cv.width = 96; cv.height = 96;
      drawPreview(cv.getContext("2d"), c);
      var label = document.createElement("span");
      label.innerHTML = "<b></b><small></small>";
      label.querySelector("b").textContent = c.name;
      label.querySelector("small").textContent = c.desc;
      item.appendChild(cv); item.appendChild(label);
      item.addEventListener("click", function () {
        try { localStorage.setItem(KEY, c.id); } catch (e) {}
        refreshSelection(); resetParticles();
      });
      grid.appendChild(item);
    });
    btn.addEventListener("click", function () { panel.classList.toggle("hidden"); refreshSelection(); });
    panel.querySelector("#costume-close").addEventListener("click", function () { panel.classList.add("hidden"); });
    panel.addEventListener("click", function (e) { if (e.target === panel) panel.classList.add("hidden"); });
    refreshSelection(); resize(); requestAnimationFrame(frame);
  }
  function refreshSelection() {
    var id = current();
    panel.querySelectorAll(".costume-item").forEach(function (el) {
      el.classList.toggle("on", el.dataset.id === id);
    });
    btn.textContent = id === "none" ? "👗 造型" : "👗 " + costume().name;
  }

  // Original chibi preview: wings + dress + hair, colours per costume.
  function drawPreview(ctx, c) {
    ctx.clearRect(0, 0, 96, 96);
    if (c.id === "none") {
      ctx.fillStyle = "#8a93a8"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("原外觀", 48, 52); return;
    }
    var cx = 48, cy = 46;
    [-1, 1].forEach(function (side) {
      for (var i = 0; i < 4; i++) {
        var ang = (-38 + i * 24) * Math.PI / 180, len = 34 - i * 3;
        ctx.fillStyle = i % 2 ? c.wing2 : c.wing;
        ctx.beginPath();
        ctx.moveTo(cx + side * 4, cy + i * 3);
        ctx.quadraticCurveTo(cx + side * len * 0.6, cy + Math.sin(ang) * len - 8,
          cx + side * Math.cos(ang) * len, cy + Math.sin(ang) * len * 0.8 + i * 3);
        ctx.quadraticCurveTo(cx + side * len * 0.55, cy + i * 3 + 8, cx + side * 4, cy + i * 3 + 5);
        ctx.fill();
      }
    });
    // dress
    ctx.fillStyle = c.id === "xmas" ? "#d62837" : "#fff6e8";
    ctx.beginPath(); ctx.moveTo(cx - 7, cy - 8); ctx.lineTo(cx + 7, cy - 8);
    ctx.lineTo(cx + 13, cy + 30); ctx.lineTo(cx - 13, cy + 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e8b45a"; ctx.fillRect(cx - 8, cy + 2, 16, 3);
    // head + hair
    ctx.fillStyle = c.id === "xmas" ? "#ff8fb0" : "#f4f1ea";
    ctx.beginPath(); ctx.arc(cx, cy - 20, 13, 0, 7); ctx.fill();
    ctx.fillRect(cx - 13, cy - 20, 5, 24); ctx.fillRect(cx + 8, cy - 20, 5, 24);
    ctx.fillStyle = "#ffe3c8"; ctx.beginPath(); ctx.arc(cx, cy - 17, 8, 0, 7); ctx.fill();
    ctx.fillStyle = "#333"; ctx.fillRect(cx - 4, cy - 18, 2, 3); ctx.fillRect(cx + 2, cy - 18, 2, 3);
    if (c.id === "xmas") {
      ctx.fillStyle = "#d62837"; ctx.beginPath(); ctx.arc(cx, cy - 29, 11, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillRect(cx - 11, cy - 31, 22, 4);
      // bunny
      ctx.fillStyle = "#ffcddc"; ctx.beginPath(); ctx.arc(cx - 26, cy + 26, 7, 0, 7); ctx.fill();
      ctx.fillRect(cx - 30, cy + 8, 3, 12); ctx.fillRect(cx - 24, cy + 8, 3, 12);
    }
  }

  // ---------- FX canvas: costume particles + Prontera Christmas ----------
  var ctx = canvas.getContext("2d");
  var W = 0, H = 0, particles = [], snow = [], t0 = 0;
  function resize() {
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  function inLobby() {
    var el = document.getElementById("lobby-ui");
    return !!el && !el.classList.contains("hidden");
  }
  function resetParticles() { particles = []; }
  function spawn() {
    var c = costume();
    if (!c.particle || particles.length > 42) return;
    // Emit around screen centre, where the player character usually is.
    particles.push({
      x: W / 2 + (Math.random() - 0.5) * 190,
      y: H / 2 + 60 + Math.random() * 30,
      vx: (Math.random() - 0.5) * 14, vy: -(16 + Math.random() * 26),
      r: 3 + Math.random() * 6, life: 0, ttl: 2.2 + Math.random() * 1.6,
      rot: Math.random() * 6.28
    });
  }
  function drawParticle(p, kind, dt) {
    var a = Math.max(0, 1 - p.life / p.ttl);
    ctx.save(); ctx.globalAlpha = a * 0.9; ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (kind === "bubble") {
      ctx.strokeStyle = "#9fd4ff"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 7); ctx.stroke();
      ctx.fillStyle = "rgba(190,230,255,.35)"; ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-p.r * 0.35, -p.r * 0.35, p.r * 0.22, 0, 7); ctx.fill();
    } else if (kind === "heart") {
      ctx.fillStyle = "#ff7fa8"; var s = p.r / 6;
      ctx.beginPath(); ctx.moveTo(0, 5 * s);
      ctx.bezierCurveTo(-8 * s, -2 * s, -4 * s, -8 * s, 0, -3 * s);
      ctx.bezierCurveTo(4 * s, -8 * s, 8 * s, -2 * s, 0, 5 * s); ctx.fill();
    } else if (kind === "feather") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.ellipse(0, 0, p.r * 0.45, p.r, 0.6, 0, 7); ctx.fill();
      ctx.strokeStyle = "#c8d2eb"; ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r); ctx.stroke();
    } else if (kind === "snow") {
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.4;
      for (var i = 0; i < 3; i++) {
        var ang = i * Math.PI / 3;
        ctx.beginPath(); ctx.moveTo(-Math.cos(ang) * p.r, -Math.sin(ang) * p.r);
        ctx.lineTo(Math.cos(ang) * p.r, Math.sin(ang) * p.r); ctx.stroke();
      }
    } else { // sparkles
      ctx.fillStyle = kind === "sparkle-dark" ? "#b49aff" : "#ffd76a";
      var r = p.r;
      ctx.beginPath();
      ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r, 0); ctx.quadraticCurveTo(0, 0, 0, r);
      ctx.quadraticCurveTo(0, 0, -r, 0); ctx.quadraticCurveTo(0, 0, 0, -r); ctx.fill();
    }
    ctx.restore();
  }
  // Christmas decorations for Prontera lobby (original canvas drawings).
  function drawTree(x, y, s, time) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "#7a4a2b"; ctx.fillRect(-5, 34, 10, 14);
    var greens = ["#2e7d46", "#359654", "#2e7d46"];
    for (var i = 0; i < 3; i++) {
      ctx.fillStyle = greens[i];
      var w = 44 - i * 10, top = -52 + i * 26;
      ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(w / 2, top + 38); ctx.lineTo(-w / 2, top + 38);
      ctx.closePath(); ctx.fill();
    }
    var cols = ["#ff5a5a", "#ffd76a", "#7fd4ff", "#ff9fd0"];
    for (var j = 0; j < 14; j++) {
      var yy = -38 + j * 5.4, xx = Math.sin(j * 2.4) * (8 + j * 0.9);
      var tw = 0.55 + 0.45 * Math.sin(time * 3 + j * 1.7);
      ctx.globalAlpha = tw; ctx.fillStyle = cols[j % 4];
      ctx.beginPath(); ctx.arc(xx, yy, 2.6, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1; ctx.fillStyle = "#ffd76a";
    ctx.beginPath();
    for (var k = 0; k < 5; k++) {
      var a1 = -Math.PI / 2 + k * 4 * Math.PI / 5;
      ctx[k ? "lineTo" : "moveTo"](Math.cos(a1) * 7, -58 + Math.sin(a1) * 7);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function drawPoring(x, y, s, hat) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(0, 12, 17, 5, 0, 0, 7); ctx.fill();
    var grad = ctx.createRadialGradient(-5, -8, 3, 0, 0, 20);
    grad.addColorStop(0, "#ffd9e2"); grad.addColorStop(1, "#ff9fb8");
    ctx.fillStyle = grad; ctx.beginPath(); ctx.ellipse(0, 0, 18, 15, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#5a2d3a";
    ctx.beginPath(); ctx.arc(-6, -2, 1.8, 0, 7); ctx.arc(6, -2, 1.8, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 3, 3.4, 0, Math.PI); ctx.fill();
    // little angel wings
    ctx.fillStyle = "rgba(255,255,255,.92)";
    [-1, 1].forEach(function (side) {
      ctx.beginPath(); ctx.ellipse(side * 19, -6, 8, 4, side * -0.6, 0, 7); ctx.fill();
    });
    if (hat) {
      ctx.fillStyle = "#d62837"; ctx.beginPath(); ctx.arc(0, -13, 10, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillRect(-10, -15, 20, 4);
      ctx.beginPath(); ctx.arc(10, -18, 3.4, 0, 7); ctx.fill();
    } else {
      ctx.strokeStyle = "#ffd76a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, -19, 7, 2.6, 0, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }
  function drawGarland(time) {
    var cols = ["#ff5a5a", "#ffd76a", "#5ad06a", "#7fd4ff", "#ff9fd0"];
    ctx.save();
    for (var row = 0; row < 2; row++) {
      var yBase = 6 + row * 20, sag = 26;
      ctx.strokeStyle = "rgba(40,90,55,.75)"; ctx.lineWidth = 2;
      ctx.beginPath();
      for (var x = -10; x <= W + 10; x += 14) {
        var y = yBase + Math.abs(Math.sin(x / 150 * Math.PI)) * sag;
        x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (var i = 0, bx = 18; bx < W; bx += 42, i++) {
        var by = yBase + Math.abs(Math.sin(bx / 150 * Math.PI)) * sag;
        var tw = 0.5 + 0.5 * Math.sin(time * 4 + i * 1.3 + row * 2);
        ctx.globalAlpha = 0.45 + tw * 0.55; ctx.fillStyle = cols[(i + row) % cols.length];
        ctx.beginPath(); ctx.arc(bx, by + 5, 3.6, 0, 7); ctx.fill();
        ctx.globalAlpha = tw * 0.35;
        ctx.beginPath(); ctx.arc(bx, by + 5, 8, 0, 7); ctx.fill();
      }
    }
    ctx.restore(); ctx.globalAlpha = 1;
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, t0 ? (ts - t0) / 1000 : 0.016); t0 = ts;
    var time = ts / 1000;
    ctx.clearRect(0, 0, W, H);
    var lobby = inLobby();
    if (lobby) {
      drawGarland(time);
      // Trees + porings in bottom corners, clear of centre controls.
      drawTree(52, H - 118, 1.05, time);
      drawTree(W - 52, H - 118, 1.05, time + 1.3);
      drawPoring(112, H - 52, 1, true);
      drawPoring(W - 112, H - 52, 1.15, false);
      drawPoring(W - 168, H - 40, 0.75, true);
      // Snowfall (capped for mobile performance).
      while (snow.length < 70) snow.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, v: 22 + Math.random() * 38, ph: Math.random() * 6.28 });
      ctx.fillStyle = "rgba(255,255,255,.9)";
      snow.forEach(function (f) {
        f.y += f.v * dt; f.x += Math.sin(time + f.ph) * 12 * dt;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
      });
    }
    // Costume particles (lobby + battle; centre of screen).
    if (costume().particle && Math.random() < 0.55) spawn();
    var kind = costume().particle;
    particles = particles.filter(function (p) { return p.life < p.ttl; });
    particles.forEach(function (p) {
      p.life += dt; p.x += p.vx * dt + Math.sin(time * 2 + p.rot) * 9 * dt;
      p.y += p.vy * dt; p.rot += dt * 0.7;
      if (kind) drawParticle(p, kind, dt);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
