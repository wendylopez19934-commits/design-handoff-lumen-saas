// Offline lookup page

const ORDER_HISTORY = [
  { id: "ORD-22A1", key: "LMN-OFF-22A1-MX9P", date: "Mar 22, 2026", expires: "Apr 21, 2026", status: "Active",  amount: "$59.00", machine: "MacBook Pro 16 · M3 Max" },
  { id: "ORD-1F8C", key: "LMN-OFF-1F8C-7QRT", date: "Feb 18, 2026", expires: "Mar 20, 2026", status: "Expired", amount: "$59.00", machine: "Studio Tower · Win11" },
  { id: "ORD-0E22", key: "LMN-OFF-0E22-LB4K", date: "Jan 15, 2026", expires: "Feb 14, 2026", status: "Expired", amount: "$59.00", machine: "MacBook Pro 16 · M3 Max" },
  { id: "ORD-0921", key: "LMN-OFF-0921-NN3D", date: "Dec 12, 2025", expires: "Jan 11, 2026", status: "Expired", amount: "$59.00", machine: "MacBook Pro 16 · M3 Max" },
];

const Offline = () => {
  const [val, setVal] = React.useState("");
  const [submitted, setSubmitted] = React.useState(null);
  const [error, setError] = React.useState("");

  const lookup = (e) => {
    e?.preventDefault();
    if (!val.trim()) {
      setError("Enter a license key or order ID."); return;
    }
    if (val.length < 6) {
      setError("That doesn't look like a valid key. Format: LMN-OFF-XXXX-XXXX"); return;
    }
    setError("");
    setSubmitted(val);
  };
  const reset = () => { setSubmitted(null); setVal(""); };

  return (
    <main>
      <section className="query-hero">
        <div className="wrap" style={{ gridColumn: "1 / -1", display: "contents" }}>
          <div>
            <span className="kicker">Offline account lookup</span>
            <h1 className="hero-title" style={{ fontSize: "clamp(40px, 5vw, 76px)" }}>
              Find your<br/><em>offline key</em><br/>and reorder.
            </h1>
            <p className="hero-sub">
              Lost track of your activation? Look up any offline order with the key, the order ID, or the email it was sent to.
            </p>
            <form className="query-form" onSubmit={lookup}>
              <div>
                <label className="field-label">License key or order ID</label>
                <div className="row">
                  <input className="input mono" placeholder="LMN-OFF-XXXX-XXXX" value={val}
                         onChange={e => { setVal(e.target.value.toUpperCase()); setError(""); }}/>
                  <button className="btn primary" type="submit"><Icon name="search" size={14}/> Look up</button>
                </div>
                {error && <div className="helper" style={{ color: "var(--danger)", marginTop: 8 }}>{error}</div>}
                {!error && <div className="helper" style={{ marginTop: 8 }}>Try <button type="button" className="mono" style={{ color: "var(--accent)", textDecoration: "underline" }} onClick={() => { setVal("LMN-OFF-22A1-MX9P"); }}>LMN-OFF-22A1-MX9P</button> for a demo.</div>}
              </div>
            </form>
          </div>
          <div className="hero-visual" style={{ aspectRatio: "1 / 1" }}>
            <div className="hv-title">offline · authority</div>
            <div style={{ position: "relative", zIndex: 1 }}>
              <Plaque label="Sample key" value="LMN-OFF-22A1-MX9P" status="Active" expires="Apr 21, 2026"/>
            </div>
            <div style={{ marginTop: "auto", position: "relative", zIndex: 1 }}>
              <div className="kicker" style={{ marginBottom: 6 }}>Reorder · save $20</div>
              <div style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontSize: 56, lineHeight: 1 }}>$39<span style={{ fontSize: 14, color:"var(--ink-3)", fontFamily:"var(--font-mono)", fontStyle:"normal" }}>/30 days</span></div>
              <div style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 6 }}>vs $59 for a new key</div>
            </div>
          </div>
        </div>
      </section>

      {submitted && (
        <section className="query-result">
          <div className="wrap">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 24, flexWrap: "wrap", gap: 14 }}>
              <div>
                <span className="kicker">Result for</span>
                <h2 className="serif mono" style={{ fontFamily:"var(--font-mono)", fontSize: 28, fontStyle:"normal", letterSpacing: ".02em", margin: "6px 0 0" }}>{submitted}</h2>
              </div>
              <button className="btn" onClick={reset}><Icon name="x" size={13}/> Clear</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
              <div className="card card-pad">
                <div style={{ display:"flex", justifyContent: "space-between", alignItems: "start", marginBottom: 18 }}>
                  <div>
                    <div className="stat-label">Active offline license</div>
                    <div className="pc-name" style={{ marginTop: 6 }}>30-day key</div>
                  </div>
                  <span className="tag ok">Active</span>
                </div>
                <Plaque value="LMN-OFF-22A1-MX9P" status="Active" expires="Apr 21, 2026 (3 days)"/>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, marginTop: 22 }}>
                  <Stat2 label="Order ID" val="ORD-22A1"/>
                  <Stat2 label="Activated on" val="MacBook Pro 16 · M3 Max"/>
                  <Stat2 label="Days remaining" val="3"/>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
                  <button className="btn primary"><Icon name="refresh" size={14}/> Reorder · $39</button>
                  <button className="btn"><Icon name="download" size={14}/> Download manifest</button>
                  <button className="btn ghost"><Icon name="external" size={14}/> Email receipt</button>
                </div>
              </div>

              <div className="card card-pad" style={{ background: "var(--accent-soft)", borderColor: "transparent" }}>
                <span className="tag accent">Save $20</span>
                <h3 style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontWeight: 400, fontSize: 32, margin: "12px 0 8px", lineHeight: 1.1 }}>
                  Reorder before<br/>your key expires.
                </h3>
                <p style={{ color: "var(--ink-2)", margin: "0 0 16px" }}>
                  Reorders cost $39 instead of $59. New key activates the moment your current one runs out — no overlap to manage.
                </p>
                <button className="btn primary" style={{ width:"100%" }}>Reorder now <Icon name="arrow-right" size={14}/></button>
              </div>
            </div>

            <div className="card" style={{ padding: 0, overflow:"hidden", marginTop: 32 }}>
              <div style={{ padding: "18px 22px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div className="stat-label">Order history for this account</div>
                  <div style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 2 }}>4 orders · billing@atelier12.co</div>
                </div>
                <button className="btn sm ghost"><Icon name="download" size={13}/> Export</button>
              </div>
              <table className="table">
                <thead><tr>
                  <th style={{ paddingLeft: 22 }}>Order</th>
                  <th>License key</th>
                  <th>Purchased</th>
                  <th>Expires</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th></th>
                </tr></thead>
                <tbody>
                  {ORDER_HISTORY.map(o => (
                    <tr key={o.id}>
                      <td style={{ paddingLeft: 22 }} className="mono" style={{ fontWeight: 500, paddingLeft: 22 }}>{o.id}</td>
                      <td><span className="mono" style={{ fontSize: 12 }}>{o.key}</span><div style={{ color:"var(--ink-3)", fontSize: 11 }}>{o.machine}</div></td>
                      <td className="mono">{o.date}</td>
                      <td className="mono">{o.expires}</td>
                      <td><span className={"tag " + (o.status === "Active" ? "ok" : "warn")}>{o.status}</span></td>
                      <td className="mono">{o.amount}</td>
                      <td style={{ textAlign: "right", paddingRight: 16 }}>
                        {o.status === "Active"
                          ? <button className="btn sm primary"><Icon name="refresh" size={13}/> Reorder $39</button>
                          : <button className="btn sm">Buy new $59</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

const Stat2 = ({ label, val }) => (
  <div>
    <div style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--font-mono)", letterSpacing: ".1em", textTransform:"uppercase" }}>{label}</div>
    <div style={{ fontSize: 14, marginTop: 4, fontWeight: 500 }}>{val}</div>
  </div>
);

window.Offline = Offline;
