// Costume picker inside the Stylist NPC window + particle effects + Prontera Christmas overlay.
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
    { id: "xmas", name: "聖誕時裝", wing: "#ff788c", wing2: "#ffdce1", particle: "snow", desc: "雪花＋兔仔" },
    { id: "broken-white", name: "白破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "broken-blue", name: "藍破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "broken-gold", name: "金破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "broken-green", name: "綠破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "broken-pink", name: "粉破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "broken-red", name: "紅破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-angel", name: "天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-butterfly", name: "蝴蝶翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-demon", name: "惡魔翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-fallen", name: "墮落翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-niflheim", name: "冥界翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-satan", name: "撒旦翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-shaman", name: "薩滿翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-vengeance", name: "復仇翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" },
    { id: "wing-vindicated", name: "平反翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: "sparkle-gold", desc: "Camilla 翅膀" }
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

  // ---------- DOM: costume section inside Stylist NPC window ----------
  var canvas = document.createElement("canvas");
  canvas.id = "costume-fx";
  var section = document.createElement("div");
  section.id = "costume-section";
  section.innerHTML =
    '<div class="costume-head"><b>時裝造型</b></div>' +
    '<p class="costume-note">女性角色適用。揀完特效即時生效；角色外觀要重新進入大廳／戰鬥（或切換角色）先會換上。</p>' +
    '<div class="costume-grid"></div>';
  function mount() {
    document.body.appendChild(canvas);
    var host = document.querySelector("#stylist .form-col");
    if (host) host.appendChild(section);
    var grid = section.querySelector(".costume-grid");
    COSTUMES.forEach(function (c) {
      var item = document.createElement("button");
      item.type = "button"; item.className = "costume-item"; item.dataset.id = c.id;
      var cv;
      if (c.id === "none") {
        cv = document.createElement("canvas"); cv.width = 96; cv.height = 96;
        drawPreview(cv.getContext("2d"), c);
      } else {
        cv = document.createElement("img");
        cv.src = "assets/costume-preview-" + c.id + ".png";
        cv.alt = c.name; cv.loading = "lazy";
      }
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
    refreshSelection(); resize(); requestAnimationFrame(frame);
  }
  function refreshSelection() {
    var id = current();
    section.querySelectorAll(".costume-item").forEach(function (el) {
      el.classList.toggle("on", el.dataset.id === id);
    });
  }

  // Original detailed chibi preview: layered feather wings, halo, dress folds.
  function drawPreview(ctx, c) {
    ctx.clearRect(0, 0, 96, 96);
    var bg = ctx.createLinearGradient(0, 0, 0, 96);
    bg.addColorStop(0, "#eef4ff"); bg.addColorStop(1, "#fff7e8");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 96, 96);
    if (c.id === "none") {
      ctx.fillStyle = "#8a93a8"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("原外觀", 48, 52); return;
    }
    var cx = 48, cy = 48;
    // soft shadow
    ctx.fillStyle = "rgba(90,80,120,.18)";
    ctx.beginPath(); ctx.ellipse(cx, 86, 22, 5, 0, 0, 7); ctx.fill();
    // layered feather wings (3 rows, gradient + outline + feather lines)
    [-1, 1].forEach(function (side) {
      for (var row = 0; row < 3; row++) {
        for (var i = 0; i < 5; i++) {
          var ang = (-52 + i * 22 + row * 7) * Math.PI / 180;
          var len = 40 - row * 7 - i * 1.5;
          var x0 = cx + side * 5, y0 = cy - 8 + row * 7;
          var x1 = cx + side * Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len * 0.85;
          var grad = ctx.createLinearGradient(x0, y0, x1, y1);
          grad.addColorStop(0, c.wing2); grad.addColorStop(1, c.wing);
          ctx.fillStyle = grad;
          ctx.strokeStyle = "rgba(70,60,110,.35)"; ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.quadraticCurveTo(cx + side * len * 0.55, y0 + Math.sin(ang) * len * 0.5 - 7, x1, y1);
          ctx.quadraticCurveTo(cx + side * len * 0.5, y0 + 9, x0, y0 + 6);
          ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255,.45)";
          ctx.beginPath(); ctx.moveTo(x0, y0 + 2);
          ctx.quadraticCurveTo(cx + side * len * 0.5, y0 + Math.sin(ang) * len * 0.45, x1 - side * 3, y1 + 1);
          ctx.stroke();
        }
      }
    });
    // halo
    if (c.id !== "xmas") {
      ctx.strokeStyle = "#ffd76a"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(cx, cy - 36, 11, 3.6, 0, 0, 7); ctx.stroke();
      ctx.strokeStyle = "rgba(255,215,106,.45)"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.ellipse(cx, cy - 36, 11, 3.6, 0, 0, 7); ctx.stroke();
    }
    // dress with folds + trim
    var dress = c.id === "xmas" ? "#d62837" : "#fff6e8";
    var dg = ctx.createLinearGradient(cx - 14, cy, cx + 14, cy);
    dg.addColorStop(0, dress); dg.addColorStop(0.5, "#ffffff"); dg.addColorStop(1, dress);
    ctx.fillStyle = dg;
    ctx.beginPath(); ctx.moveTo(cx - 7, cy - 10); ctx.lineTo(cx + 7, cy - 10);
    ctx.lineTo(cx + 15, cy + 32); ctx.quadraticCurveTo(cx, cy + 36, cx - 15, cy + 32);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(180,140,90,.5)"; ctx.lineWidth = 0.9;
    [-8, -3, 3, 8].forEach(function (dx) {
      ctx.beginPath(); ctx.moveTo(cx + dx * 0.4, cy - 2);
      ctx.quadraticCurveTo(cx + dx, cy + 14, cx + dx * 1.5, cy + 31); ctx.stroke();
    });
    ctx.fillStyle = "#e8b45a"; ctx.fillRect(cx - 8, cy + 1, 16, 3.4);
    ctx.fillStyle = c.wing; ctx.beginPath(); ctx.arc(cx, cy + 2.7, 2.6, 0, 7); ctx.fill();
    // arms
    ctx.strokeStyle = "#ffe3c8"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx - 7, cy - 6); ctx.lineTo(cx - 13, cy + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 7, cy - 6); ctx.lineTo(cx + 13, cy + 8); ctx.stroke();
    // hair back + head + face
    var hair = c.id === "xmas" ? "#ff8fb0" : "#f4f1ea";
    ctx.fillStyle = hair;
    ctx.beginPath(); ctx.arc(cx, cy - 22, 13.5, 0, 7); ctx.fill();
    ctx.fillRect(cx - 13.5, cy - 22, 5.5, 27); ctx.fillRect(cx + 8, cy - 22, 5.5, 27);
    ctx.fillStyle = "rgba(0,0,0,.08)";
    ctx.fillRect(cx - 13.5, cy - 22, 2, 27); ctx.fillRect(cx + 11.5, cy - 22, 2, 27);
    ctx.fillStyle = "#ffe3c8"; ctx.beginPath(); ctx.arc(cx, cy - 19, 8.6, 0, 7); ctx.fill();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(cx, cy - 24, 9.4, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#333";
    ctx.beginPath(); ctx.ellipse(cx - 3.4, cy - 19, 1.3, 2.1, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 3.4, cy - 19, 1.3, 2.1, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.arc(cx - 3.8, cy - 19.8, 0.55, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 3, cy - 19.8, 0.55, 0, 7); ctx.fill();
    ctx.fillStyle = "rgba(255,140,160,.55)";
    ctx.beginPath(); ctx.ellipse(cx - 6, cy - 15.5, 2.2, 1.3, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 6, cy - 15.5, 2.2, 1.3, 0, 0, 7); ctx.fill();
    // sparkles around
    ctx.fillStyle = c.id === "angel-black" ? "#b49aff" : "#ffd76a";
    [[14,20],[82,16],[18,64],[80,60],[48,8]].forEach(function (pt, i) {
      var r = 3 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(pt[0], pt[1] - r); ctx.quadraticCurveTo(pt[0], pt[1], pt[0] + r, pt[1]);
      ctx.quadraticCurveTo(pt[0], pt[1], pt[0], pt[1] + r);
      ctx.quadraticCurveTo(pt[0], pt[1], pt[0] - r, pt[1]);
      ctx.quadraticCurveTo(pt[0], pt[1], pt[0], pt[1] - r); ctx.fill();
    });
    if (c.id === "xmas") {
      ctx.fillStyle = "#d62837"; ctx.beginPath(); ctx.arc(cx, cy - 31, 11.5, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillRect(cx - 11.5, cy - 33, 23, 4.4);
      ctx.beginPath(); ctx.arc(cx + 11, cy - 36, 3.6, 0, 7); ctx.fill();
      // bunny with ears, eyes, bow
      ctx.fillStyle = "#ffcddc";
      ctx.beginPath(); ctx.ellipse(cx - 30, cy + 12, 3, 9, -0.15, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx - 23, cy + 12, 3, 9, 0.15, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 26.5, cy + 27, 7.5, 0, 7); ctx.fill();
      ctx.fillStyle = "#5a2d3a";
      ctx.beginPath(); ctx.arc(cx - 29, cy + 26, 1.1, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 24, cy + 26, 1.1, 0, 7); ctx.fill();
      ctx.fillStyle = "#ff5a7a"; ctx.beginPath(); ctx.arc(cx - 26.5, cy + 19, 2.2, 0, 7); ctx.fill();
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
    if (!el || el.classList.contains("hidden")) return false;
    // Hide effects while any panel/modal is open so they never cover the UI.
    var panels = document.querySelectorAll(".panel:not(.hidden), .modal:not(.hidden), [class*=panel]:not(.hidden)");
    for (var i = 0; i < panels.length; i++) {
      var r = panels[i].getBoundingClientRect();
      if (r.width > window.innerWidth * 0.6 && r.height > window.innerHeight * 0.4) return false;
    }
    return true;
  }
  function resetParticles() { particles = []; }
  function spawn() {
    var c = costume();
    if (!c.particle || particles.length > 110) return;
    // Emit around screen centre, where the player character usually is.
    particles.push({
      x: W / 2 + (Math.random() - 0.5) * 190,
      y: H / 2 + 60 + Math.random() * 30,
      vx: (Math.random() - 0.5) * 14, vy: -(16 + Math.random() * 26),
      r: 4 + Math.random() * 9, life: 0, ttl: 2.2 + Math.random() * 1.6,
      rot: Math.random() * 6.28
    });
  }
  function drawParticle(p, kind, dt) {
    var a = Math.max(0, 1 - p.life / p.ttl);
    ctx.save(); ctx.globalAlpha = a; ctx.shadowBlur = 14; ctx.shadowColor = kind === "bubble" ? "#7fc4ff" : kind === "heart" ? "#ff7fa8" : kind === "sparkle-dark" ? "#9a6aff" : "#ffd76a"; ctx.translate(p.x, p.y); ctx.rotate(p.rot);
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
    // Battle terrain tint for sakura / Christmas stages.
    var stageTheme = "";
    try { stageTheme = localStorage.getItem("ro-stage-theme") || ""; } catch (e) {}
    // The minimap label shows the real map id (xmas_field / sakura_field).
    // Trust it over the click record, which can go stale when a stage is
    // re-entered or the card tap lands on an image with no text.
    if (!lobby && ts - (frame._themeCheck || 0) > 500) {
      frame._themeCheck = ts;
      var pageText = (document.body && document.body.innerText) || "";
      var detected = pageText.indexOf("xmas_field") >= 0 ? "xmas"
        : pageText.indexOf("sakura_field") >= 0 ? "sakura" : "";
      if (detected && detected !== stageTheme) {
        stageTheme = detected;
        try { localStorage.setItem("ro-stage-theme", detected); } catch (e) {}
      }
    }
    if (!lobby && stageTheme) {
      ctx.fillStyle = stageTheme === "sakura" ? "rgba(255,150,195,.20)" : "rgba(210,235,255,.30)";
      ctx.fillRect(0, 0, W, H);
      for (var bi = 0; bi < 70; bi++) {
        var bx = (bi * 149 + time * (24 + bi % 5 * 8)) % (W + 40) - 20;
        var by = (bi * 97 + time * (34 + bi % 4 * 11)) % (H + 30) - 15;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(time + bi);
        ctx.fillStyle = stageTheme === "sakura" ? "rgba(255,180,215,.95)" : "rgba(255,255,255,.95)";
        ctx.beginPath(); ctx.ellipse(0, 0, stageTheme === "sakura" ? 7 : 3.5, stageTheme === "sakura" ? 4 : 3.5, 0.6, 0, 7); ctx.fill(); ctx.restore();
      }
      // Christmas trees only on Christmas stage; sakura gets pink canopies.
      if (stageTheme === "xmas") {
        drawTree(44, H - 150, 0.75, time + 2); drawTree(W - 44, H - 150, 0.75, time + 3);
      } else {
        [[44,H-150],[W-44,H-150]].forEach(function(pos){
          ctx.save(); ctx.translate(pos[0],pos[1]);
          ctx.fillStyle="#6b4226"; ctx.fillRect(-4,-28,8,42);
          ctx.fillStyle="rgba(255,170,205,.95)";
          [[0,-62,34],[-24,-42,26],[24,-42,26],[0,-34,30]].forEach(function(c){ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,7);ctx.fill();});
          ctx.fillStyle="rgba(255,220,235,.95)";
          [[-14,-58,10],[16,-66,9],[4,-40,11]].forEach(function(c){ctx.beginPath();ctx.arc(c[0],c[1],c[2],0,7);ctx.fill();});
          ctx.restore();
        });
      }
    }
    if (lobby) {
      // Christmas Prontera: icy tint + snow ground so the whole lobby
      // reads as a Christmas map, not just corner decorations.
      ctx.fillStyle = "rgba(200,230,255,.22)"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.beginPath(); ctx.ellipse(W/2, H+30, W*0.75, 90, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.35)";
      [[60,H-70,70],[W-60,H-70,70],[W/2,H-26,120]].forEach(function(e){ctx.beginPath();ctx.ellipse(e[0],e[1],e[2],22,0,0,7);ctx.fill();});
      drawGarland(time);
      // Wreaths + gift boxes
      [[70,120],[W-70,120]].forEach(function(pos){
        ctx.save(); ctx.translate(pos[0],pos[1]);
        ctx.strokeStyle="#2e7d46"; ctx.lineWidth=10;
        ctx.beginPath(); ctx.arc(0,0,22,0,7); ctx.stroke();
        ctx.fillStyle="#ff5a5a";
        for(var wi=0;wi<8;wi++){var wa=wi/8*6.28;ctx.beginPath();ctx.arc(Math.cos(wa)*22,Math.sin(wa)*22,3.4,0,7);ctx.fill();}
        ctx.fillStyle="#ffd76a"; ctx.beginPath(); ctx.arc(0,24,5,0,7); ctx.fill();
        ctx.restore();
      });
      [[150,H-64,"#d62837"],[W-150,H-64,"#2e7d46"],[196,H-48,"#3a6fd8"]].forEach(function(g){
        ctx.save(); ctx.translate(g[0],g[1]);
        ctx.fillStyle=g[2]; ctx.fillRect(-16,-14,32,28);
        ctx.fillStyle="#ffd76a"; ctx.fillRect(-3,-14,6,28); ctx.fillRect(-16,-3,32,6);
        ctx.restore();
      });
      // Trees + porings in bottom corners, clear of centre controls.
      drawTree(52, H - 118, 1.05, time);
      drawTree(W - 52, H - 118, 1.05, time + 1.3);
      drawPoring(112, H - 52, 1, true);
      drawPoring(W - 112, H - 52, 1.15, false);
      drawPoring(W - 168, H - 40, 0.75, true);
      // Snowfall (capped for mobile performance).
      while (snow.length < 70) snow.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, v: 22 + Math.random() * 38, ph: Math.random() * 6.28 });
      // sakura petals drifting in lobby
      for (var pi = 0; pi < 0; pi++) {
        var px = (pi * 137 + time * (18 + pi % 5 * 6)) % (W + 40) - 20;
        var py = (pi * 89 + time * (26 + pi % 4 * 9)) % (H + 30) - 15;
        ctx.save(); ctx.translate(px, py); ctx.rotate(time + pi);
        ctx.fillStyle = "rgba(255,170,205,.85)";
        ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.4, 0.6, 0, 7); ctx.fill(); ctx.restore();
      }
      ctx.fillStyle = "rgba(255,255,255,.9)";
      snow.forEach(function (f) {
        f.y += f.v * dt; f.x += Math.sin(time + f.ph) * 12 * dt;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
      });
    }
    // Costume particles (lobby + battle; centre of screen).
    if (costume().particle) { spawn(); if (Math.random() < 0.8) spawn(); if (Math.random() < 0.45) spawn(); }
    var kind = costume().particle;
    if (kind) {
      var auraCol = kind === "bubble" ? "127,196,255" : kind === "heart" ? "255,127,168" : kind === "sparkle-dark" ? "154,106,255" : kind === "snow" ? "190,230,255" : "255,215,106";
      for (var ring = 0; ring < 2; ring++) {
        var rr = 74 + ring * 26 + Math.sin(time * 3 + ring * 2) * 7;
        ctx.save(); ctx.strokeStyle = "rgba(" + auraCol + "," + (0.55 - ring * 0.2) + ")";
        ctx.lineWidth = 3 - ring; ctx.shadowBlur = 16; ctx.shadowColor = "rgba(" + auraCol + ",.9)";
        ctx.beginPath(); ctx.ellipse(W / 2, H / 2 + 74, rr, rr * 0.32, 0, 0, 7); ctx.stroke(); ctx.restore();
      }
      var glow = ctx.createRadialGradient(W / 2, H / 2 + 10, 8, W / 2, H / 2 + 10, 130);
      glow.addColorStop(0, "rgba(" + auraCol + ",.22)"); glow.addColorStop(1, "rgba(" + auraCol + ",0)");
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(W / 2, H / 2 + 10, 130, 0, 7); ctx.fill();
    }
    particles = particles.filter(function (p) { return p.life < p.ttl; });
    particles.forEach(function (p) {
      p.life += dt; p.x += p.vx * dt + Math.sin(time * 2 + p.rot) * 9 * dt;
      p.y += p.vy * dt; p.rot += dt * 0.7;
      if (kind) drawParticle(p, kind, dt);
    });
  }
  document.addEventListener("click", function (ev) {
    var node = ev.target, txt = "";
    for (var up = 0; node && up < 5; up++, node = node.parentElement) {
      txt = node.textContent || "";
      if (txt.indexOf("櫻花夢幻地圖") >= 0 || txt.indexOf("聖誕雪地地圖") >= 0) break;
    }
    try {
      if (txt.indexOf("櫻花夢幻地圖") >= 0) localStorage.setItem("ro-stage-theme", "sakura");
      else if (txt.indexOf("聖誕雪地地圖") >= 0) localStorage.setItem("ro-stage-theme", "xmas");
      else if (txt.indexOf("普隆德拉原野") >= 0 || txt.indexOf("斐揚") >= 0) localStorage.removeItem("ro-stage-theme");
    } catch (e) {}
  }, true);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

// ---------- Game announcement (today's updates) ----------
(function(){
  var KEY="ro-announce-2026-12-13";
  try{ if(localStorage.getItem(KEY)) return; }catch(e){}
  var box=document.createElement("div");
  box.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(10,15,35,.72);display:flex;align-items:center;justify-content:center;padding:18px";
  box.innerHTML='<div style="background:#fff8ec;border:3px solid #d9a441;border-radius:16px;max-width:520px;width:100%;max-height:86vh;overflow:auto;padding:20px 22px;color:#4a3520;font-family:sans-serif">'
  +'<h2 style="margin:0 0 6px;text-align:center">🎄 遊戲公告</h2>'
  +'<p style="text-align:center;margin:0 0 14px;color:#8a6a3a">2026年12月13日更新</p>'
  +'<h3 style="margin:12px 0 6px">✨ 今日新增</h3><ul style="margin:0;padding-left:20px;line-height:1.7">'
  +'<li>造型師新增 15 款翅膀：6 色破損翼＋天使、蝴蝶、惡魔、墮落、冥界、撒旦、薩滿、復仇、平反翼</li>'
  +'<li>新增地圖：櫻花夢幻地圖、聖誕雪地地圖</li>'
  +'<li>新增地圖：貓島、天空城、櫻花原野、萬聖節普隆德拉</li>'
  +'<li>普隆德拉大廳變成聖誕節地圖：積雪、聖誕樹、花環、禮物盒、彩燈、落雪</li>'
  +'<li>6 套天使／聖誕時裝加入造型師，連粒子特效</li></ul>'
  +'<h3 style="margin:14px 0 6px">🔧 今日修改</h3><ul style="margin:0;padding-left:20px;line-height:1.7">'
  +'<li>開放全部地圖，唔使解鎖</li>'
  +'<li>聖誕、櫻花地圖放喺普隆德拉原野前面</li>'
  +'<li>櫻花同聖誕地圖有專屬粉紅／雪白地形</li>'
  +'<li>聖誕地圖改返落雪，唔再飄櫻花花瓣</li>'
  +'<li>特效唔再擋住介面，開視窗自動隱藏</li>'
  +'<li>造型按鈕移除，時裝改喺造型師 NPC 入面揀</li></ul>'
  +'<button id="ro-announce-ok" style="display:block;margin:18px auto 0;background:#d62837;color:#fff;border:0;border-radius:10px;padding:12px 42px;font-size:17px;font-weight:bold">知道啦，開始玩</button></div>';
  document.body.appendChild(box);
  box.querySelector("#ro-announce-ok").addEventListener("click",function(){
    try{localStorage.setItem(KEY,"1");}catch(e){}
    box.remove();
  });
})();
