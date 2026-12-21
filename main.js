// Sravanthi's portfolio. Plain JavaScript, no build step.
// Edit the data below to update the site.

const cases = [
{
  title: "Recykal's logistics platform, built in-house",
  chip: "0 → 1 · Build vs buy",
  hook: "Recykal ran its collection logistics on an external platform. I led the 0-to-1 build of our own, so the workflows fit how waste actually moves in India, saving a potential ₹80L a year at current usage, and more as usage grows.",
  stats: [{ v: "₹80L", l: "potential annual savings", c: "at current usage, growing with adoption" }, { v: "0 → 1", l: "built and rolled out", c: "from first design to live use" }, { v: "In-house", l: "platform owned", c: "replacing a third-party tool" }],
  steps: [
  { n: "01", h: "Made the case to build", p: "Mapped where the external platform didn't fit Recykal's collection workflows, and what it cost, then made the build-vs-buy call." },
  { n: "02", h: "Designed for the field", p: "Shaped the platform around the people moving material every day, the same lens I learned on kirana routes." },
  { n: "03", h: "Shipped and switched over", p: "Took it from zero to rollout, replacing the external solution with a platform Recykal owns." }],
  pill: "Recykal · 2026"
},
{
  title: "Gamifying incentives for gig workers",
  chip: "Behavior design × Cognitive load",
  hook: "Field workers walked into stores with 23 SKU targets, 7 KPI tabs, and zero clarity. I cut the dashboard to three medals — the only three things that mattered at this outlet, today.",
  stats: [{ v: "+36%", l: "sales", c: "vs. pre-launch baseline" }, { v: "+8.5%", l: "margin", c: "on focus SKUs" }, { v: "−12%", l: "attrition", c: "in field workforce" }],
  steps: [
  { n: "01", h: "Found the real problem", p: "14 ride-alongs across 3 states. The issue wasn't motivation — it was overload. Workers were juggling 23 SKU targets per outlet across 30+ outlets a day, with no view of what mattered most where." },
  { n: "02", h: "Designed for one outlet at a time", p: "Replaced the everything-everywhere dashboard with three medals scoped to the store in front of them — Focus SKUs, Brand push, Velocity stock — each with a transparent ₹ target derived from that outlet's history." },
  { n: "03", h: "Made the math visible", p: "Every order updates the medals live. The earned incentive renders the moment the order is placed — no waiting, no spreadsheets, no manager DMs to figure out the payout." }],

  pill: "ElasticRun · 2023"
},
{
  title: "Sales App, rewritten",
  chip: "UI/UX",
  hook: "Took a 4-year-old app from 11 tabs and 7-tap order flows back to three verbs: visit, sell, settle.",
  stats: [{ v: "3L", l: "stores", c: "covered across India" }, { v: "4.2×", l: "daily opens", c: "per active rep" }, { v: "−40%", l: "taps to order", c: "avg. flow length" }],
  steps: [
  { n: "01", h: "Mapped jobs-to-be-done", p: "Every associate action reduced to an intent — then rebuilt the app's structure around those intents, not legacy menus." },
  { n: "02", h: "Rebuilt the foundation", p: "A shared component library so every flow inherits the same accessibility, performance, and ergonomics baseline." },
  { n: "03", h: "Measured what matters", p: "Onboarding time, error rate, orders-per-visit. Halved training time." }],

  pill: "ElasticRun · 2024"
},
{
  title: "Loyalty for 300K Kiranas",
  chip: "0 → 1 · Direct channel",
  hook: "Built a retailer loyalty app that gave us our first direct relationship with kiranas — points and tiers to drive repeat buying, and embedded credit to fund the next order.",
  stats: [{ v: "300K", l: "retailers engaged", c: "directly, not via field reps" }, { v: "+14%", l: "MoM sales", c: "sustained for 6+ months" }, { v: "Credit", l: "embedded in-app", c: "working capital tied to loyalty tier" }],
  steps: [
  { n: "01", h: "Built the direct channel", p: "A retailer-facing app — points, tiers, redemption. The first time we had a relationship with the store that didn't depend on a field rep visiting." },
  { n: "02", h: "Made loyalty repeatable", p: "Points tied to purchase categories and redemption windows so retailers had a reason to come back monthly — not just when a rep showed up." },
  { n: "03", h: "Layered in credit", p: "Partnered to offer working-capital credit inside the app, gated on loyalty tier. The most engaged retailers unlocked financing to fund their next order." }],

  pill: "ElasticRun · 2024"
}];
const notes = [
{
  t: "The last mile is the product",
  d: "Why B2B rural tech is won on field-rep empathy, not feature lists.",
  m: "8 min read · April 2025",
  date: "Apr 2025",
  body: [
  { p: "I spent my first nine months in product management not writing PRDs. I sat behind counters in kirana stores from Telangana to Bihar. I watched a 19-year-old field rep open our app, give it three seconds, and close it again." },
  { h: "The lesson nobody puts in a deck" },
  { p: "Most B2B rural products fail because they're designed for the buyer, not the user. The signed contract is in the city. The actual user is on a two-wheeler with a 2G connection, ₹400 of inventory in his bag, and 17 stops left before sundown." },
  { p: "If your app costs him ten extra seconds per stop, you've cost him a real customer that day. Not in theory. In rupees, on a Tuesday, when he had to choose between yours and the verbal order book the kirana owner has trusted for 14 years." },
  { h: "What I changed in my own thinking" },
  { p: "I stopped treating field reps as a distribution channel. I started treating them as the primary user. Their UX problems were our retention problems, dressed up as ops complaints." },
  { p: "When we made the order screen survive a dropped connection, attrition fell. When we made the incentive page render before the network call returned, daily app opens went up 4×. None of that was on the roadmap. All of it came from the field." },
  { h: "The takeaway, if you want one" },
  { p: "If you build B2B for India's last mile, the feature list is a side effect. The product is the field rep's day getting easier. Everything else, the dashboard the city buyer signs off on, the metrics deck - that's marketing." }]

},
{
  t: "Incentive design is product design",
  d: "Notes from rebuilding a sales compensation system inside an app.",
  m: "6 min read · February 2025",
  date: "Feb 2025",
  body: [
  { p: "Compensation is the most-used screen in any sales app. It's also the most ignored by product teams. We treat it as Finance's problem. It isn't. It's the spec for behavior." },
  { h: "What we shipped" },
  { p: "When I rewrote our gig-worker incentive system, the headline change wasn't the math. It was the fact that the math was visible. The moment an order closed, the worker saw exactly what they had earned, exactly what was left in the day, and exactly which next sale would unlock the next medal." },
  { p: "Before, the same number arrived as a bank credit four weeks later, often miscalculated, with no breakdown. Most workers didn't know what they were optimizing for, so they optimized for what felt safe: visit count." },
  { h: "Three rules I now use" },
  { p: "1. The incentive must render before the user has to ask. If they need to message a manager to know what they earned, you've already lost." },
  { p: "2. The math must be a curve, not a step function. Step functions create cliffs — workers either give up or game the threshold. A linear curve makes every order count." },
  { p: "3. The unit of incentive should match the unit of work. Don't pay weekly bonuses for daily behavior. The dopamine has to land on the same screen as the action." },
  { h: "What it cost us to learn this" },
  { p: "About 18 months and a 12% attrition rate we couldn't explain. Once we made the incentive page itself the product, sales went up 36% and attrition dropped by the same 12 we'd been bleeding. The math hadn't really changed. The visibility had." }]

},
{
  t: "GenAI in low-trust markets",
  d: "What personalization looks like when your user doesn't read English.",
  m: "10 min read · December 2024",
  date: "Dec 2024",
  body: [
  { p: "Most GenAI product writing assumes a user who reads English, types fluently, and trusts a chatbot enough to ask it a real question. None of that holds for the kirana owner I'm building for." },
  { h: "The trust ceiling" },
  { p: "In a market where someone has been buying from the same wholesaler for 30 years, a model that suggests 'try this new SKU' is not advice. It's a stranger at the door. The user's first instinct is to ask their nephew if it's a scam." },
  { p: "We learned this the hard way when we A/B-tested a model-driven recommendation against a flat 'top sellers in your area' list. The flat list won by 2.3×. Not because the model was wrong. Because the model didn't show its work." },
  { h: "What worked instead" },
  { p: "We stopped hiding the reasoning. Every recommendation now ships with a one-line, vernacular justification: 'three stores like yours bought this last week' or 'margin is ₹4 higher than what you currently stock.' Conversion tripled. The model didn't change. The narration did." },
  { p: "We also moved language detection to the device. If the user's phone is set to Telugu, the app stays in Telugu — even if our backend defaults to English. Sounds obvious. Took us six months to ship because the data team kept arguing it was 'a translation problem.' It wasn't. It was a respect problem." },
  { h: "What I tell other PMs now" },
  { p: "Personalization in low-trust markets is not about a better model. It is about a more legible one. The user is not asking 'what does the AI think?' — they are asking 'why should I believe this stranger over the cousin who runs the wholesale shop?' Answer that, in their language, on their screen, and the model's accuracy starts to matter. Not before." }]

}];
// ---------- Small icons (original, drawn here) ----------
const ICONS = {
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linejoin="round"><path d="M2 6h11v10H2z" fill="#9fd2b4"/><path d="M13 9h4l4 4v3h-8z" fill="#fffaf0"/><circle cx="6" cy="17.5" r="2" fill="#fffaf0"/><circle cx="17" cy="17.5" r="2" fill="#fffaf0"/></svg>',
  medal: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2l4 7 4-7"/><circle cx="12" cy="15" r="6" fill="#f2cf6b"/><path d="M12 12.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 14.6l2-.3z" fill="#1f1a14" stroke="none"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3" fill="#fffaf0"/><path d="M9 7h6M9 11h6M9 15h3"/><circle cx="12" cy="19" r=".6" fill="#1f1a14"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5z" fill="#c8643f"/><path d="M4 9v11h16V9"/><path d="M10 20v-6h4v6"/><path d="M17 3.5l.6 1.2 1.3.2-.95.9.2 1.3-1.15-.6-1.15.6.2-1.3-.95-.9 1.3-.2z" fill="#f2cf6b" stroke="none"/></svg>',
  compass: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="#c8643f"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="#fffaf0"/><path d="M13 7l4 4"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f1a14" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2z" fill="#fffaf0"/><circle cx="12" cy="9" r="1.8"/><path d="M9 15l-3 3 3 1M15 15l3 3-3 1"/></svg>'
};

