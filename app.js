/* ============================================================
   にほんちず探検隊！ アプリ本体 (app.js)
   - 画面遷移／ホーム
   - ちずパズル（ドラッグ＆ドロップ＋タップ操作）
   - クイズ（シルエット・地図ピン・雨温図の描画を含む）
   - シール獲得・シール帳・豆知識モーダル
   - 効果音（Web Audio API）／localStorage 保存
   ============================================================ */
(() => {
"use strict";

/* ---------------- ユーティリティ ---------------- */
const $ = (id) => document.getElementById(id);
const SVGNS = "http://www.w3.org/2000/svg";

function svgEl(tag, attrs) {
  const el = document.createElementNS(SVGNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function starsText(n) { return "★".repeat(n) + "☆".repeat(3 - n); }

/* ---------------- データの索引 ---------------- */
const PREF_BY_ID = {};
PREFECTURES.forEach(p => { PREF_BY_ID[p.id] = p; });
const REGION_BY_ID = {};
REGIONS.forEach(r => { REGION_BY_ID[r.id] = r; });
const ALL_SETS = QUIZ_SETS_1.concat(QUIZ_SETS_2);
const SET_BY_ID = {};
ALL_SETS.forEach(s => { SET_BY_ID[s.id] = s; });
const STICKER_BY_ID = {};
STICKERS.forEach(s => { STICKER_BY_ID[s.id] = s; });
const GENRE_LABEL = {
  pref: "都道府県・形クイズ",
  terrain: "地形クイズ",
  climate: "気候クイズ",
  farm: "農産物・特産物クイズ"
};
const GENRE_ICON = { pref: "🧩", terrain: "⛰️", climate: "🌦️", farm: "🍎" };
const KIND_LABEL = { food: "特産品", place: "名所・文化", nature: "自然・地形" };

/* ---------------- セーブデータ ---------------- */
const SAVE_KEY = "nihon-chizu-tankentai-v1";
function defaultSave() { return { sound: true, stages: {}, sets: {}, stickers: [] }; }
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const d = JSON.parse(raw);
    const base = defaultSave();
    return {
      sound: typeof d.sound === "boolean" ? d.sound : true,
      stages: d.stages || base.stages,
      sets: d.sets || base.sets,
      stickers: Array.isArray(d.stickers) ? d.stickers.filter(id => STICKER_BY_ID[id]) : []
    };
  } catch (e) { return defaultSave(); }
}
let save = loadSave();
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* 保存できない環境では無視 */ }
}

/* ---------------- 効果音（Web Audio API） ---------------- */
let actx = null;
function tone(freq, delay, dur, type, vol) {
  if (!save.sound) return;
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const t = actx.currentTime + (delay || 0);
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.14, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.05);
  } catch (e) { /* 音が出ない環境では無視 */ }
}
const SOUND = {
  click:   () => tone(660, 0, 0.08, "sine", 0.07),
  correct: () => { tone(523.25, 0, 0.12); tone(783.99, 0.1, 0.2); },
  wrong:   () => { tone(196, 0, 0.18, "sawtooth", 0.05); tone(147, 0.05, 0.24, "sawtooth", 0.05); },
  get:     () => { tone(659.25, 0, 0.1); tone(880, 0.09, 0.12); tone(1318.5, 0.18, 0.24); },
  clear:   () => { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.22)); }
};
function updateSoundBtn() {
  const b = $("btn-sound");
  b.textContent = save.sound ? "🔊" : "🔇";
  b.classList.toggle("sound-off", !save.sound);
}

/* ---------------- 画面遷移 ---------------- */
const SCREEN_IDS = {
  home: "screen-home", stages: "screen-stages", sets: "screen-sets",
  puzzle: "screen-puzzle", quiz: "screen-quiz", result: "screen-result",
  stickers: "screen-stickers"
};
function showScreen(name) {
  Object.keys(SCREEN_IDS).forEach(k => {
    $(SCREEN_IDS[k]).classList.toggle("active", k === name);
  });
  window.scrollTo(0, 0);
  if (name === "home") renderHome();
}

/* ---------------- ホーム ---------------- */
function clearedCount(map) { return Object.keys(map).length; }
function renderHome() {
  const n = save.stickers.length;
  $("sticker-count").textContent = n;
  $("home-progress-text").textContent = n + " / " + STICKERS.length + " まい";
  $("home-progress-fill").style.width = (STICKERS.length ? (n / STICKERS.length * 100) : 0) + "%";
  const quizCleared = clearedCount(save.sets);
  $("home-quiz-progress").textContent = "クイズ： " + quizCleared + " / " + ALL_SETS.length + " セット クリア";
  $("status-puzzle").textContent = "ステージ " + clearedCount(save.stages) + " / " + STAGES.length + " クリア";
  ["pref", "terrain", "climate", "farm"].forEach(g => {
    const sets = ALL_SETS.filter(s => s.genre === g);
    const done = sets.filter(s => save.sets[s.id]).length;
    $("status-" + g).textContent = done + " / " + sets.length + " セット クリア";
  });
  $("status-stickers").textContent = "シール " + n + " まい";
}
function updateHeaderCount() { $("sticker-count").textContent = save.stickers.length; }

