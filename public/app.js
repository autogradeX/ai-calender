// Kisan monthly guide: farmer information for 12 months x 6 categories, plus natural pesticides.
//
// Pages (hash routes):
//   #              all months
//   #m-10          one month, all 6 categories
//   #m-10-fruit    one month, one category opened
//   #c-fruit       one category, all 12 months
//   #c-fruit-10    one category, one month opened

// The site currently shows only the natural pesticides page. Set to false to bring back
// the months, categories and schemes (their data and pages are kept).
const ONLY_NATURAL = true;

const CATEGORIES = ["fruit", "flower", "vegetable", "spice", "forestry", "scheme"];
const CATEGORY_EMOJI = { fruit: "🍎", flower: "🌸", vegetable: "🥦", spice: "🌶️", forestry: "🌳", scheme: "📜" };
// One picture per month for the home screen (season / main festival).
const SEASON_EMOJI = ["❄️", "🌸", "🌼", "☀️", "🥭", "🌦️", "🌧️", "🌱", "🌾", "🪔", "🍂", "🌫️"];

const STRINGS = {
  hi: {
    appName: "किसान मासिक सलाह",
    university: "महात्मा गांधी उद्यानिकी एवं वानिकी विश्वविद्यालय, दुर्ग",
    months: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
    categories: {
      fruit: "फल", flower: "फूल", vegetable: "सब्जी", spice: "मसाले", forestry: "वानिकी", scheme: "सरकारी योजनाएं",
    },
    featured: {
      fruit: "इस माह का फल", flower: "इस माह का फूल", vegetable: "इस माह की सब्जी",
      spice: "इस माह का मसाला", forestry: "इस माह (वानिकी)", scheme: "इस माह की योजना",
    },
    natural: "प्राकृतिक कीटनाशक",
    naturalTitle: "प्राकृतिक कीटनाशक और प्राकृतिक खेती",
    naturalHint: "घर पर बनने वाले कीटनाशक, बीजामृत, जीवामृत, मल्चिंग और सहफसली खेती: सामग्री, बनाने और इस्तेमाल का पूरा तरीका, वीडियो के साथ।",
    naturalSafety: "सावधानी: छिड़काव करते समय दस्ताने और मास्क पहनें, पहले कुछ पौधों पर परखें, और ज़्यादा प्रकोप में कृषि विज्ञान केंद्र या उद्यान विभाग से सलाह लें।",
    ingredients: "सामग्री",
    homeTitle: "माह चुनें",
    homeHint: "किसी माह पर क्लिक करें: फल, फूल, सब्जी, मसाले, वानिकी और सरकारी योजनाओं की उस माह की पूरी जानकारी पाएं।",
    byCategory: "श्रेणी के अनुसार देखें",
    home: "← होम",
    thisMonth: "इस माह",
    allMonths: "← सभी माह",
    prevMonth: "‹ पिछला माह",
    nextMonth: "अगला माह ›",
    categoryTitle: (c) => `${c}: पूरे साल की जानकारी`,
    monthTips: "इस माह के मुख्य कृषि कार्य",
    points: "✅ मुख्य काम",
    script: "📖 विस्तार से जानकारी",
    closing: "💡 याद रखें",
    share: "📤 शेयर करें",
    video: "▶️ वीडियो देखें",
    hasVideo: "▶️ वीडियो",
    pestGroup: "🐛 प्राकृतिक कीटनाशक",
    farmingGroup: "🌱 प्राकृतिक खेती के तरीके",
    farmingHint: "बीज उपचार, मिट्टी को उपजाऊ बनाने वाले घोल, सही सिंचाई, मल्चिंग और सहफसली खेती।",
    copied: "जानकारी कॉपी हो गई, अब WhatsApp पर भेजें",
    fullInfo: "पूरी जानकारी",
    copyFailed: "कॉपी नहीं हो सकी। टेक्स्ट चुनकर कॉपी करें।",
    portal: "पोर्टल खोलें ↗",
    noScript: "इस विषय की जानकारी जल्द जोड़ी जाएगी।",
    scriptLang: "",
    listen: "🔊 सुनें",
    stopListening: "⏹ रोकें",
    noHindiVoice: "इस फ़ोन/ब्राउज़र में हिंदी आवाज़ नहीं मिली। Android पर: सेटिंग्स → Text-to-speech → Google में हिंदी आवाज़ डाउनलोड करें। कंप्यूटर पर Chrome या Edge इस्तेमाल करें।",
    noSpeech: "यह ब्राउज़र बोलकर सुनाने की सुविधा नहीं देता। Chrome या Edge इस्तेमाल करें।",
    askAi: "🤖 AI सलाह ↗",
    loadError: "जानकारी लोड नहीं हो सकी। इंटरनेट जांचकर पेज दोबारा खोलें।",
    install: "📲 ऐप इंस्टॉल करें",
    offline: "आप ऑफ़लाइन हैं। सहेजी गई जानकारी दिख रही है।",
    installTitle: "📲 ऐप को होम स्क्रीन पर जोड़ें",
    iosStep1: "Safari में नीचे शेयर बटन (⬆️ वाला चौकोर) दबाएं।",
    iosStep2: "सूची में “होम स्क्रीन में जोड़ें” (Add to Home Screen) चुनें।",
    iosStep3: "“जोड़ें” (Add) दबाएं। ऐप आपकी होम स्क्रीन पर खुलेगा।",
    ok: "ठीक है",
  },
  en: {
    appName: "Kisan Monthly Guide",
    university: "Mahatma Gandhi University of Horticulture and Forestry, Durg",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    categories: {
      fruit: "Fruits", flower: "Flowers", vegetable: "Vegetables", spice: "Spices", forestry: "Forestry", scheme: "Govt schemes",
    },
    featured: {
      fruit: "Fruit of the month", flower: "Flower of the month", vegetable: "Vegetable of the month",
      spice: "Spice of the month", forestry: "Forestry this month", scheme: "Scheme of the month",
    },
    natural: "Natural pesticides",
    naturalTitle: "Natural pesticides and natural farming",
    naturalHint: "Home-made pesticides, Beejamrit, Jeevamrit, mulching and intercropping: ingredients, how to make and how to use, with videos.",
    naturalSafety: "Caution: wear gloves and a mask while spraying, test on a few plants first, and for a heavy attack ask the Krishi Vigyan Kendra or horticulture department.",
    ingredients: "Ingredients",
    homeTitle: "Choose a month",
    homeHint: "Click a month for that month's full guidance on fruits, flowers, vegetables, spices, forestry and government schemes.",
    byCategory: "View by category",
    home: "← Home",
    thisMonth: "This month",
    allMonths: "← All months",
    prevMonth: "‹ Previous",
    nextMonth: "Next ›",
    categoryTitle: (c) => `${c}: guidance for the whole year`,
    monthTips: "Main farm work this month",
    points: "✅ Main tasks",
    script: "📖 In detail",
    closing: "💡 Remember",
    share: "📤 Share",
    video: "▶️ Watch video",
    hasVideo: "▶️ Video",
    pestGroup: "🐛 Natural pesticides",
    farmingGroup: "🌱 Natural farming practices",
    farmingHint: "Seed treatment, soil tonics, right watering, mulching and intercropping.",
    copied: "Copied. Paste it in WhatsApp to share.",
    fullInfo: "Full information",
    copyFailed: "Couldn't copy. Select the text and copy it.",
    portal: "Open portal ↗",
    noScript: "Information for this topic is coming soon.",
    scriptLang: "The detailed information is in Hindi.",
    listen: "🔊 Listen",
    stopListening: "⏹ Stop",
    noHindiVoice: "No Hindi voice was found on this phone/browser. On Android: Settings → Text-to-speech → Google, download the Hindi voice. On a computer, use Chrome or Edge.",
    noSpeech: "This browser can't read text aloud. Please use Chrome or Edge.",
    askAi: "🤖 Ask AI ↗",
    loadError: "Could not load the information. Check the internet and reopen the page.",
    install: "📲 Install app",
    offline: "You're offline. Showing saved information.",
    installTitle: "📲 Add the app to your home screen",
    iosStep1: "In Safari, tap the Share button (the square with ⬆️).",
    iosStep2: "Choose “Add to Home Screen”.",
    iosStep3: "Tap “Add”. The app will open from your home screen.",
    ok: "OK",
  },
};