// Larger case illustrations
const ILLOS = [
  // route map with a truck
  '<svg viewBox="0 0 220 180" aria-hidden="true"><circle cx="110" cy="95" r="80" fill="#dcebdf"/>' +
  '<path d="M40,140 C70,140 60,90 100,90 S150,50 180,52" fill="none" stroke="#2f6b4f" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round"/>' +
  '<g transform="translate(40,140)"><circle r="9" fill="#c8643f" stroke="#1f1a14" stroke-width="2.5"/></g>' +
  '<g transform="translate(180,52)"><path d="M0,-22 c-10,0 -16,7 -16,15 c0,11 16,25 16,25 s16,-14 16,-25 c0,-8 -6,-15 -16,-15z" fill="#f2cf6b" stroke="#1f1a14" stroke-width="2.5"/><circle cy="-8" r="5" fill="#1f1a14"/></g>' +
  '<g transform="translate(88,98)"><path d="M0,0 h40 v26 h-40z" fill="#9fd2b4" stroke="#1f1a14" stroke-width="2.5"/><path d="M40,8 h14 l10,10 v8 h-24z" fill="#fffaf0" stroke="#1f1a14" stroke-width="2.5" stroke-linejoin="round"/><circle cx="12" cy="30" r="6" fill="#fffaf0" stroke="#1f1a14" stroke-width="2.5"/><circle cx="52" cy="30" r="6" fill="#fffaf0" stroke="#1f1a14" stroke-width="2.5"/><path d="M12,13 a6,6 0 1 1 6,6" fill="none" stroke="#2f6b4f" stroke-width="2.5" stroke-linecap="round"/></g></svg>',
  // three medals
  '<svg viewBox="0 0 220 180" aria-hidden="true"><circle cx="110" cy="95" r="80" fill="#fbedc4"/>' +
  [[46, 104, "#e8a27c", "Focus"], [110, 84, "#f2cf6b", "Brand"], [174, 104, "#9fd2b4", "Velocity"]].map(([x, y, c, l]) =>
    `<path d="M${x - 12},${y - 52} l12,24 l12,-24" fill="none" stroke="#1f1a14" stroke-width="3"/><circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="#1f1a14" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Instrument Serif, serif" font-size="20" fill="#1f1a14">✦</text><text x="${x}" y="${y + 44}" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="11" font-weight="600" fill="#1f1a14a0">${l.toUpperCase()}</text>`).join("") + '</svg>',
  // phone with 3 verbs
  '<svg viewBox="0 0 220 180" aria-hidden="true"><circle cx="110" cy="95" r="80" fill="#f1d3c2"/><rect x="72" y="18" width="76" height="150" rx="16" fill="#1f1a14"/><rect x="78" y="30" width="64" height="126" rx="10" fill="#fffaf0"/>' +
  ["Visit", "Sell", "Settle"].map((t, i) => `<rect x="86" y="${44 + i * 36}" width="48" height="26" rx="13" fill="${["#f2cf6b", "#c8643f", "#9fd2b4"][i]}"/><text x="110" y="${61 + i * 36}" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="12" font-weight="600" fill="#1f1a14">${t}</text>`).join("") + '</svg>',
  // store + loyalty tiers
  '<svg viewBox="0 0 220 180" aria-hidden="true"><circle cx="110" cy="95" r="80" fill="#dcebdf"/><path d="M58,78 L72,48 H148 L162,78 Z" fill="#c8643f"/><rect x="64" y="78" width="92" height="70" fill="#fffaf0" stroke="#1f1a14" stroke-width="3"/><rect x="98" y="108" width="24" height="40" fill="#1f1a14"/>' +
  '<g transform="translate(160,46)"><circle r="22" fill="#f2cf6b" stroke="#1f1a14" stroke-width="3"/><path d="M0,-11 l3.2,6.6 7.3,1 -5.3,5.1 1.3,7.2 -6.5,-3.4 -6.5,3.4 1.3,-7.2 -5.3,-5.1 7.3,-1z" fill="#1f1a14"/></g>' +
  '<g font-family="Instrument Sans, sans-serif" font-size="10" font-weight="600"><rect x="24" y="110" width="40" height="16" rx="8" fill="#fffaf0" stroke="#1f1a1433"/><text x="44" y="121" text-anchor="middle">+120</text><rect x="20" y="132" width="44" height="16" rx="8" fill="#9fd2b4"/><text x="42" y="143" text-anchor="middle">GOLD</text></g></svg>'
];
const CASE_ICONS = ["truck", "medal", "phone", "store"];