/* ---------------- シール獲得 ---------------- */
/* regions: 対象地方IDの配列 / preferRare: レアを優先するか */
function pickSticker(regions, preferRare) {
  const owned = new Set(save.stickers);
  const inRegions = STICKERS.filter(s => regions.includes(PREF_BY_ID[s.pref].region) && !owned.has(s.id));
  let pool = inRegions;
  if (preferRare) {
    const rares = inRegions.filter(s => s.rare);
    if (rares.length) pool = rares;
  }
  if (!pool.length) pool = STICKERS.filter(s => !owned.has(s.id) && (!preferRare || s.rare));
  if (!pool.length) pool = STICKERS.filter(s => !owned.has(s.id));
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
function grantStickers(regions, perfect) {
  const got = [];
  const first = pickSticker(regions, false);
  if (first) { save.stickers.push(first.id); got.push(first); }
  if (perfect) {
    const rare = pickSticker(regions, true);
    if (rare && !got.includes(rare)) { save.stickers.push(rare.id); got.push(rare); }
  }
  if (got.length) {
    persist(); updateHeaderCount();
    SOUND.get();
    showToast(got[0], got.length);
  }
  return got;
}
let toastTimer = null;
function showToast(sticker, count) {
  const t = $("sticker-toast");
  $("toast-icon").textContent = sticker.emoji;
  $("toast-text").textContent = count > 1
    ? "シールを " + count + " まい ゲット！"
    : "「" + sticker.name + "」シールを ゲット！";
  t.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add("hidden"), 2600);
}

/* ---------------- 結果画面 ---------------- */
let resultCtx = { retry: null, list: null };
function stickerElement(sticker, opts) {
  opts = opts || {};
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sticker" + (sticker.rare ? " rare sparkle" : "") + (opts.locked ? " locked" : "") + (opts.newGet ? " new-get" : "");
  const face = document.createElement("span");
  face.className = "sticker-face";
  const em = document.createElement("span");
  em.className = "sticker-emoji";
  em.textContent = sticker.emoji;
  face.appendChild(em);
  const name = document.createElement("span");
  name.className = "sticker-name";
  name.textContent = opts.locked ? "？？？" : sticker.name;
  const pref = document.createElement("span");
  pref.className = "sticker-pref";
  pref.textContent = PREF_BY_ID[sticker.pref].name;
  btn.appendChild(face); btn.appendChild(name); btn.appendChild(pref);
  if (!opts.locked) btn.addEventListener("click", () => { SOUND.click(); openStickerModal(sticker); });
  return btn;
}
function showResult(o) {
  $("result-emoji").textContent = o.emoji;
  $("result-title").textContent = o.title;
  $("result-stars").textContent = starsText(o.stars);
  $("result-score").textContent = o.scoreText;
  $("result-message").textContent = o.message;
  const wrap = $("result-stickers-wrap");
  const box = $("result-stickers");
  box.innerHTML = "";
  if (o.stickers && o.stickers.length) {
    wrap.classList.remove("hidden");
    o.stickers.forEach(s => box.appendChild(stickerElement(s, { newGet: true })));
  } else {
    wrap.classList.add("hidden");
  }
  resultCtx = { retry: o.onRetry, list: o.onList };
  showScreen("result");
  SOUND.clear();
}

/* ---------------- パズル：ステージ定義 ---------------- */
const STAGES = [
  { id: "stage-japan", kind: "regions", region: null, icon: "🗾", name: "日本地図・地方パズル", sub: "8つの地方を 正しい場所に はめよう" }
];
REGIONS.forEach(r => {
  const prefs = PREFECTURES.filter(p => p.region === r.id);
  STAGES.push({ id: "stage-" + r.id + "-pref", kind: "pref", region: r.id, icon: "🧩",
    name: r.name + "：都道府県パズル", sub: prefs.map(p => p.name).join("・") + " の位置" });
  STAGES.push({ id: "stage-" + r.id + "-capital", kind: "capital", region: r.id, icon: "🏛️",
    name: r.name + "：県庁所在地パズル", sub: "県庁所在地を 正しい都道府県に はめよう" });
  STAGES.push({ id: "stage-" + r.id + "-terrain", kind: "terrain", region: r.id, icon: "⛰️",
    name: r.name + "：地形パズル", sub: "山・川・湖・平野・盆地の名前を ピンに はめよう" });
});
const STAGE_BY_ID = {};
STAGES.forEach(s => { STAGE_BY_ID[s.id] = s; });