function loadLang() {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "hi";
  } catch {
    return "hi";
  }
}

const state = { lang: loadLang(), knowledge: null, error: null };
const currentMonth = new Date().getMonth() + 1;
const t = () => STRINGS[state.lang];
const $ = (id) => document.getElementById(id);
const el = (tag, { dataset, ...props } = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  if (dataset) Object.assign(node.dataset, dataset);
  node.append(...children.filter((c) => c != null && c !== false));
  return node;
};

// ---------- Data helpers ----------

// The featured item (name + emoji) for a month and category.
function featuredItem(month, cat) {
  const k = state.knowledge;
  const f = k.advisory.months[month]?.featured?.[cat];
  if (!f) return null;
  if (f.scheme) {
    const sc = k.schemes.schemes.find((x) => x.id === f.scheme);
    if (!sc) return null;
    return { emoji: "📜", name: state.lang === "hi" ? sc.shortHi : sc.shortEn, url: sc.url };
  }
  return { emoji: f.emoji, name: f[state.lang] };
}

const scriptFor = (month, cat) => state.knowledge.guide?.months?.[month]?.[cat] ?? null;
const spokenText = (s) => [s.hook, ...s.script, s.closing].join("\n\n");

// Short text for sharing on WhatsApp: title, intro, main tasks and a link back to the page.
function shareText(context, s, link) {
  return [
    `*${s.title}*`,
    `(${context})`,
    "",
    s.hook,
    "",
    ...(s.ingredients?.length ? [`${STRINGS.hi.ingredients}:`, ...s.ingredients.map((p) => `• ${p}`), ""] : []),
    `${STRINGS.hi.points}:`,
    ...s.points.map((p) => `• ${p}`),
    "",
    `${STRINGS.hi.fullInfo}: ${link}`,
  ].join("\n");
}

