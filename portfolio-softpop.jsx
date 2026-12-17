// Direction 2: Modern Softpop — butter + clay, rounded, personality-forward

const SoftpopPortfolio = () => {
  const [tab, setTab] = React.useState(0);
  const [openNote, setOpenNote] = React.useState(null);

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
        <div style={spStyles.dotLinks}>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#writing">Notes</a>
          <a href="#say">Say hi</a>
        </div>
        <a style={spStyles.dotCta} href="#say">
          <span style={spStyles.avail}></span>Open to roles
        </a>
      </nav>

      {/* HERO */}
      <section className="sp-hero" style={spStyles.hero}>
        <div style={spStyles.heroGlow}></div>
        <div style={spStyles.heroInner}>
          <div style={spStyles.heroPill}>
            <span style={spStyles.pillDot}></span>
            Senior PM
          </div>
          <h1 style={spStyles.heroH}>
            Hi, I'm <span style={spStyles.heroUnderline}>Sravanthi</span>.<br />
            I build products<br />
            that <span style={spStyles.heroClay}>move the number</span>.
          </h1>
          <p style={spStyles.heroSub}>
            Senior PM with 5+ years across e-commerce, logistics, and supply chain. I turn messy operational problems into shipped products and measurable growth. Currently at ElasticRun.
          </p>
          <div style={spStyles.heroCTAs}>
            <a href="#work" style={spStyles.ctaPrimary}>See the work →</a>
            <a href="#say" style={spStyles.ctaGhost}>Email me</a>
          </div>
        </div>

        {/* Hero card stack */}
        <div className="sp-hero-stack" style={spStyles.heroStack}>
          <div style={{ ...spStyles.stackCard, ...spStyles.stackCard1 }}>
            <div style={spStyles.stackLabel}>Retailer Loyalty v1</div>
            <div style={spStyles.stackMetric}>+14%</div>
            <div style={spStyles.stackFoot}>MoM sales · 300K stores</div>
          </div>
          <div style={{ ...spStyles.stackCard, ...spStyles.stackCard2 }}>
            <div style={spStyles.stackLabel}>Sales App gamification</div>
            <div style={spStyles.stackMetric}>+36%</div>
            <div style={spStyles.stackFoot}>Sales · −12% attrition</div>
          </div>
          <div style={{ ...spStyles.stackCard, ...spStyles.stackCard3 }}>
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
      <section id="about" className="sp-about" style={spStyles.about}>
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
          <div style={spStyles.aboutKicker}>About</div>
          <h2 style={spStyles.aboutH}>A PM who spent her first year<br />in the <em>warehouse</em>.</h2>
          <p>I started my journey at ElasticRun as a management trainee - where “learning the business” meant starting at the warehouse floor. Before I ever wrote a PRD, I rode along with field associates, sat inside kirana stores, and debated routes with dispatchers.</p>
          <p>That ground-level exposure shaped how I think about products: not as features, but as solutions to real, messy, on-the-ground problems. It’s still the lens I use for everything I build.</p>
          <div className="sp-about-stats" style={spStyles.aboutStats}>
            <div style={{ ...spStyles.aboutStatItem, paddingLeft: 0 }}>
              <div style={spStyles.aboutStatV}>5<span style={spStyles.aboutStatPlus}>+</span></div>
              <div style={spStyles.aboutStatL}>Years in<br />product</div>
            </div>
            <div style={spStyles.aboutStatItem}>
              <div style={spStyles.aboutStatV}>4</div>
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
            <sup>1</sup> E-commerce · Logistics · Distribution · Supply chain
          </div>
        </div>
      </section>

      {/* WORK — tabbed */}
      <section id="work" className="sp-work" style={spStyles.work}>
        <div style={spStyles.workHead}>
          <div style={spStyles.sectionKicker}>SELECTED WORK ✦ 2021 — NOW</div>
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
      <section className="sp-xp" style={spStyles.xp}>
        <div style={spStyles.sectionKicker}>The arc</div>
        <h2 style={spStyles.xpH}>How I got here.</h2>
        <p style={spStyles.xpLede}>Engineer → IT → MBA → Product Manager. Each turn was a deliberate left-step toward the actual problem: building product for the people the internet hasn't reached yet.</p>

        <div style={spStyles.arcWrap}>
          {/* Curving SVG path with arrow markers, anchoring each node */}
          <svg viewBox="0 0 1200 360" preserveAspectRatio="none" className="sp-arc-svg" style={spStyles.arcSvg} aria-hidden="true">
            <defs>
              <marker id="arc-arrow" viewBox="0 0 12 12" refX="6" refY="6" markerWidth="10" markerHeight="10" orient="auto">
                <path d="M0,0 L12,6 L0,12 L3,6 Z" fill="#c26b4a" />
              </marker>
            </defs>
            {/* Six nodes spaced along x; alternating y for arc rhythm */}
            <path d="M 80,180 C 180,80 240,80 300,180" stroke="#c26b4a" strokeWidth="2" strokeDasharray="6 6" fill="none" markerEnd="url(#arc-arrow)" />
            <path d="M 320,180 C 380,260 440,260 500,180" stroke="#c26b4a" strokeWidth="2" strokeDasharray="6 6" fill="none" markerEnd="url(#arc-arrow)" />
            <path d="M 520,180 C 580,80 640,80 700,180" stroke="#c26b4a" strokeWidth="2" strokeDasharray="6 6" fill="none" markerEnd="url(#arc-arrow)" />
            <path d="M 720,180 C 780,260 840,260 900,180" stroke="#c26b4a" strokeWidth="2" strokeDasharray="6 6" fill="none" markerEnd="url(#arc-arrow)" />
            <path d="M 920,180 C 980,80 1040,80 1100,180" stroke="#c26b4a" strokeWidth="2" strokeDasharray="6 6" fill="none" markerEnd="url(#arc-arrow)" />
          </svg>

          <div className="sp-arc-grid" style={spStyles.arcGrid}>
            {[
            { d: "2014", chip: "Engineer", t: "B.Tech, JNTU Hyderabad", sub: "Electronics and Communication", icon: "🎓", up: true },
            { d: "2018", chip: "IT", t: "Accenture", sub: "App Dev Associate ", icon: "💼", up: false },
            { d: "2019", chip: "MBA", t: "IIM Rohtak", sub: "Marketing & Analytics", icon: "📚", up: true },
            { d: "2021", chip: "Mgmt trainee", t: "ElasticRun", sub: "Rural commerce operations", icon: "🚛", up: false },
            { d: "2022", chip: "PM", t: "ElasticRun", sub: "Field sales tooling", icon: "📱", up: true },
            { d: "2024", chip: "Senior PM", t: "ElasticRun", sub: "B2B and B2C commerce platforms", icon: "⭐", up: false, current: true }].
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
      <section className="sp-skills" style={spStyles.skills}>
        <div style={spStyles.sectionKicker}>Toolkit</div>
        <h2 style={spStyles.skillsH}>What I'm good at.</h2>
        <div style={spStyles.chipCloud}>
          {["Product Strategy", "Roadmapping", "OKRs & KPIs", "Backlog Prioritization", "Stakeholder Mgmt", "User Research", "A/B Testing", "UI/UX", "GenAI", "Agile / Scrum", "Jira & Confluence", "GTM Strategy", "Incentive Design", "Field Research", "Data storytelling"].map((s, i) =>
          <span key={i} style={{ ...spStyles.chip, background: i % 4 === 0 ? "#f5d892" : i % 4 === 1 ? "#fdf2dc" : i % 4 === 2 ? "#e8c9b0" : "#ffffff" }}>
              {s}
            </span>
          )}
        </div>
      </section>

      {/* WRITING */}
      <section id="writing" className="sp-writing" style={spStyles.writing}>
        <div style={spStyles.sectionKicker}>Notes</div>
        <h2 style={spStyles.writingH}>Things I'm thinking about.</h2>
        <div className="sp-notes-grid" style={spStyles.notesGrid}>
          {notes.map((n, i) =>
          <button
            key={i}
            onClick={() => setOpenNote(openNote === i ? null : i)}
            style={{ ...spStyles.noteCard, ...(openNote === i ? spStyles.noteCardActive : {}) }}>
            
              <div style={spStyles.noteMeta}>{n.m}</div>
              <h4 style={spStyles.noteT}>{n.t}</h4>
              <p style={spStyles.noteD}>{n.d}</p>
              <div style={spStyles.noteArrow}>{openNote === i ? "Close ↑" : "Read →"}</div>
            </button>
          )}
        </div>
        {openNote !== null &&
        <article className="sp-essay" style={spStyles.essay}>
          <div style={spStyles.essayMeta}>{notes[openNote].m}</div>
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
      <section id="say" className="sp-contact" style={spStyles.contact}>
        <div style={spStyles.contactBlob}></div>
        <div style={spStyles.contactInner}>
          <h2 style={spStyles.contactH}>Say hi 👋</h2>
          <p style={spStyles.contactSub}>Hiring for a PM role? Building something in rural / supply chain? Want to swap field stories? My inbox is open.</p>
          <a href="mailto:bollapragadasravanthi8@gmail.com" style={spStyles.contactBig}>
            bollapragadasravanthi8@gmail.com
          </a>
          <div style={spStyles.contactLinks}>
            <a href="https://www.linkedin.com/in/sai-sravanthi-bollapragada/" target="_blank" rel="noopener noreferrer">LinkedIn →</a>
            <a href="assets/SravanthiB_Resume.pdf" target="_blank" rel="noopener noreferrer">Résumé ↓</a>
          </div>
        </div>
        <div className="sp-contact-foot" style={spStyles.contactFoot}>
          <span>© Sravanthi Bollapragada · 2026</span>
          <span>Made with chai &amp; curiosity</span>
        </div>
      </section>
    </div>);

};

const spCSS = `
  @keyframes spMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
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

  heroStack: { position: "relative", height: 420, zIndex: 2 },
  stackCard: {
    position: "absolute", width: 260, padding: 22, borderRadius: 20,
    boxShadow: "0 12px 36px #2b1d1218, inset 0 1px 0 #ffffff80"
  },
  stackCard1: { top: 0, right: 120, background: "#ffffff", transform: "rotate(-6deg)" },
  stackCard2: { top: 130, right: 20, background: "#f5d892", transform: "rotate(4deg)" },
  stackCard3: { top: 270, right: 160, background: "#c26b4a", color: "#fffaee", transform: "rotate(-3deg)" },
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
  arcGrid: { position: "relative", display: "grid", gridTemplateColumns: "repeat(6, 1fr)", height: 360, zIndex: 2 },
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