// ---------- Helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const readTime = (body) => {
  const words = body.map((b) => b.p || b.h || "").join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230)) + " min read";
};

// ---------- Work tabs ----------
let current = 0;
function renderTabs() {
  $("#tabs").innerHTML = cases.map((c, i) =>
    `<button class="tab" role="tab" aria-selected="${i === current}" data-i="${i}"><span class="tab-ico">${ICONS[CASE_ICONS[i]]}</span>${esc(c.title)}</button>`).join("");
  $("#tabs").querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => { current = +b.dataset.i; renderTabs(); renderCase(); }));
}
function renderCase() {
  const c = cases[current];
  $("#case").innerHTML = `
    <div class="case-top">
      <div>
        <div class="case-chips"><span class="chip">${esc(c.chip)}</span><span class="chip chip-soft">${esc(c.pill)}</span></div>
        <h3 class="case-title">${esc(c.title)}</h3>
        <p class="case-hook">${esc(c.hook)}</p>
      </div>
      <div class="case-illo">${ILLOS[current]}</div>
    </div>
    <div class="case-stats">${c.stats.map((s) => `<div><b>${esc(s.v)}</b><span>${esc(s.l)}</span><small>${esc(s.c)}</small></div>`).join("")}</div>
    <div class="case-steps">${c.steps.map((s) => `<div class="step"><div class="step-n">${s.n}</div><h4>${esc(s.h)}</h4><p>${esc(s.p)}</p></div>`).join("")}</div>
    ${current === 1 ? `<div class="proto"><div class="proto-label">Live prototype · before and after</div>
      <iframe src="Gamified Incentive Mockup.html" title="Gamified incentive prototype" loading="lazy"></iframe>
      <div class="proto-cap"><b class="tag">Interactive</b><span>Hit <b>Play Demo</b> to watch the cart fill and the three medals light up as daily targets are cleared. The left phone is what field reps saw before, a spreadsheet of 23 SKU targets. The right phone is the gamified rebuild.</span></div></div>` : ""}`;
  $("#case").style.animation = "none"; void $("#case").offsetWidth; $("#case").style.animation = "";
}