/* ---------------- パズル：ステージ選択 ---------------- */
function renderStages() {
  const list = $("stages-list");
  list.innerHTML = "";
  const groups = [{ title: "🌏 全国" , stages: STAGES.filter(s => s.kind === "regions") }]
    .concat(REGIONS.map(r => ({ title: r.name, stages: STAGES.filter(s => s.region === r.id) })));
  groups.forEach(g => {
    const h = document.createElement("h3");
    h.className = "stage-group-title";
    h.textContent = g.title;
    list.appendChild(h);
    g.stages.forEach(st => {
      const rec = save.stages[st.id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stage-item" + (rec ? " cleared" : "");
      const icon = document.createElement("span");
      icon.className = "stage-icon"; icon.textContent = st.icon;
      const main = document.createElement("span");
      main.className = "stage-main";
      const nm = document.createElement("span");
      nm.className = "stage-name"; nm.textContent = st.name;
      const sb = document.createElement("span");
      sb.className = "stage-sub"; sb.textContent = st.sub;
      main.appendChild(nm); main.appendChild(sb);
      const stars = document.createElement("span");
      stars.className = "stage-stars";
      stars.textContent = rec ? starsText(rec.stars) : "☆☆☆";
      btn.appendChild(icon); btn.appendChild(main); btn.appendChild(stars);
      if (rec) {
        const best = document.createElement("span");
        best.className = "stage-best"; best.textContent = "クリア！";
        btn.appendChild(best);
      }
      btn.addEventListener("click", () => { SOUND.click(); startPuzzle(st.id); });
      list.appendChild(btn);
    });
  });
}

/* ---------------- パズル本体 ---------------- */
let pz = null; // { stage, targets: Map, left, mistakes, selected }
let drag = null;
let suppressClick = false;

function puzzleMessage(text) { $("puzzle-message").textContent = text; }
function updatePuzzleProgress() {
  $("puzzle-progress").textContent = pz.left > 0 ? "あと " + pz.left + " こ" : "全部 はまった！";
}

function startPuzzle(stageId) {
  const stage = STAGE_BY_ID[stageId];
  if (!stage) return;
  pz = { stage, targets: new Map(), left: 0, mistakes: 0, selected: null };
  $("puzzle-title").textContent = stage.icon + " " + stage.name;
  const instructions = {
    regions: "地方のピースを、全国地図の 正しい場所に はめよう！",
    pref: "都道府県のピースを、正しい場所に はめよう！",
    capital: "県庁所在地のピースを、正しい都道府県に はめよう！",
    terrain: "地形の名前ピースを、正しいピン（📍）に はめよう！"
  };
  $("puzzle-instruction").textContent = instructions[stage.kind];
  puzzleMessage("");
  const mapBox = $("puzzle-map");
  mapBox.innerHTML = "";
  const svg = svgEl("svg", { width: "100%", role: "img" });
  let pieces = [];
  if (stage.kind === "regions") {
    svg.setAttribute("viewBox", MAP_VIEW.national);
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 920, height: 860, fill: "#e8f6ff" }));
    // 沖縄県の別枠（九州・沖縄地方のピースに含まれることを示す）
    const ok = PREF_BY_ID["okinawa"];
    const okRect = svgEl("rect", { x: ok.x - ok.w / 2, y: ok.y - ok.h / 2, width: ok.w, height: ok.h, rx: 8, fill: REGION_BY_ID["kyushu"].color, opacity: 0.4 });
    svg.appendChild(okRect);
    const okLabel = svgEl("text", { x: ok.x, y: ok.y + 5, "text-anchor": "middle", class: "map-slot-label" });
    okLabel.textContent = "沖縄県";
    svg.appendChild(okLabel);
    REGIONS.forEach(r => {
      const s = REGION_SLOTS[r.id];
      addSlot(svg, r.id, s.x, s.y, s.w, s.h, r.name, r.name);
      pieces.push({ key: r.id, label: r.name });
    });
  } else if (stage.kind === "pref" || stage.kind === "capital") {
    svg.setAttribute("viewBox", MAP_VIEW.regional[stage.region]);
    const vb = MAP_VIEW.regional[stage.region].split(" ").map(Number);
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: vb[2], height: vb[3], fill: "#e8f6ff" }));
    PREFECTURES.filter(p => p.region === stage.region).forEach(p => {
      const pos = REGIONAL_POS[p.id];
      addSlot(svg, p.id, pos.x, pos.y, pos.w, pos.h, p.name, stage.kind === "pref" ? p.name : p.capital);
      pieces.push(stage.kind === "pref"
        ? { key: p.id, label: p.name }
        : { key: p.id, label: p.capital });
    });
  } else if (stage.kind === "terrain") {
    svg.setAttribute("viewBox", MAP_VIEW.regional[stage.region]);
    const vb = MAP_VIEW.regional[stage.region].split(" ").map(Number);
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: vb[2], height: vb[3], fill: "#e8f6ff" }));
    const color = REGION_BY_ID[stage.region].color;
    // 土台として都道府県ブロック（名前つき）を薄く描く
    PREFECTURES.filter(p => p.region === stage.region).forEach(p => {
      const pos = REGIONAL_POS[p.id];
      svg.appendChild(svgEl("rect", { x: pos.x - pos.w / 2, y: pos.y - pos.h / 2, width: pos.w, height: pos.h, rx: 10, fill: color, opacity: 0.2, stroke: color, "stroke-width": 2 }));
      const lb = svgEl("text", { x: pos.x, y: pos.y + 5, "text-anchor": "middle", class: "map-slot-label" });
      lb.textContent = p.name;
      svg.appendChild(lb);
    });
    TERRAIN[stage.region].forEach(t => {
      const hit = svgEl("circle", { cx: t.x, cy: t.y, r: 24, fill: "#000000", "fill-opacity": 0, "data-target": t.id });
      const pin = svgEl("circle", { cx: t.x, cy: t.y, r: 11, class: "map-pin", "data-target": t.id });
      const lb = svgEl("text", { x: t.x + 16, y: t.y + 5, class: "map-slot-label" });
      svg.appendChild(hit); svg.appendChild(pin); svg.appendChild(lb);
      registerTarget(t.id, [hit, pin], lb, t.name, t.name);
      pieces.push({ key: t.id, label: t.name });
    });
  }
  mapBox.appendChild(svg);
  // ピース置き場
  const tray = $("puzzle-tray");
  tray.innerHTML = "";
  shuffle(pieces).forEach(pc => tray.appendChild(makePiece(pc, stage.kind === "terrain")));
  pz.left = pieces.length;
  updatePuzzleProgress();
  showScreen("puzzle");
}