// ---------- Routing ----------

function parseRoute() {
  const hash = decodeURIComponent(location.hash.slice(1));
  let m = !ONLY_NATURAL && hash.match(/^m-(\d{1,2})(?:-([a-z]+))?$/);
  if (m && +m[1] >= 1 && +m[1] <= 12) return { page: "month", month: +m[1], open: CATEGORIES.includes(m[2]) ? m[2] : null };
  m = !ONLY_NATURAL && hash.match(/^c-([a-z]+)(?:-(\d{1,2}))?$/);
  if (m && CATEGORIES.includes(m[1])) return { page: "category", cat: m[1], open: m[2] ? +m[2] : null };
  m = hash.match(/^natural(?:-([a-z-]+))?$/);
  if (m) return { page: "natural", open: m[1] ?? null };
  if (ONLY_NATURAL) return { page: "natural", open: null };
  return { page: "home" };
}

// ---------- Rendering ----------

function renderStatic() {
  document.documentElement.lang = state.lang;
  document.title = ONLY_NATURAL ? `${t().natural} · ${t().appName}` : t().appName;
  $("ai-link").hidden = ONLY_NATURAL;
  for (const node of document.querySelectorAll("[data-i18n]")) {
    const value = t()[node.dataset.i18n];
    if (typeof value === "string") node.textContent = value;
  }
  $("lang-toggle").textContent = state.lang === "hi" ? "English" : "हिंदी";
}

function render({ scroll = true } = {}) {
  stopSpeaking();
  renderStatic();
  const page = $("page");
  page.replaceChildren();
  if (state.error) {
    page.append(el("p", { className: "load-error", textContent: t().loadError }));
    return;
  }
  if (!state.knowledge) return;
  const route = parseRoute();
  if (route.page === "month") renderMonthPage(page, route);
  else if (route.page === "category") renderCategoryPage(page, route);
  else if (route.page === "natural") renderNaturalPage(page, route);
  else renderHome(page);

  const target = route.open != null && document.getElementById(`card-${route.open}`);
  if (target) target.scrollIntoView({ block: "start" });
  else if (scroll) window.scrollTo(0, 0);
}

function podcastLink(cat) {
  const p = state.knowledge.calendar.podcast;
  return el("a", { className: "podcast", href: p.links?.[cat] ?? p.links?.fruit ?? "#", target: "_blank", rel: "noopener" },
    el("span", { textContent: "🎧", ariaHidden: "true" }), ` ${p[state.lang]}`);
}