// ---------- Timeline ----------
const journey = [
  { y: "2014", chip: "Engineer", t: "B.Tech, JNTU Hyderabad", s: "Electronics and Communication" },
  { y: "2018", chip: "IT", t: "Accenture", s: "Application Development Associate" },
  { y: "2019", chip: "MBA", t: "IIM Rohtak", s: "Marketing and Analytics" },
  { y: "2021", chip: "Trainee", t: "ElasticRun", s: "Rural commerce operations" },
  { y: "2022", chip: "PM", t: "ElasticRun", s: "Field sales tooling" },
  { y: "2024", chip: "Senior PM", t: "ElasticRun", s: "B2B and B2C commerce platforms" },
  { y: "2026", chip: "Senior PM", t: "Recykal", s: "Waste management and circular economy", now: true }
];
function renderTimeline() {
  $("#timeline").innerHTML = journey.map((j, i) => {
    const pos = i % 2 === 0 ? "up" : "down";
    return `<li class="tl-item">
      <div class="tl-card ${pos}${j.now ? " current" : ""}" style="grid-column:${i + 1}">
        <div class="tl-head"><span class="tl-chip">${esc(j.chip)}</span><span class="tl-year">${j.y}</span></div>
        <div class="tl-title">${esc(j.t)}</div><div class="tl-sub">${esc(j.s)}</div>
      </div>
      <span class="tl-dot${j.now ? " now" : ""}" style="grid-column:${i + 1}" aria-hidden="true"></span>
    </li>`;
  }).join("");
  placeRail();
}
function placeRail() {
  const tl = $("#timeline"), dot = tl.querySelector(".tl-dot");
  if (!dot) return;
  if (window.matchMedia("(max-width: 1080px)").matches) {
    tl.querySelectorAll(".tl-card, .tl-dot").forEach((el, k) => { el.style.gridColumn = ""; el.style.gridRow = String(Math.floor(k / 2) + 1); });
    tl.style.removeProperty("--rail-y");
  } else {
    tl.querySelectorAll(".tl-card, .tl-dot").forEach((el) => { el.style.gridRow = ""; });
    journey.forEach((_, i) => {
      tl.children[i].querySelector(".tl-card").style.gridColumn = i + 1;
      tl.children[i].querySelector(".tl-dot").style.gridColumn = i + 1;
    });
    tl.style.setProperty("--rail-y", dot.offsetTop + dot.offsetHeight / 2 + "px");
  }
}

