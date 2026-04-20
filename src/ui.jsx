// Shared UI: Topbar, Brand, Plaque, etc.

const Brand = ({ size = 24 }) => (
  <div className="brand">
    <span className="brand-mark" style={{ width: size, height: size, fontSize: size * 0.62 }}>L</span>
    <span>Lumen</span>
  </div>
);

const Topbar = ({ route, setRoute }) => {
  const links = [
    { id: "landing", label: "Home" },
    { id: "console", label: "Console" },
    { id: "offline", label: "Offline lookup" },
    { id: "docs", label: "Docs" },
  ];
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a onClick={(e) => { e.preventDefault(); setRoute("landing"); }} href="#" style={{ display: "flex" }}>
          <Brand />
        </a>
        <nav className="nav">
          {links.map(l => (
            <a key={l.id} href="#" className={route === l.id ? "active" : ""}
               onClick={(e) => { e.preventDefault(); setRoute(l.id); }}>{l.label}</a>
          ))}
        </nav>
        <div className="top-right">
          <button className="btn ghost sm" onClick={() => setRoute("offline")}>
            <Icon name="key" size={14}/> Activate
          </button>
          <button className="btn sm" onClick={() => setRoute("console")}>Sign in</button>
          <button className="btn primary sm" onClick={() => setRoute("console")}>
            Get Lumen <Icon name="arrow-right" size={14}/>
          </button>
        </div>
      </div>
    </header>
  );
};

const Plaque = ({ label = "License key", value, status = "Active", expires }) => (
  <div className="plaque">
    <div className="plaque-row">
      <span className="plaque-label">{label}</span>
      <span className={"tag " + (status === "Active" ? "ok" : status === "Expired" ? "warn" : "")}>{status}</span>
    </div>
    <div className="plaque-row" style={{ marginTop: 8 }}>
      <span className="plaque-key">{value}</span>
      <button className="btn ghost sm" onClick={(e) => {
        navigator.clipboard?.writeText(value);
        const t = e.currentTarget;
        const old = t.innerHTML;
        t.innerHTML = "Copied";
        setTimeout(() => t.innerHTML = old, 1200);
      }}>
        <Icon name="copy" size={13}/> Copy
      </button>
    </div>
    {expires && <div className="plaque-label" style={{ marginTop: 10 }}>Expires {expires}</div>}
  </div>
);

// little sparkline / bar list helper
const BarChart = ({ data, todayIdx = -1 }) => {
  const max = Math.max(...data, 1);
  return (
    <div className="chart">
      {data.map((v, i) => (
        <div key={i} className={"b " + (i === todayIdx ? "today" : "")}
             style={{ height: `${(v / max) * 100}%` }}
             title={`Day ${i+1}: ${v}`}/>
      ))}
    </div>
  );
};

Object.assign(window, { Brand, Topbar, Plaque, BarChart });