function addSlot(svg, key, cx, cy, w, h, hintText, filledText) {
  const rect = svgEl("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 12, class: "map-slot", "data-target": key });
  const lb = svgEl("text", { x: cx, y: cy + 5, "text-anchor": "middle", class: "map-slot-label" });
  svg.appendChild(rect); svg.appendChild(lb);
  registerTarget(key, [rect], lb, hintText, filledText);
}
function registerTarget(key, els, labelEl, hintText, filledText) {
  pz.targets.set(key, { els, labelEl, hintText, filledText, filled: false });
  els.forEach(el => el.addEventListener("click", () => {
    if (pz && pz.selected) attemptPlace(pz.selected, key);
  }));
}

function makePiece(pc, isTerrain) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "piece" + (isTerrain ? " piece-terrain" : "");
  b.textContent = pc.label;
  b.dataset.key = pc.key;
  b.addEventListener("pointerdown", onPiecePointerDown);
  b.addEventListener("pointermove", onPiecePointerMove);
  b.addEventListener("pointerup", onPiecePointerUp);
  b.addEventListener("pointercancel", onPiecePointerUp);
  b.addEventListener("click", () => {
    if (suppressClick) return;
    toggleSelectPiece(b);
  });
  return b;
}
function selectPiece(b) {
  if (pz.selected) pz.selected.classList.remove("selected");
  pz.selected = b;
  if (b) b.classList.add("selected");
}
function toggleSelectPiece(b) {
  if (!pz) return;
  if (pz.selected === b) selectPiece(null);
  else { selectPiece(b); SOUND.click(); }
}

function onPiecePointerDown(e) {
  drag = { piece: e.currentTarget, id: e.pointerId, sx: e.clientX, sy: e.clientY, active: false, offX: 0, offY: 0 };
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
}
function onPiecePointerMove(e) {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.active) {
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 10) return;
    drag.active = true;
    const r = drag.piece.getBoundingClientRect();
    drag.offX = drag.sx - r.left; drag.offY = drag.sy - r.top;
    const p = drag.piece;
    p.classList.add("dragging");
    p.style.position = "fixed";
    p.style.zIndex = "200";
    p.style.pointerEvents = "none";
    p.style.margin = "0";
    p.style.width = r.width + "px";
    selectPiece(p);
  }
  drag.piece.style.left = (e.clientX - drag.offX) + "px";
  drag.piece.style.top = (e.clientY - drag.offY) + "px";
}
function onPiecePointerUp(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const piece = drag.piece;
  const wasActive = drag.active;
  drag = null;
  suppressClick = true;
  setTimeout(() => { suppressClick = false; }, 350);
  if (wasActive) {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    cleanupDragPiece(piece);
    const slot = el && el.closest ? el.closest("[data-target]") : null;
    if (slot && $("puzzle-map").contains(slot)) attemptPlace(piece, slot.getAttribute("data-target"));
  } else {
    toggleSelectPiece(piece);
  }
}
function cleanupDragPiece(p) {
  p.classList.remove("dragging");
  ["position", "zIndex", "pointerEvents", "margin", "width", "left", "top"].forEach(k => { p.style[k] = ""; });
}

