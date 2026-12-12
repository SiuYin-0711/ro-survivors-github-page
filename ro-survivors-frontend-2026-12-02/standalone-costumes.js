// Costume picker inside the Stylist NPC window. Original material only, no added effects.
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
    { id: "broken-white", name: "白破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "broken-blue", name: "藍破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "broken-gold", name: "金破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "broken-green", name: "綠破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "broken-pink", name: "粉破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "broken-red", name: "紅破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-angel", name: "天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-butterfly", name: "蝴蝶翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-demon", name: "惡魔翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-fallen", name: "墮落翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-niflheim", name: "冥界翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-satan", name: "撒旦翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-shaman", name: "薩滿翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-vengeance", name: "復仇翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "wing-vindicated", name: "平反翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Camilla 翅膀" },
    { id: "rainbow-wings", name: "彩虹翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "iraciz 頭飾" },
    { id: "flame-scarf-bla", name: "黑火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "iraciz 圍巾" },
    { id: "flame-scarf-blue", name: "藍火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "iraciz 圍巾" },
    { id: "flame-scarf-green", name: "綠火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "iraciz 圍巾" },
    { id: "flame-scarf-pur", name: "紫火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "iraciz 圍巾" },
    { id: "epic-inu-ears", name: "Epic 犬耳", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Thanatos Memory" },
    { id: "epic-neko-ears", name: "Epic 貓耳", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Thanatos Memory" },
    { id: "epic-inu-horns", name: "Epic 犬角", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Thanatos Memory" },
    { id: "epic-neko-horns", name: "Epic 貓角", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Thanatos Memory" },
    { id: "epic-inu-wings", name: "Epic 犬翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Thanatos Memory" },
    { id: "epic-neko-wings", name: "Epic 貓翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Thanatos Memory" },
    { id: "fox-ears", name: "狐耳", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Unmei" },
    { id: "fox-tail", name: "狐尾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Unmei" },
    { id: "mononoke-mask", name: "幽靈公主面具", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Taeko" },
    { id: "dragon-wings-black", name: "黑龍翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "dragon-wings-blue", name: "藍龍翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "dragon-wings-red", name: "紅龍翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "emerald-wings", name: "翡翠翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "lord-angel-wings", name: "大天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "half-angel-wings", name: "半天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "half-demon-wings", name: "半惡魔翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "dark-claw-wings", name: "暗爪翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "yinyang-wings", name: "陰陽翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "feather-ring", name: "羽毛光環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "rose-circle", name: "玫瑰花環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "snowflake-ring", name: "雪花環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "butterfly-ring", name: "蝴蝶環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "candy-ring", name: "糖果環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "music-ring", name: "音樂環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "bunny-hat", name: "兔仔帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "leopard-hat", name: "豹紋帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "mouse-hat", name: "老鼠帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "pig-hat", name: "豬仔帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "imp-hat", name: "小惡魔帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "harlequin-hat", name: "小丑帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "angel-balloon", name: "天使氣球", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "santa-scarf", name: "聖誕圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "pink-scarf", name: "粉紅圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "black-fox-tail", name: "黑狐尾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "demoniac-tail", name: "惡魔尾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "EL Dragon 合集" },
    { id: "job-archbishop", name: "大主教衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-warlock", name: "咒術士衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-sorcerer", name: "元素使衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-wanderer", name: "漫遊者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-ranger", name: "遊俠衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-rune-knight", name: "盧恩騎士衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-royal-guard", name: "皇家衛士衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-guillotine-cross", name: "十字切割者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-mechanic", name: "機械工匠衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-shadow-chaser", name: "魅影追蹤者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-sura", name: "修羅衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-star-emperor", name: "星帝衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-soul-reaper", name: "靈魂掠奪者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-oboro", name: "朧衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-royal-guard-griffon", name: "皇家衛士獅鷲坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-royal-guard-lion", name: "皇家衛士獅子坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-ranger-warg", name: "遊俠座狼坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-ranger-ostrich", name: "遊俠鴕鳥坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-wanderer-ostrich", name: "漫遊者鴕鳥坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-mechanic-boar", name: "機械工匠野豬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-genetic-boar", name: "基因學者野豬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-guillotine-cerberus", name: "十字切割者地獄犬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-shadow-cerberus", name: "魅影追蹤者地獄犬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-archbishop-alpaca", name: "大主教羊駝坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-sura-alpaca", name: "修羅羊駝坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-warlock-fox", name: "咒術士狐狸坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-sorcerer-fox", name: "元素使狐狸坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-rune-knight-dragon", name: "盧恩騎士飛龍坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-rune-knight-lion", name: "盧恩騎士獅子坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-star-emperor-wolf", name: "星帝坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-soul-reaper-wolf", name: "靈魂掠奪者坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" },
    { id: "job-oboro-frog", name: "朧青蛙坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, desc: "Haziel 三轉時裝" }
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
  function resetParticles() { particles = []; }
  function frame(ts) {
    requestAnimationFrame(frame);
    // No added overlay effects (no snow/garland/trees/glow/stars):
    // maps, characters, costumes and effects use original material only.
    ctx.clearRect(0, 0, W, H);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

