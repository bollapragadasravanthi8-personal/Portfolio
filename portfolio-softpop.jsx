// Direction 2: Modern Softpop — butter + clay, rounded, personality-forward

// Current role — edit these four values and the whole site updates.
const NOW = {
  company: "Recykal",
  title: "Senior Product Manager",
  since: "2026",
  focus: "digitising collection, marketplace and logistics workflows across India's waste-management ecosystem"
};

// Read time from word count (~230 words per minute), so labels stay honest.
const readTime = (body) => {
  const words = body.map((b) => b.p || b.h || "").join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230)) + " min read";
};

// Fade-up on scroll. Respects reduced-motion.
const useReveal = () => {
  React.useEffect(() => {
    const els = document.querySelectorAll(".sp-reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("sp-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("sp-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

// Highlights the nav link for the section on screen.
const useActiveSection = (ids) => {
  const [active, setActive] = React.useState(null);
  React.useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
};

const SoftpopPortfolio = () => {
  const [tab, setTab] = React.useState(0);
  const [openNote, setOpenNote] = React.useState(null);
  useReveal();
  const active = useActiveSection(["about", "work", "arc", "writing", "say"]);

  const cases = [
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




  return (
    <div className="sp-root" style={spStyles.root}>
      <style>{spCSS}</style>

      {/* Sticky dot-nav */}
      <nav className="sp-dotnav" style={spStyles.dotnav}>
        <div style={spStyles.dotMark}>sb</div>
        <div className="sp-navlinks" style={spStyles.dotLinks}>
          {[["about", "About"], ["work", "Work"], ["arc", "Journey"], ["writing", "Notes"]].map(([id, label]) =>
          <a key={id} href={"#" + id} className={"sp-navlink" + (active === id ? " sp-navlink-on" : "")}>{label}</a>
          )}
        </div>
        <a className="sp-btn" style={spStyles.dotCta} href="#say">
          <span style={spStyles.avail}></span>Say hi
        </a>
      </nav>

      {/* HERO */}
      <section className="sp-hero sp-grain" style={spStyles.hero}>
        <div style={spStyles.heroGlow}></div>
        <div className="sp-rise" style={spStyles.heroInner}>
          <div style={spStyles.heroPill}>
            <span style={spStyles.nowDot}></span>
            {NOW.title} · <b style={{ fontWeight: 600 }}>{NOW.company}</b>
          </div>
          <h1 style={spStyles.heroH}>
            Hi, I'm <span style={spStyles.heroUnderline}>Sravanthi</span>.<br />
            I build products<br />
            that <span style={spStyles.heroClay}>move the number</span>.
          </h1>
          <p style={spStyles.heroSub}>
            Senior PM with 6+ years across e-commerce, logistics, marketplaces and sustainability. I turn messy operational problems into shipped products and measurable growth. Now at <b style={{ fontWeight: 600, color: "#2b1d12" }}>{NOW.company}</b>, building tech for India's waste-management ecosystem.
          </p>
          <div style={spStyles.heroCTAs}>
            <a href="#work" className="sp-btn" style={spStyles.ctaPrimary}>See the work →</a>
            <a href="mailto:bollapragadasravanthi8@gmail.com" className="sp-btn sp-btn-ghost" style={spStyles.ctaGhost}>Email me</a>
          </div>
          <div style={spStyles.trail}>
            <span style={spStyles.trailLabel}>Path so far</span>
            {["JNTU", "Accenture", "IIM Rohtak", "ElasticRun", NOW.company].map((n, i, a) =>
            <React.Fragment key={n}>
                <span style={i === a.length - 1 ? spStyles.trailNow : spStyles.trailItem}>{n}</span>
                {i < a.length - 1 && <span style={spStyles.trailSep}>→</span>}
              </React.Fragment>
            )}
          </div>
        </div>

        {/* Hero card stack */}
        <div className="sp-hero-stack sp-rise sp-rise-2" style={spStyles.heroStack}>
          <div className="sp-stack-card" style={{ ...spStyles.stackCard, ...spStyles.stackCard1 }}>
            <div style={spStyles.stackLabel}>Retailer Loyalty v1</div>
            <div style={spStyles.stackMetric}>+14%</div>
            <div style={spStyles.stackFoot}>MoM sales · 300K stores</div>
          </div>
          <div className="sp-stack-card" style={{ ...spStyles.stackCard, ...spStyles.stackCard2 }}>
            <div style={spStyles.stackLabel}>Sales App gamification</div>
            <div style={spStyles.stackMetric}>+36%</div>
            <div style={spStyles.stackFoot}>Sales · −12% attrition</div>
          </div>
          <div className="sp-stack-card" style={{ ...spStyles.stackCard, ...spStyles.stackCard3 }}>
            <div style={spStyles.stackLabel}>Mobile Kirana Bank</div>
            <div style={spStyles.stackMetric}>₹1.5Cr</div>
            <div style={spStyles.stackFoot}>Monthly GTV · and growing</div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div style={spStyles.marquee}>
        <div style={spStyles.marqueeTrack}>
          {Array.from({ length: 2 }).map((_, k) =>
          <div key={k} style={spStyles.marqueeSet}>
              <span>Product Strategy</span><span>✦</span>
              <span>Rural E-commerce</span><span>✦</span>
              <span>GenAI Integration</span><span>✦</span>
              <span>UI/UX</span><span>✦</span>
              <span>Incentive Design</span><span>✦</span>
              <span>Supply Chain</span><span>✦</span>
              <span>A/B Testing</span><span>✦</span>
              <span>0 → 1</span><span>✦</span>
            </div>
          )}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="sp-about sp-reveal" style={spStyles.about}>
        <div style={spStyles.aboutLeft}>
          <div className="sp-about-photo" style={spStyles.aboutPhoto}>
            <div style={spStyles.photoBlob}>
              <img src="assets/sravanthi.jpeg" alt="Sravanthi Bollapragada" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={spStyles.stickers}>
              <div style={{ ...spStyles.sticker, ...spStyles.stickerA }}>☕ tea, not coffee</div>
              <div style={{ ...spStyles.sticker, ...spStyles.stickerB }}>✈ field rides &gt; zoom</div>
              <div style={{ ...spStyles.sticker, ...spStyles.stickerC }}>🗣 4 languages</div>
            </div>
          </div>
        </div>
        <div style={spStyles.aboutRight}>
          <div style={spStyles.aboutKicker}><span style={spStyles.kickerNum}>01</span>About</div>
          <h2 style={spStyles.aboutH}>A PM who spent her first year<br />in the <em>warehouse</em>.</h2>
          <p>I started my journey at ElasticRun as a management trainee - where “learning the business” meant starting at the warehouse floor. Before I ever wrote a PRD, I rode along with field associates, sat inside kirana stores, and debated routes with dispatchers.</p>
          <p>That ground-level exposure shaped how I think about products: not as features, but as solutions to real, messy, on-the-ground problems. It’s still the lens I use for everything I build.</p>
          <p>Today I’m a {NOW.title} at {NOW.company}, bringing that same ground-up lens to {NOW.focus}.</p>
          <div className="sp-about-stats" style={spStyles.aboutStats}>
            <div style={{ ...spStyles.aboutStatItem, paddingLeft: 0 }}>
              <div style={spStyles.aboutStatV}>6<span style={spStyles.aboutStatPlus}>+</span></div>
              <div style={spStyles.aboutStatL}>Years in<br />product</div>
            </div>
            <div style={spStyles.aboutStatItem}>
              <div style={spStyles.aboutStatV}>5</div>
              <div style={spStyles.aboutStatL}>Industries<br />shipped in<sup style={spStyles.sup}>1</sup></div>
            </div>
            <div style={spStyles.aboutStatItem}>
              <div style={spStyles.aboutStatV}>B2B<span style={spStyles.aboutStatPlus}>+</span>B2C</div>
              <div style={spStyles.aboutStatL}>Platforms<br />owned</div>
            </div>
            <div style={{ ...spStyles.aboutStatItem, borderRight: "none" }}>
              <div style={spStyles.aboutStatV}>4</div>
              <div style={spStyles.aboutStatL}>Languages<br />spoken</div>
            </div>
          </div>
          <div style={spStyles.aboutStatsFoot}>
            <sup>1</sup> E-commerce · Logistics · Distribution · Supply chain · Sustainability
          </div>
        </div>
      </section>

      {/* NOW */}
      <section id="now" className="sp-now sp-reveal" style={spStyles.now}>
        <div style={spStyles.nowHead}>
          <div style={spStyles.sectionKicker}><span style={spStyles.kickerNum}>02</span>Now ✦ {NOW.company}, {NOW.since} —</div>
          <h2 style={spStyles.nowH}>Same lens, <em style={{ color: "#3d7a4a" }}>new ground</em>.</h2>
          <p style={spStyles.nowP}>At {NOW.company} I'm {NOW.focus}. Different industry, same kind of user: people doing physical work in the field, who need software that keeps up with them.</p>
        </div>
        <div className="sp-now-grid" style={spStyles.nowGrid}>
          {[
          { v: "₹80L", l: "potential annual savings", d: "Led the 0-to-1 build and rollout of an in-house logistics platform that replaced an external solution." },
          { v: "₹50Cr", l: "tender won", d: "Built the tech solution and product proposal behind Recykal's winning TASMAC bid for post-consumer bottle collection and incentives." }].
          map((x, i) =>
          <div key={i} className="sp-lift" style={spStyles.nowCard}>
              <div style={spStyles.nowV}>{x.v}</div>
              <div style={spStyles.nowL}>{x.l}</div>
              <p style={spStyles.nowD}>{x.d}</p>
            </div>
          )}
        </div>
      </section>

      {/* WORK — tabbed */}
      <section id="work" className="sp-work sp-reveal" style={spStyles.work}>
        <div style={spStyles.workHead}>
          <div style={spStyles.sectionKicker}><span style={spStyles.kickerNum}>03</span>Selected work ✦ ElasticRun, 2021 — 2026</div>
          <h2 style={spStyles.workH}>Three that moved the number.</h2>
        </div>

        <div style={spStyles.tabs}>
          {cases.map((c, i) =>
          <button
            key={i}
            onClick={() => setTab(i)}
            style={{
              ...spStyles.tab,
              ...(tab === i ? spStyles.tabActive : {})
            }}>
            
              <span style={spStyles.tabNum}>0{i + 1}</span>
              <span>{c.title}</span>
            </button>
          )}
        </div>

        <div className="sp-case-card" style={spStyles.caseCard}>
          <div style={spStyles.caseCardHead}>
            <div style={spStyles.caseChipRow}>
              <span style={spStyles.caseChip}>{cases[tab].chip}</span>
              <span style={spStyles.casePill}>{cases[tab].pill}</span>
            </div>
            <h3 style={spStyles.caseTitle}>{cases[tab].title}</h3>
            <p style={spStyles.caseHook}>{cases[tab].hook}</p>
          </div>

          <div style={spStyles.caseStats}>
            <div style={spStyles.caseStatsKicker}>
              <span>Impact</span>
              <span style={spStyles.caseStatsKickerLine}></span>
            </div>
            <div className="sp-case-stats-grid" style={spStyles.caseStatsGrid}>
              {cases[tab].stats.map((s, i) =>
              <div key={i} style={{ ...spStyles.caseStatItem, ...(i === 0 ? { borderLeft: "none", paddingLeft: 0 } : {}) }}>
                  <div style={spStyles.caseStatV}>{s.v}</div>
                  <div style={spStyles.caseStatL}>{s.l}</div>
                  {s.c && <div style={spStyles.caseStatC}>{s.c}</div>}
                </div>
              )}
            </div>
          </div>

          <div className="sp-case-steps" style={spStyles.caseSteps}>
            {cases[tab].steps.map((s, i) =>
            <div key={i} style={spStyles.caseStep}>
                <div style={spStyles.stepNum}>{s.n}</div>
                <h4 style={spStyles.stepH}>{s.h}</h4>
                <p style={spStyles.stepP}>{s.p}</p>
              </div>
            )}
          </div>

          {tab === 0 &&
          <div style={spStyles.casePreview}>
            <div style={spStyles.previewLabel}>
              Live prototype · before ↔ after
            </div>
            <div style={spStyles.mockupWrap}>
                <iframe
                src="Gamified Incentive Mockup.html"
                className="sp-mockup-frame"
                style={spStyles.mockupFrame}
                title="Gamified incentive mockup"
                loading="lazy" />
              
                <div style={spStyles.mockupCaption}>
                  <span style={spStyles.mockupCaptionKicker}>Interactive</span>
                  <span>Hit <b>Play Demo</b> to watch the cart fill and the three medals light up as daily targets are cleared. The left phone is what field reps saw before — a spreadsheet of 23 SKU targets. The right phone is the gamified rebuild.</span>
                </div>
              </div>
          </div>}
        </div>
      </section>

      {/* EXPERIENCE / TIMELINE */}
      <section id="arc" className="sp-xp sp-reveal" style={spStyles.xp}>
        <div style={spStyles.sectionKicker}><span style={spStyles.kickerNum}>04</span>The arc</div>
        <h2 style={spStyles.xpH}>How I got here.</h2>
        <p style={spStyles.xpLede}>Engineer → IT → MBA → Product Manager → sustainability. Each turn was a deliberate left-step toward the actual problem: building product for the people the internet hasn't reached yet.</p>

        <div style={spStyles.arcWrap}>
          {/* Curving SVG path with arrow markers, anchoring each node */}
          <svg viewBox="0 0 1200 360" preserveAspectRatio="none" className="sp-arc-svg" style={spStyles.arcSvg} aria-hidden="true">
            <defs>
              <marker id="arc-arrow" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="10" markerHeight="10" orient="auto">
                <path d="M0,0 L12,6 L0,12 L3,6 Z" fill="#c26b4a" />
              </marker>
            </defs>
            {/* Seven nodes spaced along x; alternating y for arc rhythm */}
            {Array.from({ length: 6 }).map((_, i) => {
              const w = 1200 / 7, x0 = w * (i + 0.5) + 14, x1 = w * (i + 1.5) - 14, cy = i % 2 === 0 ? 80 : 280;
              return <path key={i} d={`M ${x0},180 C ${x0 + w * 0.3},${cy} ${x1 - w * 0.3},${cy} ${x1},180`} stroke="#c26b4a" strokeWidth="2" strokeDasharray="6 6" fill="none" markerEnd="url(#arc-arrow)" />;
            })}
          </svg>

          <div className="sp-arc-grid" style={spStyles.arcGrid}>
            {[
            { d: "2014", chip: "Engineer", t: "B.Tech, JNTU Hyderabad", sub: "Electronics and Communication", icon: "🎓", up: true },
            { d: "2018", chip: "IT", t: "Accenture", sub: "App Dev Associate ", icon: "💼", up: false },
            { d: "2019", chip: "MBA", t: "IIM Rohtak", sub: "Marketing & Analytics", icon: "📚", up: true },
            { d: "2021", chip: "Mgmt trainee", t: "ElasticRun", sub: "Rural commerce operations", icon: "🚛", up: false },
            { d: "2022", chip: "PM", t: "ElasticRun", sub: "Field sales tooling", icon: "📱", up: true },
            { d: "2024", chip: "Senior PM", t: "ElasticRun", sub: "B2B and B2C commerce platforms", icon: "⭐", up: false },
            { d: NOW.since, chip: "Senior PM", t: NOW.company, sub: "Waste management and circular economy", icon: "♻", up: true, current: true }].
            map((x, i) =>
            <div key={i} className="sp-arc-node" style={{ ...spStyles.arcNode, ...(x.up ? spStyles.arcNodeUp : spStyles.arcNodeDown) }}>
                {x.up &&
              <div className="sp-arc-card" style={{ ...spStyles.arcCard, ...(x.current ? spStyles.arcCardCurrent : {}) }}>
                  <div style={spStyles.arcCardHead}>
                    <span style={spStyles.arcChip}>{x.chip}</span>
                    <span style={spStyles.arcDate}>{x.d}</span>
                  </div>
                  <div style={spStyles.arcTitle}>{x.t}</div>
                  <div style={spStyles.arcSub}>{x.sub}</div>
                </div>}
                <div className="sp-arc-dot" style={{ ...spStyles.arcDot, ...(x.current ? spStyles.arcDotCurrent : {}) }}>
                  {x.current && <span style={spStyles.arcPulse}></span>}
                </div>
                {!x.up &&
              <div className="sp-arc-card" style={{ ...spStyles.arcCard, ...(x.current ? spStyles.arcCardCurrent : {}) }}>
                  <div style={spStyles.arcCardHead}>
                    <span style={spStyles.arcChip}>{x.chip}</span>
                    <span style={spStyles.arcDate}>{x.d}</span>
                  </div>
                  <div style={spStyles.arcTitle}>{x.t}</div>
                  <div style={spStyles.arcSub}>{x.sub}</div>
                </div>}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="sp-skills sp-reveal" style={spStyles.skills}>
        <div style={spStyles.sectionKicker}><span style={spStyles.kickerNum}>05</span>Toolkit</div>
        <h2 style={spStyles.skillsH}>What I'm good at.</h2>
        <div className="sp-skill-groups" style={spStyles.skillGroups}>
          {[
          { h: "Strategy", c: "#f5d892", items: ["Product Strategy", "Roadmapping", "OKRs & KPIs", "GTM Strategy", "0 → 1"] },
          { h: "Discovery", c: "#e8c9b0", items: ["User Research", "Field Research", "A/B Testing", "Product Analytics", "Data storytelling"] },
          { h: "Craft", c: "#ffffff", items: ["UI/UX", "Incentive Design", "GenAI", "Figma", "PRDs"] },
          { h: "Delivery", c: "#fdf6e4", items: ["Agile / Scrum", "Backlog Prioritization", "Stakeholder Mgmt", "Jira & Confluence", "Mixpanel"] }].
          map((g) =>
          <div key={g.h} className="sp-lift" style={{ ...spStyles.skillGroup, background: g.c }}>
              <div style={spStyles.skillGroupH}>{g.h}</div>
              {g.items.map((s) => <div key={s} style={spStyles.skillItem}>{s}</div>)}
            </div>
          )}
        </div>
      </section>

      {/* WRITING */}
      <section id="writing" className="sp-writing sp-reveal" style={spStyles.writing}>
        <div style={spStyles.sectionKicker}><span style={spStyles.kickerNum}>06</span>Notes</div>
        <h2 style={spStyles.writingH}>Things I'm thinking about.</h2>
        <div className="sp-notes-grid" style={spStyles.notesGrid}>
          {notes.map((n, i) =>
          <button
            key={i}
            onClick={() => setOpenNote(openNote === i ? null : i)}
            className="sp-lift" style={{ ...spStyles.noteCard, ...(openNote === i ? spStyles.noteCardActive : {}) }}>
            
              <div style={spStyles.noteMeta}>{readTime(n.body)} · {n.m.split(" · ")[1]}</div>
              <h4 style={spStyles.noteT}>{n.t}</h4>
              <p style={spStyles.noteD}>{n.d}</p>
              <div style={spStyles.noteArrow}>{openNote === i ? "Close ↑" : "Read →"}</div>
            </button>
          )}
        </div>
        {openNote !== null &&
        <article className="sp-essay" style={spStyles.essay}>
          <div style={spStyles.essayMeta}>{readTime(notes[openNote].body)} · {notes[openNote].m.split(" · ")[1]}</div>
          <h3 style={spStyles.essayH}>{notes[openNote].t}</h3>
          <p style={spStyles.essayLede}>{notes[openNote].d}</p>
          {notes[openNote].body.map((para, pi) =>
          para.h ?
          <h4 key={pi} style={spStyles.essaySub}>{para.h}</h4> :
          <p key={pi} style={spStyles.essayP}>{para.p}</p>
          )}
          <div style={spStyles.essayFoot}>— Sravanthi · {notes[openNote].date}</div>
        </article>}
      </section>

      {/* CONTACT */}
      <section id="say" className="sp-contact sp-grain" style={spStyles.contact}>
        <div style={spStyles.contactBlob}></div>
        <div style={spStyles.contactInner}>
          <h2 style={spStyles.contactH}>Say hi 👋</h2>
          <p style={spStyles.contactSub}>Building something in supply chain, sustainability or rural commerce? Want to swap field stories? My inbox is open.</p>
          <a href="mailto:bollapragadasravanthi8@gmail.com" style={spStyles.contactBig}>
            bollapragadasravanthi8@gmail.com
          </a>
          <div style={spStyles.contactLinks}>
            <a href="https://www.linkedin.com/in/sai-sravanthi-bollapragada/" target="_blank" rel="noopener noreferrer">LinkedIn →</a>
            <a href="assets/SravanthiB_Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé ↓</a>
          </div>
        </div>
        <div className="sp-contact-foot" style={spStyles.contactFoot}>
          <span>© Sravanthi Bollapragada · {new Date().getFullYear()}</span>
          <span>Made with chai &amp; curiosity</span>
        </div>
      </section>
    </div>);

};

const spCSS = `
  @keyframes spMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes spRise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
  @keyframes spNowPulse { 0% { box-shadow: 0 0 0 0 #3d8b4a66; } 100% { box-shadow: 0 0 0 8px #3d8b4a00; } }
  html { scroll-behavior: smooth; scroll-padding-top: 96px; }
  .sp-root a:focus-visible, .sp-root button:focus-visible { outline: 2px solid #c26b4a; outline-offset: 3px; border-radius: 999px; }

  /* entrance + scroll reveal */
  .sp-rise { animation: spRise 0.8s cubic-bezier(.2,.7,.2,1) both; }
  .sp-rise-2 { animation-delay: 0.15s; }
  .sp-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.8s cubic-bezier(.2,.7,.2,1), transform 0.8s cubic-bezier(.2,.7,.2,1); }
  .sp-reveal.sp-in { opacity: 1; transform: none; }

  /* soft paper grain */
  .sp-grain { position: relative; }
  .sp-grain::after {
    content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.35; mix-blend-mode: multiply; z-index: 1;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.17 0 0 0 0 0.11 0 0 0 0 0.07 0 0 0 0.09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  }
  .sp-contact.sp-grain::after { mix-blend-mode: screen; opacity: 0.25; }

  /* nav */
  .sp-navlink { text-decoration: none; padding: 6px 12px; border-radius: 999px; opacity: 0.75; transition: background 0.2s, opacity 0.2s; }
  .sp-navlink:hover { opacity: 1; background: #fdf6e414; }
  .sp-navlink-on { opacity: 1; background: #fdf6e41f; }

  /* buttons + cards */
  .sp-btn { transition: transform 0.2s, box-shadow 0.2s, background 0.2s; }
  .sp-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px #2b1d1226; }
  .sp-btn-ghost:hover { background: #ffffff; }
  .sp-lift { transition: transform 0.25s cubic-bezier(.2,.7,.2,1), box-shadow 0.25s; }
  .sp-lift:hover { transform: translateY(-4px); box-shadow: 0 16px 34px #2b1d121f; }
  .sp-stack-card { transform: rotate(var(--r)); transition: transform 0.45s cubic-bezier(.2,.7,.2,1), box-shadow 0.45s; }
  .sp-hero-stack:hover .sp-stack-card { transform: translate(var(--fx), var(--fy)) rotate(calc(var(--r) * 1.6)); box-shadow: 0 20px 44px #2b1d1226; }
  .sp-hero-stack .sp-stack-card:hover { transform: translate(var(--fx), calc(var(--fy) - 10px)) rotate(0deg) scale(1.04); z-index: 5; }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .sp-root *, .sp-root *::after { animation: none !important; transition: none !important; }
    .sp-reveal { opacity: 1; transform: none; }
  }
  .sp-root *::selection { background: #c26b4a; color: #fffaee; }
  .sp-root img, .sp-root iframe { max-width: 100%; }

  /* ---------- Tablet (<=1024px) ---------- */
  @media (max-width: 1024px) {
    .sp-hero { grid-template-columns: 1fr !important; padding: 48px 32px 64px !important; gap: 40px !important; }
    .sp-hero h1 { font-size: 72px !important; }
    .sp-about { grid-template-columns: 1fr !important; padding: 72px 32px !important; gap: 48px !important; }
    .sp-about-photo { margin: 0 auto; }
    .sp-work, .sp-xp, .sp-skills, .sp-writing { padding: 72px 32px !important; }
    .sp-contact { padding: 72px 32px 40px !important; }
    .sp-case-card { padding: 36px !important; }
    .sp-now { padding: 72px 32px !important; }
    .sp-skill-groups { grid-template-columns: repeat(2, 1fr) !important; }
    .sp-arc-grid { grid-template-columns: repeat(3, 1fr) !important; row-gap: 24px; height: auto !important; }
    .sp-arc-svg { display: none !important; }
    .sp-arc-node { height: auto !important; padding: 12px 0 !important; justify-content: flex-start !important; }
    .sp-arc-card { margin: 12px 0 !important; }
    .sp-arc-dot { position: relative !important; top: auto !important; left: auto !important; transform: none !important; margin: 8px auto !important; }
  }

  /* ---------- Mobile (<=720px) ---------- */
  @media (max-width: 720px) {
    .sp-dotnav { margin: 12px !important; padding: 8px 8px 8px 14px !important; }
    .sp-dotnav > div:nth-child(2) { gap: 14px !important; font-size: 12px !important; }
    .sp-dotnav > a { font-size: 12px !important; padding: 6px 12px !important; }

    .sp-hero { padding: 24px 20px 40px !important; gap: 28px !important; }
    .sp-hero h1 { font-size: 44px !important; line-height: 1.05 !important; }
    .sp-hero p { font-size: 16px !important; }

    .sp-hero-stack { height: 320px !important; width: 100%; max-width: 320px; margin: 0 auto; }
    .sp-hero-stack > div { width: 220px !important; padding: 18px !important; }
    .sp-hero-stack > div:nth-child(1) { top: 0 !important; left: 0 !important; right: auto !important; }
    .sp-hero-stack > div:nth-child(2) { top: 100px !important; left: auto !important; right: 0 !important; }
    .sp-hero-stack > div:nth-child(3) { top: 200px !important; left: 20px !important; right: auto !important; }
    .sp-hero-stack > div > div:nth-child(2) { font-size: 48px !important; }

    .sp-about { padding: 56px 20px !important; gap: 36px !important; }
    .sp-about-photo, .sp-about-photo > div:first-child { width: 260px !important; }
    .sp-about-photo > div:first-child { height: 320px !important; }
    .sp-about h2 { font-size: 36px !important; }
    .sp-about-stats { grid-template-columns: repeat(2, 1fr) !important; row-gap: 24px !important; }
    .sp-about-stats > div { padding-left: 16px !important; padding-right: 16px !important; }
    .sp-about-stats > div:nth-child(odd) { padding-left: 0 !important; }
    .sp-about-stats > div:nth-child(even) { border-right: none !important; }
    .sp-about-stats > div > div:first-child { font-size: 38px !important; }

    .sp-work, .sp-xp, .sp-skills, .sp-writing { padding: 56px 20px !important; }
    .sp-work h2, .sp-xp h2, .sp-skills h2, .sp-writing h2 { font-size: 38px !important; }

    .sp-case-card { padding: 22px !important; border-radius: 22px !important; }
    .sp-case-card h3 { font-size: 32px !important; }
    .sp-case-card > div:first-child p { font-size: 16px !important; }
    .sp-case-stats-grid { grid-template-columns: 1fr !important; row-gap: 18px !important; }
    .sp-case-stats-grid > div { border-left: none !important; border-top: 1px solid #c26b4a33; padding: 14px 0 0 !important; }
    .sp-case-stats-grid > div:first-child { border-top: none !important; padding-top: 0 !important; }
    .sp-case-stats-grid > div > div:first-child { font-size: 40px !important; }
    .sp-case-steps { grid-template-columns: 1fr !important; gap: 14px !important; }
    .sp-mockup-frame { height: 520px !important; border-radius: 18px !important; }

    .sp-arc-grid { grid-template-columns: 1fr !important; gap: 14px; }
    .sp-arc-node { flex-direction: row !important; align-items: center !important; gap: 14px !important; padding: 0 !important; }
    .sp-arc-card { width: 100% !important; max-width: none !important; margin: 0 !important; }
    .sp-arc-dot { margin: 0 !important; flex-shrink: 0; }

    .sp-notes-grid { grid-template-columns: 1fr !important; }
    .sp-now { padding: 56px 20px !important; }
    .sp-now h2 { font-size: 38px !important; }
    .sp-now-grid { grid-template-columns: 1fr !important; }
    .sp-skill-groups { grid-template-columns: 1fr !important; }
    .sp-navlinks { display: none !important; }
    .sp-essay { padding: 28px 22px !important; border-radius: 22px !important; }
    .sp-essay h3 { font-size: 30px !important; }

    .sp-contact { padding: 56px 20px 32px !important; }
    .sp-contact h2 { font-size: 64px !important; }
    .sp-contact > div:nth-child(2) > p { font-size: 17px !important; }
    .sp-contact > div:nth-child(2) > a { font-size: 22px !important; word-break: break-all; line-height: 1.3; display: inline-block; }
    .sp-contact-foot { flex-direction: column !important; gap: 6px; text-align: left; margin-top: 56px !important; }
  }
`;

const spStyles = {
  root: {
    fontFamily: "'Instrument Sans', 'Inter', system-ui, sans-serif",
    background: "#fdf6e4",
    color: "#2b1d12",
    width: "100%",
    minHeight: "100%"
  },
  dotnav: {
    position: "sticky", top: 16, margin: "16px 24px", zIndex: 20,
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "10px 10px 10px 20px",
    background: "#2b1d12", color: "#fdf6e4", borderRadius: 999,
    boxShadow: "0 10px 30px #2b1d1220"
  },
  dotMark: { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 22 },
  dotLinks: { display: "flex", gap: 28, fontSize: 14 },
  dotCta: {
    display: "flex", alignItems: "center", gap: 8,
    background: "#f5d892", color: "#2b1d12", padding: "8px 16px", borderRadius: 999,
    fontSize: 13, fontWeight: 500, textDecoration: "none"
  },
  avail: { width: 8, height: 8, borderRadius: "50%", background: "#3d8b4a", boxShadow: "0 0 0 3px #3d8b4a33" },

  hero: {
    position: "relative", padding: "64px 64px 80px", overflow: "hidden",
    display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 48, alignItems: "center"
  },
  heroGlow: {
    position: "absolute", top: "-200px", right: "-100px", width: 600, height: 600,
    background: "radial-gradient(circle, #f5d89288 0%, transparent 70%)", pointerEvents: "none"
  },
  heroInner: { position: "relative", zIndex: 2 },
  heroPill: {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "6px 14px", background: "#fff", border: "1px solid #2b1d1218",
    borderRadius: 999, fontSize: 13, marginBottom: 28
  },
  nowDot: { width: 8, height: 8, borderRadius: "50%", background: "#3d8b4a", animation: "spNowPulse 1.8s ease-out infinite" },
  kickerNum: { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 16, letterSpacing: 0, marginRight: 10, color: "#2b1d1266", textTransform: "none" },
  trail: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 36, fontSize: 13, color: "#2b1d1299" },
  trailLabel: { fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", marginRight: 6, color: "#c26b4a", fontWeight: 600 },
  trailItem: {},
  trailNow: { color: "#2b1d12", fontWeight: 600, background: "#ffffff", border: "1px solid #3d8b4a55", padding: "3px 10px", borderRadius: 999 },
  trailSep: { opacity: 0.4 },

  now: { padding: "96px 64px", background: "linear-gradient(180deg, #fdf6e4 0%, #eef3e6 100%)" },
  nowHead: { maxWidth: 760, marginBottom: 40 },
  nowH: { fontFamily: "'Instrument Serif', serif", fontSize: 64, fontWeight: 400, lineHeight: 1.05, margin: "0 0 16px", letterSpacing: "-0.03em" },
  nowP: { fontSize: 18, lineHeight: 1.55, color: "#2b1d12bb", margin: 0, textWrap: "pretty" },
  nowGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 },
  nowCard: { background: "#fff", borderRadius: 24, padding: 32, border: "1px solid #3d7a4a22" },
  nowV: { fontFamily: "'Instrument Serif', serif", fontSize: 64, lineHeight: 1, letterSpacing: "-0.03em", color: "#3d7a4a" },
  nowL: { fontSize: 14, fontWeight: 600, marginTop: 8, marginBottom: 12 },
  nowD: { fontSize: 15, lineHeight: 1.55, color: "#2b1d12bb", margin: 0, textWrap: "pretty" },

  skillGroups: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 },
  skillGroup: { borderRadius: 22, padding: "24px 24px 18px", border: "1px solid #2b1d1218" },
  skillGroupH: { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 26, marginBottom: 14, color: "#2b1d12" },
  skillItem: { fontSize: 15, padding: "9px 0", borderTop: "1px solid #2b1d1214" },
  pillDot: { width: 6, height: 6, borderRadius: "50%", background: "#c26b4a" },
  heroH: {
    fontFamily: "'Instrument Serif', serif", fontWeight: 400,
    fontSize: 100, lineHeight: 1.02, letterSpacing: "-0.035em", margin: "0 0 24px"
  },
  heroUnderline: {
    position: "relative", fontStyle: "italic",
    background: "linear-gradient(transparent 70%, #f5d892 70%)",
    padding: "0 4px"
  },
  heroClay: { color: "#c26b4a", fontStyle: "italic" },
  heroSub: { fontSize: 20, lineHeight: 1.5, maxWidth: 560, color: "#2b1d12cc", marginBottom: 32, textWrap: "pretty" },
  heroCTAs: { display: "flex", gap: 14 },
  ctaPrimary: {
    background: "#2b1d12", color: "#fdf6e4", padding: "16px 26px", borderRadius: 999,
    textDecoration: "none", fontSize: 15, fontWeight: 500
  },
  ctaGhost: {
    background: "transparent", color: "#2b1d12", padding: "16px 26px", borderRadius: 999,
    textDecoration: "none", fontSize: 15, fontWeight: 500, border: "1px solid #2b1d1233"
  },

  heroStack: { position: "relative", height: 420, zIndex: 2, cursor: "default" },
  stackCard: {
    position: "absolute", width: 260, padding: 22, borderRadius: 20,
    boxShadow: "0 12px 36px #2b1d1218, inset 0 1px 0 #ffffff80"
  },
  stackCard1: { top: 0, right: 120, background: "#ffffff", "--r": "-6deg", "--fx": "-24px", "--fy": "-10px" },
  stackCard2: { top: 130, right: 20, background: "#f5d892", "--r": "4deg", "--fx": "18px", "--fy": "0px" },
  stackCard3: { top: 270, right: 160, background: "#c26b4a", color: "#fffaee", "--r": "-3deg", "--fx": "-8px", "--fy": "14px" },
  stackLabel: { fontSize: 12, opacity: 0.7, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 },
  stackMetric: { fontFamily: "'Instrument Serif', serif", fontSize: 64, lineHeight: 1, letterSpacing: "-0.03em" },
  stackFoot: { fontSize: 13, opacity: 0.7, marginTop: 10 },

  marquee: {
    background: "#2b1d12", color: "#fdf6e4", padding: "20px 0", overflow: "hidden",
    borderTop: "1px solid #00000020", borderBottom: "1px solid #00000020"
  },
  marqueeTrack: { display: "flex", width: "max-content", animation: "spMarquee 40s linear infinite" },
  marqueeSet: {
    display: "flex", gap: 32, paddingRight: 32, fontSize: 22,
    fontFamily: "'Instrument Serif', serif", fontStyle: "italic", whiteSpace: "nowrap"
  },

  about: {
    padding: "96px 64px", display: "grid",
    gridTemplateColumns: "440px 1fr", gap: 80, alignItems: "center"
  },
  aboutLeft: {},
  aboutPhoto: { position: "relative", width: 360 },
  photoBlob: {
    width: 360, height: 420, background: "#fae8c2",
    borderRadius: "48% 52% 60% 40% / 52% 48% 55% 45%",
    overflow: "hidden", position: "relative",
    border: "1px solid #2b1d1218"
  },
  photoHint: {
    position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)",
    fontSize: 13, color: "#c26b4a", background: "#fff", padding: "6px 12px", borderRadius: 999
  },
  stickers: { position: "absolute", inset: 0, pointerEvents: "none" },
  sticker: {
    position: "absolute", padding: "8px 14px", borderRadius: 999,
    fontSize: 13, background: "#fff", boxShadow: "0 6px 16px #2b1d1218",
    border: "1px solid #2b1d1212"
  },
  stickerA: { top: -10, left: -20, transform: "rotate(-8deg)", background: "#f5d892" },
  stickerB: { top: 160, right: -30, transform: "rotate(6deg)" },
  stickerC: { bottom: 20, left: -30, transform: "rotate(-4deg)", background: "#e8c9b0" },

  aboutRight: { maxWidth: 640 },
  aboutKicker: { fontSize: 13, color: "#c26b4a", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 },
  aboutH: { fontFamily: "'Instrument Serif', serif", fontSize: 56, lineHeight: 1.05, fontWeight: 400, margin: "0 0 28px", letterSpacing: "-0.025em" },
  aboutStats: {
    display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0,
    marginTop: 36, paddingTop: 28, borderTop: "1px solid #2b1d1222",
    alignItems: "end"
  },
  aboutStatItem: {
    display: "flex", flexDirection: "column", gap: 10,
    paddingRight: 20, borderRight: "1px solid #2b1d1218",
    paddingLeft: 20
  },
  aboutStatV: {
    fontFamily: "'Instrument Serif', serif",
    fontSize: 52, lineHeight: 1, letterSpacing: "-0.03em",
    color: "#2b1d12",
    display: "flex", alignItems: "baseline"
  },
  aboutStatPlus: {
    fontSize: 28, color: "#c26b4a", marginLeft: 2, lineHeight: 1
  },
  aboutStatL: {
    fontSize: 13, lineHeight: 1.4, color: "#2b1d12aa",
    letterSpacing: "0.02em"
  },
  sup: { color: "#c26b4a", fontSize: 10, marginLeft: 2, fontWeight: 500 },
  aboutStatsFoot: {
    marginTop: 18, fontSize: 12, color: "#2b1d1288",
    letterSpacing: "0.01em", fontStyle: "italic"
  },

  sectionKicker: { fontSize: 13, color: "#c26b4a", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 },

  work: { padding: "96px 64px", background: "#fdf2dc" },
  workHead: { marginBottom: 40 },
  workH: { fontFamily: "'Instrument Serif', serif", fontSize: 72, fontWeight: 400, lineHeight: 1.05, margin: 0, letterSpacing: "-0.03em" },

  tabs: { display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" },
  tab: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "14px 20px", borderRadius: 999,
    background: "#fff", border: "1px solid #2b1d1218", cursor: "pointer",
    fontFamily: "inherit", fontSize: 15, color: "#2b1d12",
    transition: "all 0.2s"
  },
  tabActive: { background: "#2b1d12", color: "#fdf6e4", borderColor: "#2b1d12" },
  tabNum: { fontSize: 11, opacity: 0.6 },

  caseCard: {
    background: "#fff", borderRadius: 32, padding: 48,
    border: "1px solid #2b1d1218"
  },
  caseCardHead: { marginBottom: 32 },
  caseChipRow: { display: "flex", gap: 10, marginBottom: 20 },
  caseChip: { padding: "4px 12px", borderRadius: 999, background: "#f5d892", fontSize: 12, fontWeight: 500 },
  casePill: { padding: "4px 12px", borderRadius: 999, background: "#fdf2dc", fontSize: 12, color: "#2b1d12aa" },
  caseTitle: { fontFamily: "'Instrument Serif', serif", fontSize: 56, lineHeight: 1.02, fontWeight: 400, margin: "0 0 16px", letterSpacing: "-0.025em" },
  caseHook: { fontSize: 19, lineHeight: 1.5, color: "#2b1d12cc", margin: 0, textWrap: "pretty" },

  caseStats: {
    background: "linear-gradient(160deg, #fdf6e4 0%, #f5d89255 100%)",
    borderRadius: 20, padding: "20px 28px 22px",
    border: "1px solid #c26b4a22", marginBottom: 40
  },
  caseStatsKicker: {
    fontSize: 11, fontWeight: 600, color: "#c26b4a",
    letterSpacing: "0.14em", textTransform: "uppercase",
    marginBottom: 16, display: "flex", alignItems: "center", gap: 16
  },
  caseStatsKickerLine: { flex: 1, height: 1, background: "#c26b4a44", borderTop: "1px dashed #c26b4a66", border: "none", borderRadius: 1 },
  caseStatsGrid: {
    display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0
  },
  caseStatItem: {
    padding: "2px 20px",
    borderLeft: "1px solid #c26b4a33",
    display: "flex", flexDirection: "column", gap: 4
  },
  caseStatV: {
    fontFamily: "'Instrument Serif', serif", fontSize: 48, lineHeight: 1,
    color: "#c26b4a", letterSpacing: "-0.02em", fontWeight: 400
  },
  caseStatL: { fontSize: 14, color: "#2b1d12", fontWeight: 600, marginTop: 4 },
  caseStatC: { fontSize: 12, color: "#2b1d1288", fontStyle: "italic" },

  caseSteps: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 40 },
  caseStep: { padding: 24, background: "#fdf6e4", borderRadius: 20 },
  stepNum: { fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 32, color: "#c26b4a", marginBottom: 8 },
  stepH: { fontFamily: "'Instrument Serif', serif", fontSize: 22, margin: "0 0 8px", fontWeight: 400 },
  stepP: { fontSize: 15, lineHeight: 1.5, color: "#2b1d12bb", margin: 0, textWrap: "pretty" },

  casePreview: { borderTop: "1px dashed #2b1d1233", paddingTop: 32 },
  previewLabel: { fontSize: 12, color: "#2b1d1266", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 },
  previewBox: { display: "grid", gridTemplateColumns: "280px 1fr", gap: 32, alignItems: "center" },
  previewPhone: {
    background: "linear-gradient(145deg, #2b1d12 0%, #3d2a1c 100%)", color: "#fdf6e4",
    borderRadius: 36, padding: 28, height: 360, display: "flex", flexDirection: "column",
    position: "relative", overflow: "hidden"
  },
  phoneHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 20, opacity: 0.6 },
  phoneDot: { width: 8, height: 8, borderRadius: "50%", background: "#fdf6e4" },
  phoneBar: { flex: 1, height: 2, background: "#fdf6e4" },
  phoneBig: { fontFamily: "'Instrument Serif', serif", fontSize: 80, lineHeight: 1, color: "#f5d892", letterSpacing: "-0.03em" },
  phoneLabel: { fontSize: 14, opacity: 0.7, marginTop: 6 },
  phoneBars: { display: "flex", gap: 10, alignItems: "flex-end", flex: 1, marginTop: 24 },
  phoneBarItem: { flex: 1, background: "#c26b4a", borderRadius: "4px 4px 0 0", minHeight: 8 },
  previewNote: { fontSize: 15, lineHeight: 1.6, color: "#2b1d12aa", textWrap: "pretty" },

  mockupWrap: {
    display: "flex", flexDirection: "column", gap: 20
  },
  mockupFrame: {
    width: "100%", height: 820, border: "1px solid #2b1d1222",
    borderRadius: 24, background: "#0f172a", display: "block"
  },
  mockupCaption: {
    display: "flex", gap: 16, alignItems: "flex-start",
    padding: "18px 22px", background: "#fdf2dc",
    borderRadius: 16, border: "1px solid #2b1d1218",
    fontSize: 14, lineHeight: 1.55, color: "#2b1d12cc", textWrap: "pretty"
  },
  mockupCaptionKicker: {
    flexShrink: 0, fontSize: 11, fontWeight: 600, letterSpacing: "0.1em",
    textTransform: "uppercase", color: "#c26b4a",
    padding: "4px 10px", background: "#fff", borderRadius: 999,
    border: "1px solid #c26b4a44", alignSelf: "flex-start"
  },

  xp: { padding: "96px 64px", background: "linear-gradient(180deg, #faf2e0 0%, #f5d89244 100%)" },
  xpH: { fontFamily: "'Instrument Serif', serif", fontSize: 64, fontWeight: 400, lineHeight: 1.05, margin: "0 0 16px", letterSpacing: "-0.03em" },
  xpLede: { fontSize: 18, lineHeight: 1.5, color: "#2b1d12aa", maxWidth: 640, margin: "0 0 64px", textWrap: "pretty" },

  arcWrap: { position: "relative", width: "100%", paddingTop: 24, paddingBottom: 24 },
  arcSvg: { position: "absolute", top: 0, left: 0, width: "100%", height: 360, pointerEvents: "none", zIndex: 1 },
  arcGrid: { position: "relative", display: "grid", gridTemplateColumns: "repeat(7, 1fr)", height: 360, zIndex: 2 },
  arcNode: { position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" },
  arcNodeUp: { justifyContent: "flex-start", paddingTop: 10 },
  arcNodeDown: { justifyContent: "flex-end", paddingBottom: 10 },
  arcCard: {
    background: "#fff", borderRadius: 16, padding: "14px 16px", border: "1px solid #2b1d1218",
    boxShadow: "0 6px 18px #2b1d1212", width: "88%", maxWidth: 200, marginBottom: 36, marginTop: 36
  },
  arcCardCurrent: { background: "#f5d892", borderColor: "#c26b4a", boxShadow: "0 8px 24px #c26b4a44" },
  arcCardHead: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  arcChip: {
    fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
    color: "#c26b4a", background: "#c26b4a14", padding: "3px 8px", borderRadius: 999
  },
  arcDate: { fontSize: 11, color: "#2b1d1288", fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: 14 },
  arcTitle: { fontSize: 15, fontWeight: 600, lineHeight: 1.2, marginBottom: 3 },
  arcSub: { fontSize: 12, lineHeight: 1.35, color: "#2b1d12aa" },
  arcDot: {
    position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
    width: 18, height: 18, borderRadius: "50%", background: "#2b1d12", border: "4px solid #faf2e0",
    boxShadow: "0 0 0 2px #c26b4a", zIndex: 3
  },
  arcDotCurrent: { background: "#c26b4a", boxShadow: "0 0 0 2px #2b1d12", width: 22, height: 22 },
  arcPulse: {
    position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
    width: 22, height: 22, borderRadius: "50%", border: "2px solid #c26b4a",
    animation: "arcPulse 1.6s ease-out infinite"
  },

  skills: { padding: "96px 64px", background: "#fdf2dc" },
  skillsH: { fontFamily: "'Instrument Serif', serif", fontSize: 64, fontWeight: 400, lineHeight: 1.05, margin: "0 0 32px", letterSpacing: "-0.03em" },
  chipCloud: { display: "flex", flexWrap: "wrap", gap: 10 },
  chip: {
    padding: "10px 20px", borderRadius: 999, fontSize: 15,
    border: "1px solid #2b1d1218"
  },

  writing: { padding: "96px 64px" },
  writingH: { fontFamily: "'Instrument Serif', serif", fontSize: 64, fontWeight: 400, lineHeight: 1.05, margin: "0 0 48px", letterSpacing: "-0.03em" },
  notesGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 },
  noteCard: {
    display: "block", padding: 28, borderRadius: 20,
    background: "#fff", border: "1px solid #2b1d1218", textDecoration: "none", color: "inherit",
    transition: "all 0.2s", cursor: "pointer", textAlign: "left",
    fontFamily: "inherit", width: "100%"
  },
  noteCardActive: {
    background: "#f5d892", borderColor: "#c26b4a", transform: "translateY(-2px)",
    boxShadow: "0 12px 28px #2b1d1222"
  },
  essay: {
    marginTop: 32, padding: "48px 56px", borderRadius: 28,
    background: "#fff", border: "1px solid #2b1d1222",
    maxWidth: 760, marginLeft: "auto", marginRight: "auto",
    boxShadow: "0 8px 28px #2b1d1212"
  },
  essayMeta: { fontSize: 12, color: "#c26b4a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16, fontWeight: 500 },
  essayH: { fontFamily: "'Instrument Serif', serif", fontSize: 44, fontWeight: 400, lineHeight: 1.05, margin: "0 0 16px", letterSpacing: "-0.025em" },
  essayLede: { fontSize: 19, lineHeight: 1.5, color: "#2b1d12bb", margin: "0 0 32px", textWrap: "pretty", fontStyle: "italic" },
  essaySub: { fontFamily: "'Instrument Serif', serif", fontSize: 24, fontWeight: 400, margin: "28px 0 12px", letterSpacing: "-0.01em" },
  essayP: { fontSize: 16, lineHeight: 1.7, color: "#2b1d12cc", margin: "0 0 16px", textWrap: "pretty" },
  essayFoot: { marginTop: 32, paddingTop: 20, borderTop: "1px dashed #2b1d1233", fontSize: 13, color: "#2b1d1288", fontStyle: "italic" },
  noteMeta: { fontSize: 12, color: "#c26b4a", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 },
  noteT: { fontFamily: "'Instrument Serif', serif", fontSize: 30, fontWeight: 400, lineHeight: 1.1, margin: "0 0 12px", letterSpacing: "-0.02em" },
  noteD: { fontSize: 15, lineHeight: 1.5, color: "#2b1d12aa", margin: "0 0 20px", textWrap: "pretty" },
  noteArrow: { fontSize: 14, color: "#c26b4a", fontWeight: 500 },

  contact: {
    padding: "96px 64px 48px", background: "#2b1d12", color: "#fdf6e4",
    position: "relative", overflow: "hidden"
  },
  contactBlob: {
    position: "absolute", bottom: -100, right: -100, width: 500, height: 500,
    background: "radial-gradient(circle, #c26b4a44 0%, transparent 70%)"
  },
  contactInner: { position: "relative", zIndex: 2, maxWidth: 900 },
  contactH: { fontFamily: "'Instrument Serif', serif", fontSize: 120, fontWeight: 400, lineHeight: 1, margin: "0 0 24px", letterSpacing: "-0.04em" },
  contactSub: { fontSize: 22, lineHeight: 1.5, color: "#fdf6e4cc", maxWidth: 640, marginBottom: 40, textWrap: "pretty" },
  contactBig: {
    display: "inline-block", fontFamily: "'Instrument Serif', serif", fontSize: 48,
    fontStyle: "italic", color: "#f5d892", textDecoration: "none",
    borderBottom: "2px solid #f5d89255", paddingBottom: 6, letterSpacing: "-0.02em"
  },
  contactLinks: { display: "flex", gap: 24, marginTop: 48, fontSize: 16 },
  contactFoot: {
    position: "relative", zIndex: 2,
    display: "flex", justifyContent: "space-between",
    marginTop: 96, paddingTop: 24, borderTop: "1px solid #fdf6e422",
    fontSize: 13, color: "#fdf6e488"
  }
};

window.SoftpopPortfolio = SoftpopPortfolio;