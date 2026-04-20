// Landing page — 3 hero variants + 3 pricing methods

const HeroEditorial = ({ setRoute }) => (
  <section className="landing-hero">
    <div className="wrap">
      <div className="hero-grid">
        <div>
          <div className="hero-eyebrow">
            <span className="tag">Lumen 4.2</span>
            <span className="kicker">Now with offline activation</span>
          </div>
          <h1 className="hero-title">
            License your<br/>workflow, <em>not</em><br/>your patience.
          </h1>
          <p className="hero-sub">
            One desktop app, three ways to pay. Burn minutes by the hour, settle into a monthly plan, or unlock a full month offline — your network, your call.
          </p>
          <div className="hero-cta">
            <button className="btn primary lg" onClick={() => setRoute("console")}>
              Start free trial <Icon name="arrow-right" size={15}/>
            </button>
            <button className="btn lg" onClick={() => setRoute("offline")}>
              <Icon name="key" size={15}/> Have a license key?
            </button>
          </div>
          <div className="hero-meta">
            <span><b>14 days</b> free, no card</span>
            <span><b>macOS · Windows · Linux</b></span>
            <span><b>SOC 2</b> Type II</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hv-title">Live · session meter</div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <Plaque label="Active license" value="LMN-A4F9-K20E-7QXP" status="Active" expires="May 17, 2026"/>
          </div>
          <div className="hv-meter">
            <div className="row"><span>Today's active time</span><span className="mono">02:14:30</span></div>
            <div className="val">02:14<span style={{ color: "var(--ink-3)", fontStyle:"normal", fontFamily:"var(--font-mono)", fontSize: 18 }}>:30</span></div>
            <div className="bar"><span style={{ width: "62%" }}/></div>
            <div className="row"><span>Daily limit</span><span className="mono">3h 30m</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const HeroBig = ({ setRoute }) => (
  <section className="hero-big">
    <div className="wrap">
      <div className="kicker" style={{ marginBottom: 18 }}>Lumen — desktop license platform</div>
      <h1 className="giant">
        Pay by<br/>the <em>hour.</em><br/>Or the <em>month.</em><br/>Or the <em>flight.</em>
      </h1>
      <div className="grid">
        <div className="col-text">
          <p style={{ fontSize: 17, margin: 0 }}>
            Every team uses Lumen differently. We stopped pretending one license shape fits all and shipped three — pay-as-you-go credits, monthly plans, and a true offline key. Switch when your needs do.
          </p>
        </div>
        <div>
          <div className="kicker" style={{ marginBottom: 8 }}>From</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 40, lineHeight: 1 }}>$3<span style={{ color: "var(--ink-3)", fontSize: 14, fontFamily:"var(--font-mono)" }}>/hour</span></div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap:"wrap" }}>
          <button className="btn lg" onClick={() => setRoute("docs")}>Read docs</button>
          <button className="btn primary lg" onClick={() => setRoute("console")}>Get started <Icon name="arrow-right" size={15}/></button>
        </div>
      </div>
    </div>
  </section>
);

const HeroTerminal = ({ setRoute }) => (
  <section className="hero-term">
    <div className="wrap">
      <div className="grid">
        <div>
          <div className="hero-eyebrow"><span className="tag accent">v4.2 · stable</span></div>
          <h1 className="hero-title" style={{ fontSize: "clamp(40px, 5.4vw, 80px)" }}>
            One binary.<br/>Three ways<br/>to <em>license it.</em>
          </h1>
          <p className="hero-sub">
            Pick what your day looks like — pay only for the hours you open the app, settle into a plan with a daily limit, or pre-pay a full month of offline use.
          </p>
          <div className="hero-cta">
            <button className="btn primary lg" onClick={() => setRoute("console")}>Start free trial</button>
            <button className="btn lg" onClick={() => setRoute("docs")}><Icon name="book" size={14}/> Documentation</button>
          </div>
        </div>
        <div className="terminal">
          <div className="dots"><span/><span/><span/></div>
          <div><span className="c-d">$</span> lumen activate <span className="c-y">--key LMN-A4F9-K20E-7QXP</span></div>
          <div className="c-d">→ verifying signature ......... ok</div>
          <div className="c-d">→ binding to machine fingerprint ok</div>
          <div className="c-d">→ pulling offline manifest ...... ok</div>
          <div><span className="c-g">✓ Activated.</span> 30 days · expires May 17, 2026</div>
          <div style={{ height: 14 }}/>
          <div><span className="c-d">$</span> lumen status</div>
          <div>plan        <span className="c-m">offline</span></div>
          <div>seats       <span className="c-m">5 / 5</span></div>
          <div>connection  <span className="c-y">none required</span></div>
          <div>days_left   <span className="c-g">29</span></div>
          <div style={{ height: 14 }}/>
          <div><span className="c-d">$</span> <span style={{ background: "var(--accent)", color: "#0b0c0e", padding: "0 4px"}}>_</span></div>
        </div>
      </div>
    </div>
  </section>
);

