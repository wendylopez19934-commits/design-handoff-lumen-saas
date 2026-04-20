// User console — sidebar + 5 sections

const SIDE_LINKS = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "subusers", label: "Sub-users", icon: "users", count: 5 },
  { id: "usage", label: "Sub-user usage", icon: "chart" },
  { id: "billing", label: "Billing", icon: "card" },
  { id: "settings", label: "User settings", icon: "settings" },
];

const Sidebar = ({ section, setSection }) => (
  <aside className="sidebar">
    <div className="side-org">
      <div className="side-org-avatar">AT</div>
      <div>
        <div className="side-org-name">Atelier Twelve</div>
        <div className="side-org-plan">MONTHLY · 5 SEATS</div>
      </div>
    </div>
    <div className="side-section">Workspace</div>
    {SIDE_LINKS.map(l => (
      <a key={l.id} href="#" className={"side-link " + (section === l.id ? "active" : "")}
         onClick={(e) => { e.preventDefault(); setSection(l.id); }}>
        <Icon name={l.icon} size={16}/> {l.label}
        {l.count && <span className="count">{l.count}</span>}
      </a>
    ))}
    <div className="side-section">Resources</div>
    <a href="#" className="side-link"><Icon name="book" size={16}/> Documentation</a>
    <a href="#" className="side-link"><Icon name="key" size={16}/> Activate offline key</a>
    <div className="side-foot">
      <a href="#" className="side-link"><Icon name="logout" size={16}/> Sign out</a>
    </div>
  </aside>
);