function attemptPlace(piece, targetKey) {
  if (!pz || !piece.isConnected) return;
  const t = pz.targets.get(targetKey);
  if (!t || t.filled) return;
  if (piece.dataset.key === targetKey) {
    t.filled = true;
    t.els.forEach(el => el.classList.add("slot-filled"));
    t.labelEl.textContent = t.filledText;
    piece.remove();
    if (pz.selected === piece) pz.selected = null;
    pz.left--;
    SOUND.correct();
    puzzleMessage("⭕ せいかい！ よくできたね。");
    updatePuzzleProgress();
    if (pz.left === 0) setTimeout(finishPuzzle, 650);
  } else {
    pz.mistakes++;
    SOUND.wrong();
    puzzleMessage("❌ ちがうみたい。もう一度 かんがえてみよう！");
    selectPiece(null);
  }
}

function finishPuzzle() {
  if (!pz) return;
  const stage = pz.stage;
  const mistakes = pz.mistakes;
  const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
  const old = save.stages[stage.id];
  save.stages[stage.id] = { stars: Math.max(old ? old.stars : 0, stars), best: mistakes };
  persist();
  const regions = stage.kind === "regions" ? REGIONS.map(r => r.id) : [stage.region];
  const got = grantStickers(regions, mistakes === 0);
  showResult({
    emoji: mistakes === 0 ? "🌟" : "🎉",
    title: stage.name + " クリア！",
    stars,
    scoreText: mistakes === 0 ? "ミス 0回！ かんぺきに はまった！" : "ミス " + mistakes + "回で クリア！",
    message: mistakes === 0
      ? "一回も まちがえずに できたね。ボーナスの レアシールも チェックしてね。"
      : "よくがんばったね。何度も ちょうせんして、ミス 0回を 目指そう。",
    stickers: got,
    onRetry: () => startPuzzle(stage.id),
    onList: () => { renderStages(); showScreen("stages"); }
  });
  pz = null;
}

