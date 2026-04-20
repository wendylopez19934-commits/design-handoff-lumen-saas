// Documentation page — Getting started + FAQs

const SECTIONS = [
  { id: "intro", title: "Welcome" },
  { id: "install", title: "Install Lumen" },
  { id: "activate", title: "Activate a license" },
  { id: "subusers", title: "Invite sub-users" },
  { id: "offline", title: "Use offline mode" },
  { id: "faq", title: "FAQs" },
];

const FAQS = [
  { q: "What's the difference between the three plans?",
    a: "Pay-as-you-go bills per minute the app is open and draws from your account credit. The Monthly plan unlocks unlimited sessions with a 3.5h/day cap. The Offline month is a one-time 30-day key that runs without an internet connection." },
  { q: "How is per-minute billing measured?",
    a: "We start the meter when Lumen's main window has focus and stop it when it's backgrounded for more than 60 seconds. Sleep, screensaver, and locked screen all pause the meter automatically." },
  { q: "Can I reuse an offline key on a different machine?",
    a: "An offline key binds to one machine fingerprint at activation. To move it, contact support with the order ID — we'll release the binding once per key, no questions asked." },
  { q: "What happens when my offline month ends?",
    a: "The key stops verifying and Lumen falls back to read-only mode. You can reorder for $39 (save $20) — the new key takes effect immediately and overlaps cleanly with the old one." },
  { q: "Do sub-users count against my session limit?",
    a: "No. Each sub-user's license is independent. The 3.5h/day limit on the Monthly plan applies per sub-user, not per workspace." },
  { q: "Can I switch between plans?",
    a: "Yes, any time. Pay-as-you-go credits never expire, so you can keep them as a buffer even after moving to a Monthly plan." },
];

const Docs = ({ setRoute }) => {
  const [active, setActive] = React.useState("intro");
  const [open, setOpen] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 120) setActive(s.id);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <div className="wrap docs">
        <nav className="doc-toc">
          <h6>On this page</h6>
          {SECTIONS.map(s => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""}
               onClick={(e) => { setActive(s.id); }}>{s.title}</a>
          ))}
          <h6 style={{ marginTop: 24 }}>Help</h6>
          <a href="#" onClick={(e) => { e.preventDefault(); setRoute("offline"); }}>Look up offline key</a>
          <a href="#">Contact support</a>
        </nav>

        <article className="doc-body">
          <span className="kicker">Documentation · v4.2</span>
          <h1 id="intro">Getting started with Lumen</h1>
          <p style={{ fontSize: 17, color: "var(--ink-2)" }}>
            Lumen is a desktop app you license one of three ways — pay-as-you-go credits, a Monthly plan, or a fully Offline month. This guide walks through installing the app, activating a license, and inviting your team.
          </p>

          <div className="card card-pad" style={{ marginTop: 24, display: "flex", gap: 16, alignItems: "center", background: "var(--accent-soft)", borderColor: "transparent" }}>
            <Icon name="spark" size={20}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500 }}>New to Lumen?</div>
              <div style={{ color: "var(--ink-2)", fontSize: 14 }}>Start a 14-day free trial — no payment method required.</div>
            </div>
            <button className="btn primary" onClick={() => setRoute("console")}>Start trial</button>
          </div>

          <h2 id="install">1 · Install Lumen</h2>
          <p>Download the build for your platform from the Console, then drag-install (macOS) or run the MSI (Windows). The app is signed and notarized.</p>
          <pre><code>{`# macOS
brew install --cask lumen

# Windows (with winget)
winget install Lumen.Lumen

# Linux (.AppImage)
curl -O https://lumen.app/dl/Lumen-4.2.AppImage
chmod +x Lumen-4.2.AppImage`}</code></pre>

          <h2 id="activate">2 · Activate a license</h2>
          <p>On first launch, Lumen asks for a <code>license key</code>. You'll get one of three formats:</p>
          <ul>
            <li><b>Pay-as-you-go</b> — keys start with <code>LMN-PAY</code>. Requires an internet connection to draw credit.</li>
            <li><b>Monthly</b> — keys start with <code>LMN-A…E</code>. Verifies once per day in the background.</li>
            <li><b>Offline</b> — keys start with <code>LMN-OFF</code>. Verifies locally with a signed manifest, no network needed.</li>
          </ul>
          <p>You can also activate from the command line:</p>
          <pre><code>{`$ lumen activate --key LMN-A4F9-K20E-7QXP
✓ Activated. 30 days · expires May 17, 2026`}</code></pre>

          <h2 id="subusers">3 · Invite sub-users</h2>
          <p>Open <b>Console → Sub-users → Invite member</b>. Each invitee receives their own license key tied to their email. Revoke or rotate any key without affecting the others.</p>
          <ol>
            <li>Open the Console and choose <b>Sub-users</b>.</li>
            <li>Click <b>Invite member</b> and enter their email + role.</li>
            <li>They'll receive a key and a one-click install link.</li>
          </ol>

          <h2 id="offline">4 · Use offline mode</h2>
          <p>Offline keys are perfect for travel, air-gapped studios, or unreliable connectivity. After activation, Lumen needs no internet for the full 30-day window. Renew at $39 (vs $59 for a brand-new key) — see <a href="#" onClick={(e) => { e.preventDefault(); setRoute("offline"); }} style={{ color:"var(--accent)", textDecoration:"underline" }}>Offline lookup</a>.</p>

          <h2 id="faq">FAQs</h2>
          <div style={{ marginTop: 12 }}>
            {FAQS.map((f, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <Icon name={open === i ? "minus" : "plus"} size={16}/>
                </div>
                {open === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48, padding: 24, border: "1px dashed var(--line-2)", borderRadius: 12, display: "flex", gap: 16, alignItems: "center" }}>
            <Icon name="bell" size={20}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 500 }}>Still stuck?</div>
              <div style={{ color: "var(--ink-3)", fontSize: 14 }}>Email support@lumen.app — we reply within 1 business day.</div>
            </div>
            <button className="btn">Contact support</button>
          </div>
        </article>

        <aside className="doc-side">
          <div className="card card-pad">
            <div className="kicker" style={{ marginBottom: 8 }}>Latest version</div>
            <div style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontSize: 32, lineHeight: 1 }}>4.2.1</div>
            <div style={{ color: "var(--ink-3)", marginTop: 6 }}>Released April 12, 2026</div>
            <button className="btn sm" style={{ width:"100%", marginTop: 14 }}><Icon name="download" size={13}/> Download</button>
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: "var(--ink-3)" }}>
            <div className="kicker" style={{ marginBottom: 6 }}>Found a typo?</div>
            <a href="#" style={{ textDecoration: "underline" }}>Edit this page on GitHub</a>
          </div>
        </aside>
      </div>
    </main>
  );
};

window.Docs = Docs;