function categoryChips(active) {
  const tile = (href, cat, emoji, label) =>
    el("a", { className: `cat-tile${cat === active ? " active" : ""}`, href, dataset: { cat } },
      el("span", { className: "emoji", textContent: emoji }),
      el("span", { className: "label", textContent: label }));
  return el("div", { className: "category-row" },
    ...CATEGORIES.map((cat) => tile(`#c-${cat}`, cat, CATEGORY_EMOJI[cat], t().categories[cat])),
    tile("#natural", "natural", "🌿", t().natural));
}

function renderHome(page) {
  page.append(
    el("section", { className: "hero" },
      el("div", { className: "year-badge", textContent: state.knowledge.calendar.year ?? "2026" }),
      el("div", {},
        el("h1", { textContent: t().homeTitle }),
        el("p", { textContent: t().homeHint }))),
  );

  page.append(el("section", { className: "by-category" },
    el("div", { className: "section-head" }, el("h2", { textContent: t().byCategory }), podcastLink("fruit")),
    categoryChips(null)));

  const grid = el("div", { className: "month-grid" });
  for (let m = 1; m <= 12; m++) {
    const hindu = state.knowledge.calendar.hinduMonths?.[m];
    grid.append(el("a", { className: `month-tile${m === currentMonth ? " current" : ""}`, href: `#m-${m}` },
      m === currentMonth && el("span", { className: "badge", textContent: t().thisMonth }),
      el("span", { className: "month-icon", ariaHidden: "true" },
        el("span", { className: "month-icon-top" }),
        el("span", { className: "month-icon-emoji", textContent: SEASON_EMOJI[m - 1] })),
      el("strong", { textContent: t().months[m - 1] }),
      hindu && el("small", { className: "hindu", textContent: hindu })));
  }
  page.append(grid);
}

function pageHead(title, subtitle, backLabel = t().allMonths) {
  return el("div", { className: "page-head" },
    backLabel && el("a", { className: "btn small", href: "#", textContent: backLabel }),
    el("h1", { textContent: title }),
    subtitle && el("p", { className: "sub", textContent: subtitle }));
}

function renderMonthPage(page, { month, open }) {
  const hindu = state.knowledge.calendar.hinduMonths?.[month];
  page.append(pageHead(`${t().months[month - 1]} ${state.knowledge.calendar.year ?? ""}`.trim(), hindu));

  const prev = month === 1 ? 12 : month - 1;
  const next = month === 12 ? 1 : month + 1;
  page.append(el("nav", { className: "month-switch" },
    el("a", { className: "btn small", href: `#m-${prev}`, textContent: `${t().prevMonth} (${t().months[prev - 1]})` }),
    el("a", { className: "btn small", href: `#m-${next}`, textContent: `(${t().months[next - 1]}) ${t().nextMonth}` })));

  if (t().scriptLang) page.append(el("p", { className: "note", textContent: t().scriptLang }));
  for (const cat of CATEGORIES) {
    page.append(monthCard(month, cat, {
      id: `card-${cat}`,
      label: t().featured[cat],
      open: open === cat,
    }));
  }
  page.append(monthTips(month));
}

function renderCategoryPage(page, { cat, open }) {
  page.append(pageHead(t().categoryTitle(t().categories[cat]), null, t().home));
  page.append(categoryChips(cat));
  if (t().scriptLang) page.append(el("p", { className: "note", textContent: t().scriptLang }));
  for (let m = 1; m <= 12; m++) {
    page.append(monthCard(m, cat, {
      id: `card-${m}`,
      label: t().months[m - 1] + (m === currentMonth ? ` · ${t().thisMonth}` : ""),
      open: open === m,
    }));
  }
}

function renderNaturalPage(page, { open }) {
  page.append(pageHead(t().naturalTitle, t().naturalHint, ONLY_NATURAL ? null : t().home));
  if (!ONLY_NATURAL) page.append(categoryChips("natural"));
  page.append(el("p", { className: "safety", textContent: t().naturalSafety }));
  if (t().scriptLang) page.append(el("p", { className: "note", textContent: t().scriptLang }));
  const items = state.knowledge.natural?.items ?? [];
  const groups = [
    { key: "pest", title: t().pestGroup, hint: null },
    { key: "farming", title: t().farmingGroup, hint: t().farmingHint },
  ];
  for (const g of groups) {
    const list = items.filter((n) => (n.group ?? "pest") === g.key);
    if (!list.length) continue;
    page.append(el("h2", { className: "group-title", id: `group-${g.key}`, textContent: g.title }));
    if (g.hint) page.append(el("p", { className: "note", textContent: g.hint }));
    for (const n of list) page.append(naturalCard(n, open));
  }
}