/* ---------------- クイズ：セット選択 ---------------- */
function scoreStars(score) { return score >= 10 ? 3 : score >= 8 ? 2 : score >= 6 ? 1 : 0; }
function renderSets(genre) {
  $("sets-title").textContent = GENRE_ICON[genre] + " " + GENRE_LABEL[genre] + "：セットを えらぼう";
  const list = $("sets-list");
  list.innerHTML = "";
  ALL_SETS.filter(s => s.genre === genre).forEach(s => {
    const rec = save.sets[s.id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "stage-item" + (rec ? " cleared" : "");
    const icon = document.createElement("span");
    icon.className = "stage-icon"; icon.textContent = GENRE_ICON[genre];
    const main = document.createElement("span");
    main.className = "stage-main";
    const nm = document.createElement("span");
    nm.className = "stage-name"; nm.textContent = "セット" + s.no + "：" + s.title;
    const sb = document.createElement("span");
    sb.className = "stage-sub"; sb.textContent = rec ? "ベストスコア " + rec.best + " / 10" : "10もんのクイズ";
    main.appendChild(nm); main.appendChild(sb);
    const stars = document.createElement("span");
    stars.className = "stage-stars";
    stars.textContent = rec ? starsText(rec.stars) : "☆☆☆";
    btn.appendChild(icon); btn.appendChild(main); btn.appendChild(stars);
    if (rec) {
      const best = document.createElement("span");
      best.className = "stage-best"; best.textContent = "クリア！";
      btn.appendChild(best);
    }
    btn.addEventListener("click", () => { SOUND.click(); startQuiz(s.id); });
    list.appendChild(btn);
  });
  showScreen("sets");
}

/* ---------------- クイズ本体 ---------------- */
let qz = null; // { set, idx, score, answered }
function startQuiz(setId) {
  const set = SET_BY_ID[setId];
  if (!set) return;
  qz = { set, idx: 0, score: 0, answered: false };
  $("quiz-set-title").textContent = GENRE_ICON[set.genre] + " セット" + set.no + "：" + set.title;
  showScreen("quiz");
  renderQuestion();
}
function renderQuestion() {
  const q = qz.set.questions[qz.idx];
  qz.answered = false;
  $("quiz-counter").textContent = "もんだい " + (qz.idx + 1) + " / " + qz.set.questions.length;
  $("quiz-score").textContent = "⭐ " + qz.score;
  $("quiz-progress-fill").style.width = (qz.idx / qz.set.questions.length * 100) + "%";
  $("quiz-genre-chip").textContent = GENRE_LABEL[qz.set.genre];
  $("quiz-region-chip").textContent = REGION_BY_ID[q.region].name;
  $("quiz-question").textContent = q.q;
  $("quiz-feedback").textContent = "";
  $("quiz-explanation").classList.add("hidden");
  // ビジュアル
  const vis = $("quiz-visual"), inner = $("quiz-visual-inner"),
        canvas = $("climate-canvas"), cap = $("quiz-visual-caption");
  inner.innerHTML = "";
  canvas.classList.add("hidden");
  cap.textContent = "";
  if (!q.visual) {
    vis.classList.add("hidden");
  } else {
    vis.classList.remove("hidden");
    if (q.visual.type === "silhouette") {
      inner.appendChild(silhouetteSVG(q.visual.pref));
      cap.textContent = "都道府県のシルエット（形）";
    } else if (q.visual.type === "terrainPin") {
      inner.appendChild(terrainPinSVG(q.visual.region, q.visual.terrain));
      cap.textContent = REGION_BY_ID[q.visual.region].name + "の地図（ピンの場所を見てね）";
    } else if (q.visual.type === "climate") {
      canvas.classList.remove("hidden");
      drawClimate(q.visual.city);
      cap.textContent = "雨温図：折れ線＝気温（℃）、棒グラフ＝降水量（mm）";
    }
  }
  // 選択肢
  const box = $("quiz-choices");
  box.innerHTML = "";
  q.choices.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "choice-btn";
    b.textContent = c;
    b.addEventListener("click", () => answerQuestion(i, b));
    box.appendChild(b);
  });
}
function answerQuestion(i, btn) {
  if (!qz || qz.answered) return;
  qz.answered = true;
  const q = qz.set.questions[qz.idx];
  const correct = i === q.answer;
  const buttons = Array.from($("quiz-choices").children);
  buttons.forEach((b, bi) => {
    b.disabled = true;
    if (bi === q.answer) b.classList.add("correct");
    else if (bi === i) b.classList.add("wrong");
    else b.classList.add("dim");
  });
  if (correct) {
    qz.score++;
    SOUND.correct();
    $("quiz-feedback").textContent = "⭕ せいかい！";
  } else {
    SOUND.wrong();
    $("quiz-feedback").textContent = "❌ ざんねん… 正解は「" + q.choices[q.answer] + "」";
  }
  $("quiz-score").textContent = "⭐ " + qz.score;
  $("explanation-title").textContent = correct ? "⭕ せいかい！ かいせつ" : "💡 かいせつ";
  $("explanation-text").textContent = q.explanation;
  $("btn-next-question").textContent = qz.idx === qz.set.questions.length - 1 ? "けっかを みる →" : "つぎへ →";
  $("quiz-explanation").classList.remove("hidden");
}
function nextQuestion() {
  if (!qz) return;
  qz.idx++;
  if (qz.idx >= qz.set.questions.length) finishQuiz();
  else renderQuestion();
}
function finishQuiz() {
  const set = qz.set;
  const score = qz.score;
  const stars = scoreStars(score);
  const old = save.sets[set.id];
  save.sets[set.id] = {
    stars: Math.max(old ? old.stars : 0, stars),
    best: Math.max(old ? old.best : 0, score)
  };
  persist();
  const regions = Array.from(new Set(set.questions.map(q => q.region)));
  const got = grantStickers(regions, score === set.questions.length);
  showResult({
    emoji: score === set.questions.length ? "🌟" : score >= 7 ? "🎉" : "💪",
    title: "セット" + set.no + "：" + set.title + " クリア！",
    stars,
    scoreText: set.questions.length + "もん中 " + score + "もん 正解！",
    message: score === set.questions.length
      ? "全問正解！ かんぺきだね。ボーナスのレアシールも見てね。"
      : score >= 7 ? "よくできました！ まちがえた問題の かいせつも 読んでみよう。"
      : "おつかれさま！ かいせつを 読んで、もう一度 ちょうせんしよう。",
    stickers: got,
    onRetry: () => startQuiz(set.id),
    onList: () => renderSets(set.genre)
  });
  qz = null;
}

