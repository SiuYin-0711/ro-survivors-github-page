// Costume picker inside the Stylist NPC window. Original material only, no added effects.
// Original drawings only (canvas), inspired by the player's reference images.
// Costume body/head sprite sheets live in assets/parts/costume-*.{json,png,pal.png}
// and are applied by the loader patch in build/soul_linker-*.js, which reads
// localStorage key "ro-costume-v1". Female characters only; "none" keeps the
// original appearance (including the Frieren female-mage skin).
//
// Two picker sections (時裝 grid, then 翅膀造型 grid below it), INDEPENDENT
// dual slots: clothing and wings can be worn at the same time. State is
// localStorage "ro-costume-v2" = {"clothing":id,"wing":id}; the loader
// patch in build/soul_linker-*.js renders the wing as its own layer
// (parts/costume-<wing>-wingonly.json, extracted from the baked body sheet,
// same frames/actions/anchors as the body so it follows movement exactly)
// behind the clothing body+head pair. Legacy single id in "ro-costume-v1"
// is migrated (wing id -> wing slot, clothing/headgear id -> clothing slot)
// and kept in sync as the primary id for older builds.
// Categories: cat "wing" -> 翅膀造型 grid; "none"/"clothing"/"other"
// (headgear, scarves, tails, rings, mounts are "clothing"/"other") -> 時裝 grid.
(function () {
  "use strict";
  var KEY = "ro-costume-v1";
  var KEY2 = "ro-costume-v2";
  var COSTUMES = [
    { id: "none", name: "無時裝（原外觀）", wing: "#cccccc", wing2: "#eeeeee", particle: null, cat: "none", desc: "保留原本外觀／芙莉蓮" },
    { id: "broken-white", name: "白破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "broken-blue", name: "藍破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "broken-gold", name: "金破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "broken-green", name: "綠破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "broken-pink", name: "粉破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "broken-red", name: "紅破損翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-angel", name: "天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-butterfly", name: "蝴蝶翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-demon", name: "惡魔翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-fallen", name: "墮落翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-niflheim", name: "冥界翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-satan", name: "撒旦翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-shaman", name: "薩滿翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-vengeance", name: "復仇翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "wing-vindicated", name: "平反翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Camilla 翅膀" },
    { id: "rainbow-wings", name: "彩虹翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "iraciz 頭飾" },
    { id: "flame-scarf-bla", name: "黑火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "iraciz 圍巾" },
    { id: "flame-scarf-blue", name: "藍火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "iraciz 圍巾" },
    { id: "flame-scarf-green", name: "綠火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "iraciz 圍巾" },
    { id: "flame-scarf-pur", name: "紫火焰圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "iraciz 圍巾" },
    { id: "epic-inu-ears", name: "Epic 犬耳", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Thanatos Memory" },
    { id: "epic-neko-ears", name: "Epic 貓耳", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Thanatos Memory" },
    { id: "epic-inu-horns", name: "Epic 犬角", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Thanatos Memory" },
    { id: "epic-neko-horns", name: "Epic 貓角", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Thanatos Memory" },
    { id: "epic-inu-wings", name: "Epic 犬翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Thanatos Memory" },
    { id: "epic-neko-wings", name: "Epic 貓翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "Thanatos Memory" },
    { id: "fox-ears", name: "狐耳", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Unmei" },
    { id: "fox-tail", name: "狐尾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Unmei" },
    { id: "mononoke-mask", name: "幽靈公主面具", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "Taeko" },
    { id: "dragon-wings-black", name: "黑龍翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "dragon-wings-blue", name: "藍龍翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "dragon-wings-red", name: "紅龍翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "emerald-wings", name: "翡翠翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "lord-angel-wings", name: "大天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "half-angel-wings", name: "半天使翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "half-demon-wings", name: "半惡魔翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "dark-claw-wings", name: "暗爪翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "yinyang-wings", name: "陰陽翼", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "wing", desc: "EL Dragon 合集" },
    { id: "feather-ring", name: "羽毛光環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "rose-circle", name: "玫瑰花環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "snowflake-ring", name: "雪花環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "butterfly-ring", name: "蝴蝶環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "candy-ring", name: "糖果環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "music-ring", name: "音樂環", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "bunny-hat", name: "兔仔帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "leopard-hat", name: "豹紋帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "mouse-hat", name: "老鼠帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "pig-hat", name: "豬仔帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "imp-hat", name: "小惡魔帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "harlequin-hat", name: "小丑帽", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "angel-balloon", name: "天使氣球", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "santa-scarf", name: "聖誕圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "pink-scarf", name: "粉紅圍巾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "black-fox-tail", name: "黑狐尾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "demoniac-tail", name: "惡魔尾", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "other", desc: "EL Dragon 合集" },
    { id: "job-archbishop", name: "大主教衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-warlock", name: "咒術士衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-sorcerer", name: "元素使衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-wanderer", name: "漫遊者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-ranger", name: "遊俠衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-rune-knight", name: "盧恩騎士衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-royal-guard", name: "皇家衛士衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-guillotine-cross", name: "十字切割者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-mechanic", name: "機械工匠衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-shadow-chaser", name: "魅影追蹤者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-sura", name: "修羅衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-star-emperor", name: "星帝衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-soul-reaper", name: "靈魂掠奪者衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-oboro", name: "朧衫", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-royal-guard-griffon", name: "皇家衛士獅鷲坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-royal-guard-lion", name: "皇家衛士獅子坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-ranger-warg", name: "遊俠座狼坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-ranger-ostrich", name: "遊俠鴕鳥坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-wanderer-ostrich", name: "漫遊者鴕鳥坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-mechanic-boar", name: "機械工匠野豬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-genetic-boar", name: "基因學者野豬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-guillotine-cerberus", name: "十字切割者地獄犬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-shadow-cerberus", name: "魅影追蹤者地獄犬坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-archbishop-alpaca", name: "大主教羊駝坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-sura-alpaca", name: "修羅羊駝坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-warlock-fox", name: "咒術士狐狸坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-sorcerer-fox", name: "元素使狐狸坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-rune-knight-dragon", name: "盧恩騎士飛龍坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-rune-knight-lion", name: "盧恩騎士獅子坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-star-emperor-wolf", name: "星帝坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-soul-reaper-wolf", name: "靈魂掠奪者坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" },
    { id: "job-oboro-frog", name: "朧青蛙坐騎", wing: "#c8a2ff", wing2: "#ffe6ff", particle: null, cat: "clothing", desc: "Haziel 三轉時裝" }
  ];
  function byId(id) {
    return COSTUMES.filter(function (c) { return c.id === id; })[0] || null;
  }
  // Dual-slot state with legacy migration. Unknown/removed ids -> "none".
  function state() {
    var st = { clothing: "none", wing: "none" };
    try {
      var raw = localStorage.getItem(KEY2);
      if (raw) {
        var v = JSON.parse(raw);
        if (v && typeof v === "object") {
          var c = byId(v.clothing), w = byId(v.wing);
          if (c && c.cat !== "wing") st.clothing = c.id;
          if (w && w.cat === "wing") st.wing = w.id;
          return st;
        }
      }
      var old = byId(localStorage.getItem(KEY) || "none");
      if (old && old.cat === "wing") st.wing = old.id;
      else if (old) st.clothing = old.id;
    } catch (e) {}
    return st;
  }
  function save(st) {
    try {
      localStorage.setItem(KEY2, JSON.stringify(st));
      // Keep legacy key as primary id (clothing first) for older builds.
      localStorage.setItem(KEY, st.clothing !== "none" ? st.clothing : st.wing);
    } catch (e) {}
  }
  function current() { return state().clothing; }
  function costume() { return byId(state().clothing); }

  // ---------- DOM: costume section inside Stylist NPC window ----------
  var canvas = document.createElement("canvas");
  canvas.id = "costume-fx";
  // Same format as the 服裝顏色 row: .field labels plus .swatches rows of
  // .ro-btn.swatch thumbnails (36x36, gap 4, selected = .active blue border),
  // anchored immediately after the 服裝顏色 field, before #st-note:
  // 時裝 grid first, 翅膀造型 grid below it. Single selection across both
  // grids (see header comment); each section has its own selected-name line.
  var clothingList = COSTUMES.filter(function (c) { return c.cat !== "wing"; })
    .sort(function (a, b) {
      var rank = { none: 0, clothing: 1, other: 2 };
      return rank[a.cat] - rank[b.cat];
    });
  var wingList = [{ id: "none", name: "無翅膀", cat: "wing", desc: "除低翅膀", particle: null }]
    .concat(COSTUMES.filter(function (c) { return c.cat === "wing"; }));
  var section = document.createElement("div");
  section.id = "costume-section";
  section.innerHTML =
    '<div class="field">時裝（' + clothingList.length + '款）' +
    '<div class="swatches costume-grid"></div>' +
    '<div class="costume-current" data-line="clothing" aria-live="polite"></div></div>' +
    '<div class="field">翅膀造型（' + (wingList.length - 1) + '款）' +
    '<div class="swatches costume-grid wing-grid"></div>' +
    '<div class="costume-current" data-line="wing" aria-live="polite"></div></div>' +
    '<p class="costume-note">時裝同翅膀造型可以同時著，兩邊分開揀；' +
    '揀「無時裝」除低時裝，揀「無翅膀」除低翅膀。' +
    '換衣服只換身體，髮型同髮色照舊；髮型第 84 格係芙莉蓮頭。' +
    '女性角色適用；上面預覽即時顯示，入大廳／戰鬥亦會換上。</p>';
  var gridBuilt = false;
  var preloaded = {};
  function preloadCostume(c) {
    if (!c || c.id === "none" || preloaded[c.id]) return;
    preloaded[c.id] = true;
    var base = "assets/parts/costume-" + c.id + "-";
    // Body sheet for clothing/wings, head sheet for head-only items;
    // fetch json + indexed png + palette into HTTP/SW cache.
    var headItems = ["epic-inu-ears", "epic-neko-ears", "epic-inu-horns",
      "epic-neko-horns", "fox-ears", "mononoke-mask", "bunny-hat",
      "leopard-hat", "mouse-hat", "pig-hat", "imp-hat", "harlequin-hat"];
    var files = headItems.indexOf(c.id) >= 0
      ? ["head.json", "head.png", "head.pal.png"]
      : ["body.json", "body.png", "body.pal.png"];
    // Decode the sheet itself (not just HTTP cache) via the loader hook,
    // so the preview swaps instantly on tap instead of blank/lag.
    try { if (window.__roPreloadCostume) window.__roPreloadCostume(c.id); } catch (e) {}
    files.forEach(function (suffix) {
      try { fetch(base + suffix, { priority: "low" }).catch(function () {}); } catch (e) {}
      if (suffix.endsWith(".png") && !suffix.endsWith(".pal.png")) {
        try { var im = new Image(); im.decoding = "async"; im.src = base + suffix; if (im.decode) im.decode().catch(function () {}); } catch (e) {}
      }
    });
  }
  function place() {
    var cloth = document.querySelector("#stylist #st-clothcolors");
    var clothField = cloth ? cloth.closest(".field") : null;
    if (clothField && clothField.parentNode) {
      if (section.parentNode !== clothField.parentNode ||
          section.previousElementSibling !== clothField) {
        clothField.parentNode.insertBefore(section, clothField.nextSibling);
      }
      return;
    }
    var host = document.querySelector("#stylist .form-col");
    if (host && section.parentNode !== host) host.appendChild(section);
  }
  function mount() {
    if (!canvas.parentNode) document.body.appendChild(canvas);
    place();
    if (!gridBuilt) {
      gridBuilt = true;
      var grids = {
        clothing: section.querySelector(".costume-grid:not(.wing-grid)"),
        wing: section.querySelector(".wing-grid")
      };
      clothingList.concat(wingList).forEach(function (c) {
        var item = document.createElement("button");
        item.type = "button";
        item.className = "ro-btn swatch costume-item";
        item.dataset.id = c.id;
        item.title = c.name + "（" + c.desc + "）";
        item.setAttribute("aria-label", c.name);
        var cv;
        if (c.id === "none") {
          cv = document.createElement("canvas"); cv.width = 96; cv.height = 96;
          drawPreview(cv.getContext("2d"), c);
        } else {
          cv = document.createElement("img");
          cv.src = "assets/costume-preview-" + c.id + ".png";
          cv.alt = ""; cv.loading = "lazy"; cv.decoding = "async";
        }
        item.appendChild(cv);
        item.dataset.slot = c.cat === "wing" ? "wing" : "clothing";
        // Preload the sheet on touch/hover so the top preview updates
        // instantly on tap instead of waiting for fetch+decode.
        item.addEventListener("pointerdown", function () { preloadCostume(c); });
        item.addEventListener("mouseenter", function () { preloadCostume(c); });
        item.addEventListener("click", function () {
          var st = state();
          st[c.cat === "wing" ? "wing" : "clothing"] = c.id;
          save(st);
          refreshSelection(); resetParticles();
          // Tell the stylist window to re-render its top preview now
          // (main bundle listens for this; previously the preview only
          // refreshed on hairstyle/cloth changes or reopening).
          try { window.dispatchEvent(new CustomEvent("ro-costume-changed")); } catch (e) {}
        });
        grids[c.cat === "wing" ? "wing" : "clothing"].appendChild(item);
      });
    }
    refreshSelection();
    preloadCostume(byId(state().clothing)); preloadCostume(byId(state().wing));
    // No FX overlay loop: a full-screen canvas cleared every frame at
    // devicePixelRatio wasted GPU/memory on iPhone (stage crash risk).
    canvas.width = 0; canvas.height = 0; canvas.style.display = "none";
    // Re-anchor (never duplicate) if the stylist window re-renders, and
    // re-sync the selected thumbnail when it is reopened.
    var stylist = document.querySelector("#stylist");
    if (stylist && window.MutationObserver && !mount.observing) {
      mount.observing = true;
      var queued = false;
      new MutationObserver(function () {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () {
          queued = false;
          place(); refreshSelection();
        });
      }).observe(stylist, { childList: true, subtree: true,
                             attributes: true, attributeFilter: ["class"] });
    }
  }
  function refreshSelection() {
    var st = state();
    // Independent slots: one .active border in EACH grid.
    section.querySelectorAll(".costume-item").forEach(function (el) {
      var on = el.dataset.id === st[el.dataset.slot || "clothing"];
      el.classList.toggle("on", on);
      el.classList.toggle("active", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var lines = {
      clothing: section.querySelector('[data-line="clothing"]'),
      wing: section.querySelector('[data-line="wing"]')
    };
    var c = byId(st.clothing), w = byId(st.wing);
    var texts = {
      clothing: "已選：" + (c ? c.name + "（" + c.desc + "）" : "無時裝（原外觀）"),
      wing: "已選：" + (w ? w.name + "（" + w.desc + "）" : "無翅膀")
    };
    ["clothing", "wing"].forEach(function (k) {
      if (lines[k] && lines[k].textContent !== texts[k]) {
        lines[k].textContent = texts[k];
      }
    });
  }

  // Original detailed chibi preview: layered feather wings, halo, dress folds.
  function drawPreview(ctx, c) {
    ctx.clearRect(0, 0, 96, 96);
    var bg = ctx.createLinearGradient(0, 0, 0, 96);
    bg.addColorStop(0, "#eef4ff"); bg.addColorStop(1, "#fff7e8");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 96, 96);
    if (c.id === "none") {
      ctx.fillStyle = "#8a93a8"; ctx.font = "bold 46px sans-serif"; ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("無", 48, 50); return;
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
    // No added overlay effects (no snow/garland/trees/glow/stars):
    // maps, characters, costumes and effects use original material only.
    // Intentionally no requestAnimationFrame loop (iOS memory/GPU).
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