// =========== Dashboard ===========
const DashboardBento = () => (
  <div className="bento">
    <div className="card b-span-3 b-row-2" style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent:"space-between", alignItems:"start" }}>
        <div>
          <div className="stat-label">Workspace usage today</div>
          <div className="stat-val">8:42<span style={{ fontFamily:"var(--font-mono)", fontStyle:"normal", color:"var(--ink-3)", fontSize: 22 }}>:10</span></div>
          <div className="stat-sub">across 4 active sub-users · resets at midnight UTC</div>
        </div>
        <span className="tag accent">3 live now</span>
      </div>
      <div style={{ marginTop: 24 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom: 8 }}>
          <span className="kicker">Last 30 days · all sub-users</span>
          <div className="seg">
            <button className="on">30d</button>
            <button>90d</button>
            <button>1y</button>
          </div>
        </div>
        <BarChart data={[42,55,30,68,72,40,15,80,90,76,55,62,48,71,88,92,60,45,52,68,77,82,40,55,68,72,80,55,68,75]} todayIdx={29}/>
      </div>
    </div>
    <div className="card b-span-3" style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
        <div>
          <div className="stat-label">Plan</div>
          <div className="pc-name" style={{ marginTop: 4, fontSize: 28 }}>Monthly · 5 seats</div>
          <div className="stat-sub">Renews May 1, 2026 · $29/month</div>
        </div>
        <span className="tag ok">Active</span>
      </div>
      <div style={{ marginTop: 14, padding: 12, background: "var(--bg-3)", borderRadius: 8, fontSize: 12, color: "var(--ink-3)", display: "flex", alignItems: "center", gap: 8 }}>
        <Icon name="key" size={14}/>
        <span>License keys are issued per sub-user. Manage them in <b style={{ color: "var(--ink)" }}>Sub-users</b>.</span>
      </div>
      <div style={{ display:"flex", gap: 8, marginTop: 14 }}>
        <button className="btn sm">Manage plan</button>
        <button className="btn sm ghost">Switch to annual</button>
      </div>
    </div>
    <div className="card b-span-3" style={{ padding: 24 }}>
      <div className="stat-label">Account credit</div>
      <div className="stat-val">$84<span style={{ fontFamily:"var(--font-mono)", fontStyle:"normal", color:"var(--ink-3)", fontSize: 22 }}>.50</span></div>
      <div className="stat-sub"><span className="stat-delta down"><Icon name="arrow-right" size={11}/> $12.50 this week</span> · top up at $25</div>
      <button className="btn sm primary" style={{ marginTop: 14 }}>Add credit</button>
    </div>
    <div className="card b-span-2" style={{ padding: 22 }}>
      <div className="stat-label">Sub-users</div>
      <div className="stat-val">5<span style={{ fontFamily:"var(--font-mono)", fontStyle:"normal", color:"var(--ink-3)", fontSize: 22 }}>/5</span></div>
      <div className="stat-sub">all seats assigned</div>
    </div>
    <div className="card b-span-2" style={{ padding: 22 }}>
      <div className="stat-label">This month</div>
      <div className="stat-val">62.4<span style={{ fontFamily:"var(--font-mono)", fontStyle:"normal", color:"var(--ink-3)", fontSize: 22 }}>h</span></div>
      <div className="stat-sub"><span className="stat-delta"><Icon name="arrow-up-right" size={11}/> +18% vs last</span></div>
    </div>
    <div className="card b-span-2" style={{ padding: 22 }}>
      <div className="stat-label">Next invoice</div>
      <div className="stat-val">$29<span style={{ fontFamily:"var(--font-mono)", fontStyle:"normal", color:"var(--ink-3)", fontSize: 22 }}>.00</span></div>
      <div className="stat-sub">May 1, 2026 · Visa ⋯ 4242</div>
    </div>
    <div className="card b-span-6" style={{ padding: 0 }}>
      <div style={{ padding: "20px 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div className="stat-label">Recent activity</div>
        </div>
        <button className="btn sm ghost">View all <Icon name="chevron-right" size={13}/></button>
      </div>
      <table className="table">
        <thead><tr><th style={{ paddingLeft: 24 }}>Member</th><th>Event</th><th>Duration</th><th>When</th></tr></thead>
        <tbody>
          <tr><td style={{ paddingLeft: 24 }}><Member name="Iris Park" tag="IP"/></td><td>Session ended</td><td className="mono">1h 12m</td><td>2 min ago</td></tr>
          <tr><td style={{ paddingLeft: 24 }}><Member name="Dario Romano" tag="DR"/></td><td>License renewed</td><td className="mono">—</td><td>1h ago</td></tr>
          <tr><td style={{ paddingLeft: 24 }}><Member name="Mae Lin" tag="ML"/></td><td>Daily limit reached</td><td className="mono">3h 30m</td><td>3h ago</td></tr>
          <tr><td style={{ paddingLeft: 24 }}><Member name="Tomás Reyes" tag="TR"/></td><td>Session started</td><td className="mono">live</td><td>4h ago</td></tr>
        </tbody>
      </table>
    </div>
  </div>
);

const DashboardRows = () => (
  <div className="rows">
    {[
      { label: "Active session", val: "02:14:30", sub: "of 3h 30m today", action: "Open app" },
      { label: "Account credit", val: "$84.50", sub: "Auto top-up at $25", action: "Add credit" },
      { label: "License", val: "LMN-A4F9-K20E-7QXP", sub: "Expires May 17, 2026", action: "Renew", mono: true },
      { label: "Sub-users", val: "5 / 5", sub: "All seats assigned", action: "Manage" },
      { label: "This month", val: "62.4 h", sub: "+18% vs April", action: "View report" },
      { label: "Next invoice", val: "$29.00", sub: "May 1 · Visa ⋯4242", action: "Billing" },
    ].map(r => (
      <div key={r.label} className="card row-card">
        <div>
          <div className="stat-label">{r.label}</div>
          <div style={{ fontFamily: r.mono ? "var(--font-mono)" : "var(--font-display)", fontStyle: r.mono ? "normal" : "italic", fontSize: r.mono ? 18 : 36, marginTop: 8, letterSpacing: r.mono ? ".04em" : "-.01em" }}>
            {r.val}
          </div>
        </div>
        <div className="stat-sub">{r.sub}</div>
        <div></div>
        <div style={{ textAlign: "right" }}><button className="btn sm">{r.action}</button></div>
      </div>
    ))}
  </div>
);

const DashboardFocused = () => (
  <div style={{ display: "grid", gap: 24 }}>
    <div className="card" style={{ padding: 40, textAlign: "center" }}>
      <div className="stat-label" style={{ justifyContent:"center" }}>Today's session</div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 140, lineHeight: 1, letterSpacing: "-.03em", margin: "10px 0", fontStyle: "italic" }}>
        2:14<span style={{ color:"var(--ink-3)" }}>:30</span>
      </div>
      <div className="stat-sub">of 3h 30m daily limit</div>
      <div style={{ maxWidth: 480, margin: "20px auto 0" }}>
        <div style={{ height: 8, background: "var(--bg-3)", borderRadius: 999, overflow: "hidden" }}>
          <div style={{ width: "62%", height: "100%", background: "var(--accent)" }}/>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 24 }}>
        <button className="btn primary">Open Lumen</button>
        <button className="btn">Pause session</button>
      </div>
    </div>
    <div style={{ display:"grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
      <div className="card card-pad"><div className="stat-label">Credit</div><div className="stat-val">$84<span style={{fontSize:20,color:"var(--ink-3)",fontFamily:"var(--font-mono)",fontStyle:"normal"}}>.50</span></div></div>
      <div className="card card-pad"><div className="stat-label">Seats</div><div className="stat-val">5/5</div></div>
      <div className="card card-pad"><div className="stat-label">Month total</div><div className="stat-val">62.4h</div></div>
    </div>
  </div>
);

const Member = ({ name, tag }) => (
  <div style={{ display:"flex", alignItems:"center", gap: 10 }}>
    <span className="avatar">{tag}</span>
    <span style={{ fontWeight: 500 }}>{name}</span>
  </div>
);

const Dashboard = ({ variant }) => (
  <>
    <div className="page-head">
      <div>
        <span className="kicker">Welcome back, Iris</span>
        <h1>Dashboard</h1>
      </div>
      <div className="actions">
        <button className="btn"><Icon name="download" size={14}/> Export</button>
        <button className="btn primary"><Icon name="play" size={13}/> Open Lumen</button>
      </div>
    </div>
    {variant === "rows" ? <DashboardRows/> :
     variant === "focused" ? <DashboardFocused/> :
     <DashboardBento/>}
  </>
);

// =========== Sub-users ===========
const SUB_USERS = [
  { tag: "IP", name: "Iris Park", email: "iris@atelier12.co", role: "Admin", key: "LMN-A4F9-K20E-7QXP", status: "Active", lastSeen: "Active now" },
  { tag: "DR", name: "Dario Romano", email: "dario@atelier12.co", role: "Member", key: "LMN-B72E-9PQK-LM3R", status: "Active", lastSeen: "1h ago" },
  { tag: "ML", name: "Mae Lin", email: "mae@atelier12.co", role: "Member", key: "LMN-C0AS-44XN-8YHT", status: "Active", lastSeen: "3h ago" },
  { tag: "TR", name: "Tomás Reyes", email: "tomas@atelier12.co", role: "Member", key: "LMN-D5KP-2NCM-WQEZ", status: "Active", lastSeen: "Yesterday" },
  { tag: "EN", name: "Eleni Novak", email: "eleni@atelier12.co", role: "Viewer", key: "LMN-E91L-XR7B-HV4F", status: "Suspended", lastSeen: "12 days ago" },
];

const SubUsers = () => {
  const [q, setQ] = React.useState("");
  const filtered = SUB_USERS.filter(u => (u.name + u.email).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="page-head">
        <div>
          <span className="kicker">5 of 5 seats used</span>
          <h1>Sub-users</h1>
          <p>Each sub-user gets their own license key. Revoke or rotate any time.</p>
        </div>
        <div className="actions">
          <button className="btn"><Icon name="download" size={14}/> Export keys</button>
          <button className="btn primary"><Icon name="plus" size={13}/> Invite member</button>
        </div>
      </div>
      <div style={{ display:"flex", gap: 12, marginBottom: 16 }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 320 }}>
          <Icon name="search" size={14} style={{ position:"absolute", left: 12, top: 13, color: "var(--ink-3)" }}/>
          <input className="input" style={{ paddingLeft: 34 }} placeholder="Search members" value={q} onChange={e => setQ(e.target.value)}/>
        </div>
        <div className="seg">
          <button className="on">All</button><button>Active</button><button>Suspended</button>
        </div>
      </div>
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 24 }}>Member</th><th>Role</th><th>License key</th><th>Status</th><th>Last seen</th><th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.email}>
                <td style={{ paddingLeft: 24 }}>
                  <div style={{ display:"flex", alignItems:"center", gap: 12 }}>
                    <span className="avatar">{u.tag}</span>
                    <div>
                      <div style={{ fontWeight: 500 }}>{u.name}</div>
                      <div style={{ color: "var(--ink-3)", fontSize: 12 }}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td>{u.role}</td>
                <td><span className="mono" style={{ fontSize: 12 }}>{u.key}</span></td>
                <td><span className={"tag " + (u.status === "Active" ? "ok" : "warn")}>{u.status}</span></td>
                <td style={{ color: "var(--ink-3)" }}>{u.lastSeen}</td>
                <td style={{ textAlign: "right", paddingRight: 16 }}>
                  <button className="btn ghost sm"><Icon name="more" size={14}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

