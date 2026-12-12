// Local mailbox gift: red Relic gear (quality 5, tier 3) delivered to the
// Prontera Mail Carrier window. The upstream mail system is account/server
// only, so this standalone fork keeps the letter locally: claiming appends
// the gear to the account stash (ro-survivors.account.v1 inventory) and
// reloads once so the game re-reads the save. Existing save fields are
// preserved; nothing is cleared. Deterministic uids prevent duplicates.
(function () {
  "use strict";
  var ACCOUNT_KEY = "ro-survivors.account.v1";
  var CLAIMED_KEY = "ro-relic-mail-v1";
  var LETTER_ID = "relic-gift-2026-12-13";

  // Relic = quality 5 (red #e0394f), above Legendary. Tier 3, ilvl 50,
  // two empty jewel sockets, affixes rolled like a tier-3 relic drop:
  // two primary stats (+3 each), one offence affix, one defence affix,
  // plus +15% basic-attack damage.
  function affixes(p1, p2, offence, defence) {
    return [
      { stat: p1, value: 3 },
      { stat: p2, value: 3 },
      offence,
      defence,
      { stat: "basic", value: 0.15 },
    ];
  }
  var CRIT = { stat: "crit", value: 0.03 };
  var AREA = { stat: "area", value: 0.03 };
  var CD = { stat: "cd", value: 0.03 };
  var HP = { stat: "hp", value: 15 };
  var ARMOR = { stat: "armor", value: 1.2 };
  var FLEE = { stat: "flee", value: 0.03 };

  var GEAR = [
    { itemId: 1138, name: "聖物單手劍", slot: "武器（劍士）", cards: 0, affixes: affixes("str", "vit", CRIT, HP) },
    { itemId: 1613, name: "聖物法杖", slot: "武器（法師／服事）", cards: 0, affixes: affixes("int", "dex", CD, HP) },
    { itemId: 1734, name: "聖物弓", slot: "武器（弓箭手）", cards: 0, affixes: affixes("dex", "agi", CRIT, FLEE) },
    { itemId: 1265, name: "聖物短劍", slot: "武器（盜賊）", cards: 0, affixes: affixes("agi", "luk", CRIT, FLEE) },
    { itemId: 5038, name: "聖物頭飾（上段）", slot: "頭上段", cards: 0, affixes: affixes("int", "luk", AREA, HP) },
    { itemId: 2212, name: "聖物頭飾（中段）", slot: "頭中段", cards: 0, affixes: affixes("dex", "luk", CRIT, FLEE) },
    { itemId: 2297, name: "聖物頭飾（下段）", slot: "頭下段", cards: 0, affixes: affixes("vit", "str", AREA, ARMOR) },
    { itemId: 2115, name: "聖物盾牌", slot: "盾牌", cards: 1, affixes: affixes("vit", "str", AREA, ARMOR) },
    { itemId: 2311, name: "聖物護甲", slot: "護甲", cards: 1, affixes: affixes("vit", "agi", AREA, HP) },
    { itemId: 2515, name: "聖物披肩", slot: "披肩", cards: 1, affixes: affixes("agi", "vit", CD, FLEE) },
    { itemId: 2418, name: "聖物鞋子", slot: "鞋子", cards: 0, affixes: affixes("agi", "dex", CD, HP) },
    { itemId: 2614, name: "聖物飾品", slot: "飾品", cards: 0, affixes: affixes("luk", "int", CRIT, HP) },
  ];

  function uid(itemId) { return "relic-mail-20261213-" + itemId; }

  function claimed() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAIMED_KEY) || "null");
      return !!(v && v[LETTER_ID]);
    } catch (e) { return false; }
  }

  function makeGear(g) {
    return {
      uid: uid(g.itemId),
      itemId: g.itemId,
      cards: Array.from({ length: g.cards }, function () { return null; }),
      quality: 5,
      affixes: g.affixes,
      ilvl: 50,
      tier: 3,
      jewels: [null, null],
      isNew: true,
    };
  }

  // Append the gift to the account stash, preserving every existing field.
  // Returns how many pieces were added (0 if already claimed / present).
  function claim() {
    if (claimed()) return 0;
    var stash = null;
    try { stash = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "null"); } catch (e) {}
    if (!stash || typeof stash !== "object" || Array.isArray(stash)) {
      stash = { inventory: [], cards: {}, kafra: 0, materials: {}, unlocks: [] };
    }
    if (!Array.isArray(stash.inventory)) stash.inventory = [];
    var have = {};
    stash.inventory.forEach(function (it) { if (it && it.uid) have[it.uid] = true; });
    var added = 0;
    GEAR.forEach(function (g) {
      if (!have[uid(g.itemId)]) { stash.inventory.push(makeGear(g)); added++; }
    });
    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(stash));
    var marks = {};
    try { marks = JSON.parse(localStorage.getItem(CLAIMED_KEY) || "{}") || {}; } catch (e) {}
    marks[LETTER_ID] = { at: new Date().toISOString(), added: added };
    localStorage.setItem(CLAIMED_KEY, JSON.stringify(marks));
    return added;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function mount() {
    var host = document.querySelector("#mailbox .mb-body-wrap");
    if (!host || document.getElementById("relic-mail")) return;
    var box = el("div", "relic-mail");
    box.id = "relic-mail";
    box.style.cssText = "border:2px solid #e0394f;border-radius:10px;padding:10px;margin-top:10px;background:rgba(224,57,79,.08)";
    var head = el("div", "", "✉ 紅色聖物裝備禮物");
    head.style.cssText = "font-weight:900;color:#e0394f;font-size:16px";
    box.appendChild(head);
    box.appendChild(el("p", "", claimed()
      ? "已領取，紅色聖物裝備已經喺背包入面。"
      : "郵差送來一套紅色聖物裝備（品質：聖物，高於傳說；第 3 階，兩個寶石孔），共 " + GEAR.length + " 件。領取後會重新載入一次，裝備就會出現喺背包。"));
    var grid = el("div", "");
    grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(72px,1fr));gap:8px;margin:8px 0";
    GEAR.forEach(function (g) {
      var cell = el("div", "");
      cell.style.cssText = "text-align:center;font-size:11px;line-height:1.3";
      var img = document.createElement("img");
      img.src = "assets/items/" + g.itemId + ".png";
      img.alt = g.name;
      img.style.cssText = "width:44px;height:44px;image-rendering:pixelated;border:2px solid #e0394f;border-radius:8px;background:#fff";
      cell.appendChild(img);
      cell.appendChild(el("div", "", g.name));
      cell.appendChild(el("div", "", g.slot));
      grid.appendChild(cell);
    });
    box.appendChild(grid);
    if (!claimed()) {
      var btn = el("button", "ro-btn primary", "領取紅色聖物裝備");
      btn.type = "button";
      btn.addEventListener("click", function () {
        btn.disabled = true;
        try {
          var added = claim();
          btn.textContent = added ? "已領取 " + added + " 件，重新載入中…" : "已經領取過";
          setTimeout(function () { location.reload(); }, 600);
        } catch (e) {
          btn.disabled = false;
          btn.textContent = "領取失敗，再試一次";
        }
      });
      box.appendChild(btn);
    }
    host.appendChild(box);

    if (!claimed() && !sessionStorage.getItem("ro-relic-mail-notice")) {
      sessionStorage.setItem("ro-relic-mail-notice", "1");
      var toast = el("div", "", "✉ 郵箱有紅色聖物裝備禮物，去普隆德拉廣場搵郵差領取");
      toast.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:9999;background:#e0394f;color:#fff;font-weight:800;padding:10px 16px;border-radius:999px;box-shadow:0 4px 16px rgba(0,0,0,.35);max-width:92vw;text-align:center";
      document.body.appendChild(toast);
      setTimeout(function () { toast.remove(); }, 6000);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
  // Exposed for local verification only.
  window.__relicMail = { GEAR: GEAR, claim: claim, claimed: claimed, makeGear: makeGear };
})();