function naturalCard(n, open) {
  const name = state.lang === "hi" ? n.hi : n.en;
  return scriptCard({
      item: { emoji: n.emoji, name },
      s: n,
      cat: "natural",
      id: `card-${n.id}`,
      label: n.useHi,
    open: open === n.id,
    context: `${STRINGS.hi.natural} · ${n.hi}`,
  });
}

// "Neemastra.mp4" -> "/videos/Neemastra.mp4"; full https links are used as they are.
const videoSrc = (v) => (/^https?:/.test(v) ? v : `/videos/${encodeURIComponent(v)}`);

function monthCard(month, cat, opts) {
  const item = featuredItem(month, cat);
  return scriptCard({
    ...opts,
    item,
    s: scriptFor(month, cat),
    cat,
    context: `${STRINGS.hi.months[month - 1]} · ${STRINGS.hi.categories[cat]} · ${item?.name ?? ""}`,
  });
}

function scriptCard({ item, s, cat, id, label, open, context }) {
  const card = el("details", { className: "script-card", id, open, dataset: { cat } });

  card.append(el("summary", {},
    el("span", { className: "emoji", textContent: item?.emoji ?? CATEGORY_EMOJI[cat] }),
    el("span", { className: "summary-text" },
      el("small", { textContent: label }),
      el("strong", {}, item?.name ?? "—", s?.video && el("span", { className: "video-badge", textContent: t().hasVideo })),
      s && el("span", { className: "video-title", textContent: s.title }))));

  if (!s) {
    card.append(el("p", { className: "note", textContent: t().noScript }));
    return card;
  }

  const body = el("div", { className: "script-body", lang: "hi" },
    s.video && el("video", { className: /9x16/i.test(s.video) ? "card-video portrait" : "card-video", controls: true, preload: "none", playsInline: true, src: videoSrc(s.video) }),
    el("p", { className: "hook", textContent: s.hook }),
    s.ingredients?.length && el("div", { className: "ingredients" },
      el("h3", { textContent: t().ingredients }),
      el("ul", {}, ...s.ingredients.map((p) => el("li", { textContent: p })))),
    el("div", { className: "key-tasks" },
      el("h3", { textContent: t().points }),
      el("ul", {}, ...s.points.map((p) => el("li", { textContent: p })))),
    el("h3", { textContent: t().script }),
    ...s.script.map((p) => el("p", { textContent: p })),
    el("div", { className: "remember" },
      el("h3", { textContent: t().closing }),
      el("p", { textContent: s.closing })));

  const listen = el("button", { type: "button", className: "btn small", textContent: t().listen });
  listen.addEventListener("click", () => {
    if (speakingButton === listen) stopSpeaking();
    else speak(spokenText(s), listen);
  });
  const share = el("button", { type: "button", className: "btn small", textContent: t().share });
  share.addEventListener("click", () => {
    const link = `${location.origin}/#${id.startsWith("card-") ? currentRoutePrefix() + id.slice(5) : ""}`;
    shareInfo(s.title, shareText(context, s, link));
  });

  // Stop the video when its card is closed.
  card.addEventListener("toggle", () => { if (!card.open) card.querySelector("video")?.pause(); });

  card.append(body, el("div", { className: "card-actions" },
    listen, share,
    item?.url && el("a", { className: "btn small", href: item.url, target: "_blank", rel: "noopener", textContent: t().portal })));
  return card;
}

// "#m-10" + "fruit" -> "m-10-fruit"; used to build a link straight to one card.
function currentRoutePrefix() {
  const r = parseRoute();
  if (r.page === "month") return `m-${r.month}-`;
  if (r.page === "category") return `c-${r.cat}-`;
  if (r.page === "natural") return "natural-";
  return "";
}

async function shareInfo(title, text) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text });
      return;
    } catch (err) {
      if (err?.name === "AbortError") return;
    }
  }
  copyText(text);
}