/* ---------------- ビジュアル描画 ---------------- */
function silhouetteSVG(prefId) {
  const s = SILHOUETTES[prefId];
  const svg = svgEl("svg", { viewBox: "0 0 200 200", width: 220, height: 220, style: "display:block;margin:0 auto" });
  let d = "";
  const polys = s.hole ? s.paths.concat([s.hole]) : s.paths;
  polys.forEach(poly => { d += "M" + poly.map(pt => pt[0] + "," + pt[1]).join(" L") + " Z "; });
  svg.appendChild(svgEl("path", { d, "fill-rule": "evenodd", fill: "#4fc3f7", stroke: "#1565c0", "stroke-width": 3, "stroke-linejoin": "round" }));
  return svg;
}
function regionalBaseSVG(regionId) {
  const svg = svgEl("svg", { viewBox: MAP_VIEW.regional[regionId], width: "100%", style: "display:block" });
  const vb = MAP_VIEW.regional[regionId].split(" ").map(Number);
  svg.appendChild(svgEl("rect", { x: 0, y: 0, width: vb[2], height: vb[3], fill: "#e8f6ff" }));
  const color = REGION_BY_ID[regionId].color;
  PREFECTURES.filter(p => p.region === regionId).forEach(p => {
    const pos = REGIONAL_POS[p.id];
    svg.appendChild(svgEl("rect", { x: pos.x - pos.w / 2, y: pos.y - pos.h / 2, width: pos.w, height: pos.h, rx: 10, fill: color, opacity: 0.2, stroke: color, "stroke-width": 2 }));
    const lb = svgEl("text", { x: pos.x, y: pos.y + 5, "text-anchor": "middle", class: "map-slot-label" });
    lb.textContent = p.name;
    svg.appendChild(lb);
  });
  return svg;
}
function terrainPinSVG(regionId, terrainId) {
  const svg = regionalBaseSVG(regionId);
  const t = (TERRAIN[regionId] || []).find(x => x.id === terrainId);
  if (t) {
    if (t.path && t.shape === "line") {
      svg.appendChild(svgEl("polyline", { points: t.path.map(pt => pt[0] + "," + pt[1]).join(" "), fill: "none", stroke: "#78909c", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.75 }));
    } else if (t.path && t.shape === "area") {
      svg.appendChild(svgEl("polygon", { points: t.path.map(pt => pt[0] + "," + pt[1]).join(" "), fill: "#78909c", opacity: 0.4, stroke: "#78909c", "stroke-width": 2 }));
    }
    svg.appendChild(svgEl("circle", { cx: t.x, cy: t.y, r: 10, class: "map-pin pin-target" }));
  }
  return svg;
}
function drawClimate(cityId) {
  const canvas = $("climate-canvas");
  const d = CLIMATE_DATA[cityId];
  if (!d || !canvas.getContext) return;
  const scale = 2;
  canvas.width = 640 * scale;
  canvas.height = 420 * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(scale, scale);
  const W = 640, H = 420, L = 58, R = 58, T = 30, B = 46;
  const pw = W - L - R, ph = H - T - B;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  const pMax = Math.max(300, Math.ceil(Math.max.apply(null, d.precip) / 100) * 100);
  const tMin = -10, tMax = 40;
  ctx.font = "13px 'M PLUS Rounded 1c', sans-serif";
  // 降水量の目盛り（左）と横線
  ctx.strokeStyle = "#e3eaf0";
  ctx.fillStyle = "#607d8b";
  ctx.textAlign = "right";
  for (let p = 0; p <= pMax; p += 100) {
    const y = T + ph - (p / pMax) * ph;
    ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(L + pw, y); ctx.stroke();
    ctx.fillText(String(p), L - 6, y + 4);
  }
  // 気温の目盛り（右）
  ctx.textAlign = "left";
  for (let t = tMin; t <= tMax; t += 10) {
    const y = T + ph - ((t - tMin) / (tMax - tMin)) * ph;
    ctx.fillText(String(t), L + pw + 6, y + 4);
  }
  // 降水量の棒グラフ
  const bw = pw / 12;
  ctx.fillStyle = "#4fc3f7";
  d.precip.forEach((p, i) => {
    const h = (p / pMax) * ph;
    ctx.fillRect(L + bw * i + 4, T + ph - h, bw - 8, h);
  });
  // 気温の折れ線
  const tx = i => L + bw * i + bw / 2;
  const ty = t => T + ph - ((t - tMin) / (tMax - tMin)) * ph;
  ctx.strokeStyle = "#ff7043";
  ctx.lineWidth = 3;
  ctx.beginPath();
  d.temp.forEach((t, i) => { if (i === 0) ctx.moveTo(tx(i), ty(t)); else ctx.lineTo(tx(i), ty(t)); });
  ctx.stroke();
  ctx.fillStyle = "#ff7043";
  d.temp.forEach((t, i) => { ctx.beginPath(); ctx.arc(tx(i), ty(t), 4, 0, Math.PI * 2); ctx.fill(); });
  // 月ラベル
  ctx.fillStyle = "#37474f";
  ctx.textAlign = "center";
  for (let i = 0; i < 12; i++) ctx.fillText((i + 1) + "月", tx(i), T + ph + 24);
  // 軸タイトル
  ctx.textAlign = "left"; ctx.fillStyle = "#1565c0";
  ctx.fillText("降水量（mm）", 4, 18);
  ctx.textAlign = "right"; ctx.fillStyle = "#e64a19";
  ctx.fillText("気温（℃）", W - 4, 18);
}