// =========== Sub-user usage ===========
const Usage = () => {
  const usage = [
    { tag: "IP", name: "Iris Park", today: 2.24, week: 18.4, month: 72.1, sessions: 22, key: "LMN-A4F9...7QXP", trend: [3,5,2,8,7,4,2,8,9,7,5,6,4,7,8,9,6,4,5,6,7,8,4,5,6,7,8,5,6,7] },
    { tag: "DR", name: "Dario Romano", today: 1.5, week: 12.3, month: 48.5, sessions: 18, key: "LMN-B72E...LM3R", trend: [2,3,1,5,4,2,1,5,6,4,3,4,2,5,6,7,4,2,3,4,5,6,2,3,4,5,6,3,4,5] },
    { tag: "ML", name: "Mae Lin", today: 3.5, week: 22.1, month: 88.4, sessions: 28, key: "LMN-C0AS...8YHT", trend: [4,6,3,9,8,5,3,9,10,8,6,7,5,8,9,10,7,5,6,7,8,9,5,6,7,8,9,6,7,8] },
    { tag: "TR", name: "Tomás Reyes", today: 0, week: 8.0, month: 35.2, sessions: 14, key: "LMN-D5KP...WQEZ", trend: [1,2,0,4,3,1,0,4,5,3,2,3,1,4,5,6,3,1,2,3,4,5,1,2,3,4,5,2,3,4] },
    { tag: "EN", name: "Eleni Novak", today: 0, week: 0, month: 4.2, sessions: 3, key: "LMN-E91L...HV4F", trend: Array(30).fill(0) },
  ];
  return (
    <>
      <div className="page-head">
        <div>
          <span className="kicker">April 2026</span>
          <h1>Sub-user usage</h1>
          <p>Hours used per member, with daily breakdown.</p>
        </div>
        <div className="actions">
          <div className="seg">
            <button>Day</button><button>Week</button><button className="on">Month</button><button>Year</button>
          </div>
          <button className="btn"><Icon name="download" size={14}/> CSV</button>
        </div>
      </div>

      <div className="bento" style={{ marginBottom: 24 }}>
        <div className="card card-pad b-span-2"><div className="stat-label">Total this month</div><div className="stat-val">248<span style={{ fontSize: 22, color: "var(--ink-3)", fontFamily:"var(--font-mono)", fontStyle:"normal" }}>.4 h</span></div></div>
        <div className="card card-pad b-span-2"><div className="stat-label">Avg per member</div><div className="stat-val">49<span style={{ fontSize: 22, color: "var(--ink-3)", fontFamily:"var(--font-mono)", fontStyle:"normal" }}>.7 h</span></div></div>
        <div className="card card-pad b-span-2"><div className="stat-label">Daily limit hits</div><div className="stat-val">7<span style={{ fontSize: 22, color: "var(--ink-3)", fontFamily:"var(--font-mono)", fontStyle:"normal" }}> times</span></div></div>
      </div>

      <div className="card" style={{ padding: 0, overflow:"hidden" }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 24 }}>Member</th>
              <th>Today</th><th>This week</th><th>This month</th><th>Sessions</th>
              <th style={{ width: 220 }}>30-day trend</th>
            </tr>
          </thead>
          <tbody>
            {usage.map(u => (
              <tr key={u.name}>
                <td style={{ paddingLeft: 24 }}>
                  <div style={{ display:"flex", alignItems:"center", gap: 12 }}>
                    <span className="avatar">{u.tag}</span>
                    <div>
                      <div style={{ fontWeight: 500 }}>{u.name}</div>
                      <div className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }}>{u.key}</div>
                    </div>
                  </div>
                </td>
                <td className="mono">{u.today.toFixed(1)}h</td>
                <td className="mono">{u.week.toFixed(1)}h</td>
                <td className="mono" style={{ fontWeight: 500 }}>{u.month.toFixed(1)}h</td>
                <td className="mono">{u.sessions}</td>
                <td><MiniBars data={u.trend}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

const MiniBars = ({ data }) => {
  const max = Math.max(...data, 1);
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${data.length}, 1fr)`, gap: 1, height: 28, alignItems: "end" }}>
      {data.map((v, i) => (
        <div key={i} style={{ background: v === 0 ? "var(--bg-3)" : "var(--accent)", opacity: v === 0 ? 1 : .35 + (v/max)*.65, height: `${Math.max(10, (v/max)*100)}%`, borderRadius: 1 }}/>
      ))}
    </div>
  );
};

// =========== Billing ===========
const Billing = () => (
  <>
    <div className="page-head">
      <div>
        <span className="kicker">Workspace billing</span>
        <h1>Billing</h1>
        <p>Plan, payment method, invoices, and credits in one place.</p>
      </div>
      <div className="actions">
        <button className="btn">Switch to annual</button>
        <button className="btn primary">Manage plan</button>
      </div>
    </div>

    <div style={{ display:"grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
      <div style={{ display: "grid", gap: 24 }}>
        <div className="card card-pad">
          <div style={{ display:"flex", justifyContent: "space-between", alignItems: "start" }}>
            <div>
              <div className="stat-label">Current plan</div>
              <div className="pc-name" style={{ marginTop: 6 }}>Monthly</div>
              <div className="stat-sub">$29/month · 5 seats · Renews May 1, 2026</div>
            </div>
            <span className="tag accent">Active</span>
          </div>
          <hr style={{ margin: "20px 0" }}/>
          <div style={{ display:"grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
            <Stat label="This month" val="$29.00"/>
            <Stat label="Credits used" val="$12.50"/>
            <Stat label="Offline keys" val="2 active"/>
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflow:"hidden" }}>
          <div style={{ padding: "18px 22px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div className="stat-label">Invoices</div>
            <button className="btn sm ghost">Download all</button>
          </div>
          <table className="table">
            <thead><tr><th style={{ paddingLeft: 22 }}>Date</th><th>Description</th><th>Amount</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {[
                { date: "Apr 1, 2026", desc: "Monthly plan · 5 seats", amt: "$29.00", status: "Paid" },
                { date: "Mar 22, 2026", desc: "Offline key · LMN-OFF-22A1", amt: "$59.00", status: "Paid" },
                { date: "Mar 14, 2026", desc: "Credit top-up", amt: "$50.00", status: "Paid" },
                { date: "Mar 1, 2026", desc: "Monthly plan · 5 seats", amt: "$29.00", status: "Paid" },
                { date: "Feb 1, 2026", desc: "Monthly plan · 4 seats", amt: "$29.00", status: "Paid" },
              ].map((r, i) => (
                <tr key={i}>
                  <td style={{ paddingLeft: 22 }} className="mono">{r.date}</td>
                  <td>{r.desc}</td>
                  <td className="mono">{r.amt}</td>
                  <td><span className="tag ok">{r.status}</span></td>
                  <td style={{ textAlign: "right", paddingRight: 16 }}>
                    <button className="btn ghost sm"><Icon name="download" size={14}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={{ display:"grid", gap: 24 }}>
        <div className="card card-pad">
          <div className="stat-label">Account credit</div>
          <div className="stat-val">$84<span style={{fontSize:20,color:"var(--ink-3)",fontFamily:"var(--font-mono)",fontStyle:"normal"}}>.50</span></div>
          <div className="stat-sub">Auto top-up at $25</div>
          <button className="btn primary" style={{ width:"100%", marginTop: 14 }}>Add credit</button>
        </div>
        <div className="card card-pad">
          <div className="stat-label">Payment method</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, padding: 14, border: "1px solid var(--line)", borderRadius: 10 }}>
            <div style={{ width: 36, height: 26, background: "var(--ink)", borderRadius: 4 }}/>
            <div>
              <div className="mono" style={{ fontSize: 13 }}>Visa ⋯ 4242</div>
              <div style={{ fontSize: 12, color: "var(--ink-3)" }}>Expires 09/28</div>
            </div>
          </div>
          <button className="btn" style={{ width: "100%", marginTop: 12 }}>Update card</button>
        </div>
      </div>
    </div>
  </>
);

const Stat = ({ label, val }) => (
  <div>
    <div style={{ fontSize: 11, color: "var(--ink-3)", fontFamily: "var(--font-mono)", letterSpacing: ".1em", textTransform:"uppercase" }}>{label}</div>
    <div style={{ fontFamily:"var(--font-display)", fontSize: 32, fontStyle:"italic", letterSpacing:"-.01em", marginTop: 4 }}>{val}</div>
  </div>
);

// =========== Settings ===========
const Settings = () => {
  const [t, setT] = React.useState({ marketing: false, security: true, productUpdates: true, twoFA: true });
  return (
    <>
      <div className="page-head">
        <div>
          <span className="kicker">Personal account</span>
          <h1>User settings</h1>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 32 }}>
        <SettingsSection title="Profile" sub="How you appear in the workspace.">
          <div style={{ display: "flex", gap: 16, alignItems:"center", marginBottom: 20 }}>
            <div className="side-org-avatar" style={{ width: 56, height: 56, fontSize: 18 }}>IP</div>
            <button className="btn sm">Change photo</button>
          </div>
          <Field label="Full name" value="Iris Park"/>
          <Field label="Email" value="iris@atelier12.co"/>
          <Field label="Time zone" value="Europe/Lisbon (UTC+0)" select options={["Europe/Lisbon (UTC+0)","Europe/Berlin (UTC+1)","America/New_York (UTC-5)","Asia/Tokyo (UTC+9)"]}/>
        </SettingsSection>

        <SettingsSection title="Security" sub="Keep this account safe.">
          <Field label="Password" value="••••••••••••" disabled/>
          <button className="btn sm" style={{ marginBottom: 18 }}>Change password</button>
          <ToggleRow label="Two-factor auth" sub="Required for admin actions." on={t.twoFA} onChange={v => setT({...t, twoFA: v})}/>
          <ToggleRow label="Sign-in alerts" sub="Email me when a new device signs in." on={t.security} onChange={v => setT({...t, security: v})}/>
        </SettingsSection>

        <SettingsSection title="Notifications" sub="Choose what arrives in your inbox.">
          <ToggleRow label="Product updates" on={t.productUpdates} onChange={v => setT({...t, productUpdates: v})}/>
          <ToggleRow label="Marketing emails" on={t.marketing} onChange={v => setT({...t, marketing: v})}/>
        </SettingsSection>

        <SettingsSection title="Danger zone" sub="Permanent actions." danger>
          <button className="btn" style={{ borderColor: "var(--danger)", color: "var(--danger)", marginBottom: 10 }}>Transfer ownership</button>
          <button className="btn" style={{ borderColor: "var(--danger)", color: "var(--danger)" }}>Delete account</button>
        </SettingsSection>
      </div>
    </>
  );
};

const SettingsSection = ({ title, sub, children, danger }) => (
  <>
    <div>
      <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: danger ? "var(--danger)" : "var(--ink)" }}>{title}</h3>
      <p style={{ color: "var(--ink-3)", marginTop: 6, maxWidth: "30ch" }}>{sub}</p>
    </div>
    <div className="card card-pad">{children}</div>
  </>
);

const Field = ({ label, value, select, options, disabled }) => {
  const [v, setV] = React.useState(value);
  return (
    <div style={{ marginBottom: 14 }}>
      <label className="field-label">{label}</label>
      {select
        ? <select className="select input" value={v} onChange={e => setV(e.target.value)}>
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
        : <input className="input" value={v} disabled={disabled} onChange={e => setV(e.target.value)}/>
      }
    </div>
  );
};

const ToggleRow = ({ label, sub, on, onChange }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: "1px solid var(--line)" }}>
    <div>
      <div style={{ fontWeight: 500 }}>{label}</div>
      {sub && <div style={{ color: "var(--ink-3)", fontSize: 13 }}>{sub}</div>}
    </div>
    <div className={"switch " + (on ? "on" : "")} onClick={() => onChange(!on)}/>
  </div>
);

// ============ Console root ============
const Console = ({ section, setSection, dashboardVariant }) => (
  <div className="console">
    <Sidebar section={section} setSection={setSection}/>
    <div className="main">
      {section === "dashboard" && <Dashboard variant={dashboardVariant}/>}
      {section === "subusers" && <SubUsers/>}
      {section === "usage" && <Usage/>}
      {section === "billing" && <Billing/>}
      {section === "settings" && <Settings/>}
    </div>
  </div>
);

window.Console = Console;
