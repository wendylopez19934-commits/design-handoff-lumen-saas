// Tweaks dock — exposes theme, accent, font, hero variant, dashboard variant
const TweaksDock = ({ tweaks, setTweak }) => {
  const [open, setOpen] = React.useState(true);
  const accents = [
    { id: "indigo", color: "#4f46e5" },
    { id: "violet", color: "#7c3aed" },
    { id: "fuchsia", color: "#c026d3" },
    { id: "rose", color: "#e11d48" },
    { id: "orange", color: "#ea580c" },
    { id: "amber", color: "#d97706" },
    { id: "lime", color: "#65a30d" },
    { id: "emerald", color: "#059669" },
    { id: "teal", color: "#0d9488" },
    { id: "cyan", color: "#0891b2" },
    { id: "slate", color: "#475569" },
    { id: "ink", color: "#0f1012" },
  ];
  const fonts = [
    { id: "geist", label: "Geist + Instrument" },
    { id: "grotesk", label: "Space Grotesk" },
    { id: "serif", label: "Fraunces" },
    { id: "mono", label: "Plex Mono" },
  ];
  return (
    <div className="tweaks-dock" style={{ width: open ? 320 : "auto" }}>
      <h6>
        <span>Tweaks</span>
        <button className="btn ghost sm" style={{ height: 24, padding: "0 8px" }} onClick={() => setOpen(!open)}>
          {open ? "—" : "+"}
        </button>
      </h6>
      {open && <>
        <div className="tweak-row">
          <span className="lbl">Theme</span>
          <div className="chip-row">
            {["light","dark"].map(t => (
              <button key={t} className={"chip " + (tweaks.theme === t ? "on" : "")} onClick={() => setTweak("theme", t)}>
                {t === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        </div>
        <div className="tweak-row">
          <span className="lbl">Accent</span>
          <div className="swatches">
            {accents.map(a => (
              <button key={a.id}
                className={"swatch " + (tweaks.accent === a.id ? "on" : "")}
                style={{ background: a.color }}
                onClick={() => setTweak("accent", a.id)}
                title={a.id}/>
            ))}
          </div>
        </div>
        <div className="tweak-row">
          <span className="lbl">Type</span>
          <div className="chip-row">
            {fonts.map(f => (
              <button key={f.id} className={"chip " + (tweaks.font === f.id ? "on" : "")}
                onClick={() => setTweak("font", f.id)}>{f.label}</button>
            ))}
          </div>
        </div>
        <div className="tweak-row">
          <span className="lbl">Landing hero</span>
          <div className="chip-row">
            {[["editorial","Editorial"], ["big","Big type"], ["terminal","Terminal"]].map(([id, label]) => (
              <button key={id} className={"chip " + (tweaks.heroVariant === id ? "on" : "")}
                onClick={() => setTweak("heroVariant", id)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="tweak-row">
          <span className="lbl">Dashboard layout</span>
          <div className="chip-row">
            {[["bento","Bento"], ["rows","Rows"], ["focused","Focused"]].map(([id, label]) => (
              <button key={id} className={"chip " + (tweaks.dashboardVariant === id ? "on" : "")}
                onClick={() => setTweak("dashboardVariant", id)}>{label}</button>
            ))}
          </div>
        </div>
      </>}
    </div>
  );
};

window.TweaksDock = TweaksDock;