/* ---------------- シール帳 ---------------- */
let stickerTab = "all";
function renderStickerBook() {
  renderStickerTabs();
  renderStickerGrid();
  showScreen("stickers");
}
function renderStickerTabs() {
  const box = $("sticker-tabs");
  box.innerHTML = "";
  const tabs = [{ id: "all", name: "全部" }].concat(REGIONS);
  tabs.forEach(t => {
    const pool = t.id === "all" ? STICKERS : STICKERS.filter(s => PREF_BY_ID[s.pref].region === t.id);
    const owned = pool.filter(s => save.stickers.includes(s.id)).length;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "sticker-tab" + (stickerTab === t.id ? " active" : "");
    b.innerHTML = "";
    b.appendChild(document.createTextNode(t.name + " "));
    const cnt = document.createElement("span");
    cnt.className = "tab-count";
    cnt.textContent = owned + "/" + pool.length;
    b.appendChild(cnt);
    b.addEventListener("click", () => { SOUND.click(); stickerTab = t.id; renderStickerTabs(); renderStickerGrid(); });
    box.appendChild(b);
  });
  $("sticker-summary").textContent = "シール " + save.stickers.length + " / " + STICKERS.length + " まい あつめたよ。シールを タップすると 豆知識が 読めるよ。";
}
function renderStickerGrid() {
  const grid = $("sticker-grid");
  grid.innerHTML = "";
  PREFECTURES.forEach(p => {
    if (stickerTab !== "all" && p.region !== stickerTab) return;
    const stickers = STICKERS.filter(s => s.pref === p.id);
    if (!stickers.length) return;
    const owned = stickers.filter(s => save.stickers.includes(s.id)).length;
    const label = document.createElement("div");
    label.className = "sticker-group-label";
    label.textContent = p.name + "（" + owned + " / " + stickers.length + "）";
    grid.appendChild(label);
    stickers.forEach(s => {
      grid.appendChild(stickerElement(s, { locked: !save.stickers.includes(s.id) }));
    });
  });
}

/* ---------------- 豆知識モーダル ---------------- */
function openStickerModal(s) {
  $("modal-icon").textContent = s.emoji;
  $("modal-title").textContent = s.name + (s.rare ? " ⭐レア" : "");
  const pref = PREF_BY_ID[s.pref];
  $("modal-meta").textContent = pref.name + "｜" + KIND_LABEL[s.kind] + (s.rare ? "｜レアシール" : "");
  $("modal-body").textContent = s.trivia;
  $("modal").classList.remove("hidden");
}
function closeModal() { $("modal").classList.add("hidden"); }

/* ---------------- パズルのヒント ---------------- */
function onPuzzleHint() {
  if (!pz) return;
  SOUND.click();
  pz.targets.forEach(t => { if (!t.filled) t.labelEl.textContent = t.hintText; });
  puzzleMessage("💡 ヒント：名前を 少しの間だけ 見せるよ。");
  const cur = pz;
  setTimeout(() => {
    if (pz !== cur) return;
    cur.targets.forEach(t => { if (!t.filled) t.labelEl.textContent = ""; });
  }, 2500);
}

/* ---------------- 初期化 ---------------- */
function init() {
  updateSoundBtn();
  updateHeaderCount();
  $("btn-home").addEventListener("click", () => { SOUND.click(); showScreen("home"); });
  $("btn-sound").addEventListener("click", () => {
    save.sound = !save.sound;
    persist();
    updateSoundBtn();
    if (save.sound) SOUND.click();
  });
  document.querySelectorAll(".mode-card").forEach(card => {
    card.addEventListener("click", () => {
      SOUND.click();
      const mode = card.getAttribute("data-mode");
      if (mode === "puzzle") { renderStages(); showScreen("stages"); }
      else if (mode === "sets") renderSets(card.getAttribute("data-genre"));
      else if (mode === "stickers") { stickerTab = "all"; renderStickerBook(); }
    });
  });
  document.querySelectorAll("[data-back]").forEach(b => {
    b.addEventListener("click", () => {
      SOUND.click();
      const to = b.getAttribute("data-back");
      if (to === "sets" && qz) { renderSets(qz.set.genre); return; }
      if (to === "sets" && lastGenre) { renderSets(lastGenre); return; }
      showScreen(to);
    });
  });
  $("btn-puzzle-hint").addEventListener("click", onPuzzleHint);
  $("btn-puzzle-reset").addEventListener("click", () => { if (pz) { SOUND.click(); startPuzzle(pz.stage.id); } });
  $("btn-next-question").addEventListener("click", () => { SOUND.click(); nextQuestion(); });
  $("btn-retry").addEventListener("click", () => { SOUND.click(); if (resultCtx.retry) resultCtx.retry(); });
  $("btn-result-list").addEventListener("click", () => { SOUND.click(); if (resultCtx.list) resultCtx.list(); });
  $("btn-result-home").addEventListener("click", () => { SOUND.click(); showScreen("home"); });
  $("btn-modal-close").addEventListener("click", closeModal);
  $("modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  $("btn-reset-data").addEventListener("click", () => {
    if (window.confirm("集めたシールや クリアの記録を 全部 けして、さいしょからにしますか？")) {
      save = defaultSave();
      persist();
      updateHeaderCount();
      renderHome();
    }
  });
  renderHome();
  showScreen("home");
}
let lastGenre = null;
const _renderSets = renderSets;
renderSets = function (genre) { lastGenre = genre; _renderSets(genre); };
init();
})();