// ---------- Toolkit ----------
const tools = [
  { h: "Strategy", ico: "compass", bg: "#f2cf6b", items: ["Product strategy", "Roadmapping", "OKRs and KPIs", "Go-to-market", "0 → 1 bets"] },
  { h: "Discovery", ico: "search", bg: "#f1d3c2", items: ["User research", "Field research", "A/B testing", "Product analytics", "Data storytelling"] },
  { h: "Craft", ico: "pen", bg: "#fffaf0", items: ["UI/UX", "Incentive design", "GenAI", "Figma", "PRDs"] },
  { h: "Delivery", ico: "rocket", bg: "#dcebdf", items: ["Agile / Scrum", "Backlog prioritisation", "Stakeholder management", "Jira and Confluence", "Mixpanel"] }
];
function renderTools() {
  $("#tools").innerHTML = tools.map((g) =>
    `<div class="tool reveal" style="background:${g.bg}"><div class="tool-ico">${ICONS[g.ico]}</div><h3>${g.h}</h3><ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
}

// ---------- Notes ----------
let openNote = null;
function renderNotes() {
  $("#noteGrid").innerHTML = notes.map((n, i) =>
    `<button class="note reveal" aria-expanded="${openNote === i}" aria-controls="essay" data-i="${i}">
      <span class="note-meta">${readTime(n.body)} · ${esc(n.m.split(" · ")[1])}</span>
      <h3>${esc(n.t)}</h3><p>${esc(n.d)}</p>
      <span class="note-go">${openNote === i ? "Close ↑" : "Read →"}</span></button>`).join("");
  $("#noteGrid").querySelectorAll(".note").forEach((b) => b.addEventListener("click", () => {
    const i = +b.dataset.i; openNote = openNote === i ? null : i; renderNotes(); renderEssay();
    revealNow($("#noteGrid"));
    if (openNote !== null) $("#essay").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
}
function renderEssay() {
  const e = $("#essay");
  if (openNote === null) { e.hidden = true; e.innerHTML = ""; return; }
  const n = notes[openNote];
  e.hidden = false;
  e.innerHTML = `<div class="note-meta">${readTime(n.body)} · ${esc(n.m.split(" · ")[1])}</div><h3>${esc(n.t)}</h3><p class="essay-lede">${esc(n.d)}</p>` +
    n.body.map((b) => b.h ? `<h4>${esc(b.h)}</h4>` : `<p>${esc(b.p)}</p>`).join("") +
    `<div class="essay-foot">— Sravanthi · ${esc(n.date)}</div>`;
}

// ---------- Motion ----------
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function revealNow(root) { root.querySelectorAll(".reveal").forEach((el) => el.classList.add("in")); }
function countUp(el) {
  const end = +el.dataset.count; if (reduce) { el.textContent = end; return; }
  const t0 = performance.now(), dur = 1200;
  const tick = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
  el.textContent = "0"; requestAnimationFrame(tick);
}
function setupMotion() {
  if (!("IntersectionObserver" in window) || reduce) { revealNow(document); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const links = [...document.querySelectorAll(".nav-links a")];
  const nav = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["about", "now", "work", "journey", "notes"].forEach((id) => { const el = document.getElementById(id); if (el) nav.observe(el); });
}

// ---------- Boot ----------
renderTabs(); renderCase(); renderTimeline(); renderTools(); renderNotes();
$("#year").textContent = new Date().getFullYear();
setupMotion();
window.addEventListener("resize", placeRail);
document.fonts && document.fonts.ready.then(placeRail);