const Pricing = ({ setRoute }) => {
  const cards = [
    {
      n: "01", name: "Pay-as-you-go", featured: false,
      sub: "Pay only for the time the app is open. Top up credits, never lose them.",
      price: <>$3<em>/h</em></>, per: "billed per minute",
      list: [
        "Per-minute billing while the app is active",
        "Account credits — top up any amount",
        "No monthly commitment",
        "Single seat",
      ],
      cta: "Top up credit",
    },
    {
      n: "02", name: "Monthly plan", featured: true, badge: "Most popular",
      sub: "Open the app as often as you want, with a generous daily usage limit.",
      price: <>$29<em>/mo</em></>, per: "3h 30m / day",
      list: [
        "Unlimited sessions, 3.5h/day cap",
        "Up to 5 sub-user license keys",
        "Online sync of presets & settings",
        "Priority support",
      ],
      cta: "Choose plan",
    },
    {
      n: "03", name: "Offline month", featured: false,
      sub: "A 30-day key that works fully offline. Reorder cheaper than buying new.",
      price: <>$59</>, per: "one-time, 30 days",
      list: [
        "Full month of offline use",
        "Activates on one machine",
        "Reorder at $39 (save $20)",
        "Order history & lookup tool",
      ],
      cta: "Buy offline key",
    },
  ];
  return (
    <section className="pricing">
      <div className="wrap">
        <div className="pricing-head">
          <div>
            <span className="kicker">Three ways to use Lumen</span>
            <h2>Pick the<br/>license that fits<br/><span className="serif" style={{color:"var(--accent)"}}>this week.</span></h2>
          </div>
          <div style={{ maxWidth: 420, color: "var(--ink-2)" }}>
            <p style={{ margin: 0 }}>
              Start with credits, settle into a plan when usage stabilizes, or pre-buy an offline month before that flight to nowhere. Switch any time.
            </p>
          </div>
        </div>
        <div className="price-grid">
          {cards.map(c => (
            <div key={c.n} className={"price-card " + (c.featured ? "featured" : "")}>
              {c.badge && <span className="pc-badge">{c.badge}</span>}
              <div>
                <div className="pc-num">{c.n} · Method</div>
                <div className="pc-name">{c.name}</div>
                <div className="pc-sub">{c.sub}</div>
              </div>
              <div>
                <div className="pc-price">{c.price}</div>
                <div className="pc-price" style={{ fontSize: 13, color: "var(--ink-3)", fontFamily: "var(--font-mono)", marginTop: -4 }}>
                  <span className="per">{c.per}</span>
                </div>
              </div>
              <ul className="pc-list">
                {c.list.map(li => (
                  <li key={li} className="pc-li">
                    <Icon name="check" size={16}/> <span>{li}</span>
                  </li>
                ))}
              </ul>
              <div className="pc-foot">
                <button className={"btn " + (c.featured ? "primary" : "") + " lg"} style={{ width: "100%" }}
                  onClick={() => setRoute(c.n === "03" ? "offline" : "console")}>
                  {c.cta} <Icon name="arrow-right" size={14}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Strip = () => (
  <section className="strip">
    <div className="wrap">
      <div className="kicker" style={{ marginBottom: 28 }}>Built for working teams</div>
      <div className="strip-grid">
        <div className="strip-item">
          <Icon name="users" size={22}/>
          <h4>Sub-user keys</h4>
          <p>Issue a sub-license to every team member. Revoke, rotate, or reassign in one click.</p>
        </div>
        <div className="strip-item">
          <Icon name="wifi-off" size={22}/>
          <h4>Truly offline</h4>
          <p>Offline keys verify locally with a signed manifest. No phoning home, ever.</p>
        </div>
        <div className="strip-item">
          <Icon name="chart" size={22}/>
          <h4>Usage you can audit</h4>
          <p>Per-seat, per-day, per-minute. Export to CSV for your finance team.</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <Brand />
          <p style={{ marginTop: 14, maxWidth: "32ch" }}>License management that respects how your team actually works.</p>
        </div>
        <div>
          <h6>Product</h6>
          <ul><li><a href="#">Pricing</a></li><li><a href="#">Changelog</a></li><li><a href="#">Download</a></li></ul>
        </div>
        <div>
          <h6>Resources</h6>
          <ul><li><a href="#">Docs</a></li><li><a href="#">Status</a></li><li><a href="#">Support</a></li></ul>
        </div>
        <div>
          <h6>Company</h6>
          <ul><li><a href="#">About</a></li><li><a href="#">Privacy</a></li><li><a href="#">Terms</a></li></ul>
        </div>
      </div>
      <hr style={{ margin: "32px 0 16px" }}/>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap:"wrap", gap: 12 }}>
        <span>© 2026 Lumen Software, Inc.</span>
        <span className="mono">v4.2.1 · build 28104</span>
      </div>
    </div>
  </footer>
);

const Landing = ({ setRoute, variant }) => (
  <main>
    {variant === "big" ? <HeroBig setRoute={setRoute}/> :
     variant === "terminal" ? <HeroTerminal setRoute={setRoute}/> :
     <HeroEditorial setRoute={setRoute}/>}
    <Pricing setRoute={setRoute}/>
    <Strip />
    <Footer />
  </main>
);

window.Landing = Landing;