function monthTips(month) {
  const adv = state.knowledge.advisory.months[month];
  const section = el("section", { className: "tips" }, el("h2", { textContent: t().monthTips }));
  for (const cat of CATEGORIES.filter((c) => c !== "scheme")) {
    const tips = adv?.[cat] ?? [];
    if (!tips.length) continue;
    section.append(el("div", { className: "tip-group", dataset: { cat } },
      el("strong", { textContent: `${CATEGORY_EMOJI[cat]} ${t().categories[cat]}` }),
      el("ul", {}, ...tips.map((tip) => el("li", { textContent: tip[state.lang] ?? tip.hi })))));
  }
  return section;
}

// ---------- Copy ----------

let toastTimer = null;
function toast(text) {
  const node = $("toast");
  node.textContent = text;
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.hidden = true; }, 2200);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast(t().copied);
  } catch {
    // Older phones / non-HTTPS: fall back to a hidden textarea.
    const area = el("textarea", { value: text });
    area.style.cssText = "position:fixed;opacity:0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    toast(ok ? t().copied : t().copyFailed);
  }
}

// ---------- Read aloud (free browser voices) ----------

const canSpeak = "speechSynthesis" in window;
let voices = [];
let speakingButton = null;

function loadVoices() {
  voices = speechSynthesis.getVoices();
}
if (canSpeak) {
  loadVoices();
  speechSynthesis.addEventListener("voiceschanged", loadVoices);
}

function pickVoice(lang) {
  const prefix = lang.slice(0, 2);
  const matches = voices.filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(prefix));
  return matches.find((v) => /google|swara|natural|online/i.test(v.name)) ?? matches[0] ?? null;
}

// Chrome stops long utterances after ~15 seconds, so read one sentence at a time.
function sentences(text) {
  return (text.match(/[^।.!?\n]+[।.!?]*/g) ?? [text]).map((x) => x.trim()).filter(Boolean);
}

function setSpeakingButton(button) {
  if (speakingButton) speakingButton.textContent = t().listen;
  speakingButton = button;
  if (button) button.textContent = t().stopListening;
}

function stopSpeaking() {
  if (canSpeak) speechSynthesis.cancel();
  setSpeakingButton(null);
}

function speak(text, button) {
  stopSpeaking();
  if (!canSpeak) return toast(t().noSpeech);
  setSpeakingButton(button);
  const voice = pickVoice("hi-IN");
  if (!voice) toast(t().noHindiVoice);
  speechSynthesis.resume(); // Chrome can get stuck "paused" after a cancel
  const parts = sentences(text);
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = voice?.lang ?? "hi-IN";
    if (voice) u.voice = voice;
    u.rate = 0.95;
    if (i === parts.length - 1) u.addEventListener("end", () => { if (speakingButton === button) setSpeakingButton(null); });
    speechSynthesis.speak(u);
  });
}

// ---------- Events ----------

$("lang-toggle").addEventListener("click", () => {
  state.lang = state.lang === "hi" ? "en" : "hi";
  try {
    localStorage.setItem("lang", state.lang);
  } catch {}
  render({ scroll: false });
});

window.addEventListener("hashchange", () => render());

// ---------- PWA: offline + install ----------

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

const installBtn = $("install-btn");
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
// iPhone/iPad Safari has no install prompt; we show the "Add to Home Screen" steps instead.
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let installPrompt = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  installBtn.hidden = false;
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  installBtn.hidden = true;
});
if (isIos && !isStandalone()) installBtn.hidden = false;

installBtn.addEventListener("click", async () => {
  if (installPrompt) {
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === "accepted") installBtn.hidden = true;
    installPrompt = null;
  } else if (isIos) {
    $("ios-install-dialog").showModal();
  }
});

function updateOnline() {
  $("offline-banner").hidden = navigator.onLine;
}
window.addEventListener("online", updateOnline);
window.addEventListener("offline", updateOnline);

// ---------- Start ----------

(async () => {
  renderStatic();
  updateOnline();
  try {
    const res = await fetch("/api/knowledge");
    if (!res.ok) throw new Error(String(res.status));
    state.knowledge = await res.json();
  } catch {
    state.error = true;
  }
  render({ scroll: false });
})();
