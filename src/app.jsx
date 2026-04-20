// App root — routing, theme/accent/font, tweaks bridge

const { useState, useEffect } = React;

const STORAGE = "lumen-app-state";

const App = () => {
  const initial = (() => {
    try { return { route: "landing", section: "dashboard", ...(JSON.parse(localStorage.getItem(STORAGE) || "{}")) }; }
    catch { return { route: "landing", section: "dashboard" }; }
  })();
  const [route, setRoute] = useState(initial.route);
  const [section, setSection] = useState(initial.section);
  const [tweaks, setTweaks] = useState(window.__TWEAKS__);
  const [editMode, setEditMode] = useState(false);

  // Persist route/section
  useEffect(() => {
    localStorage.setItem(STORAGE, JSON.stringify({ route, section }));
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route, section]);

  // Apply theme/accent/font as data attrs on <html>
  useEffect(() => {
    const r = document.documentElement;
    r.setAttribute("data-theme", tweaks.theme);
    r.setAttribute("data-accent", tweaks.accent);
    r.setAttribute("data-font", tweaks.font);
  }, [tweaks]);

  // Edit-mode protocol
  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === "__activate_edit_mode") setEditMode(true);
      if (e.data.type === "__deactivate_edit_mode") setEditMode(false);
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  const setTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*");
  };

  return (
    <>
      <Topbar route={route} setRoute={setRoute}/>
      {route === "landing" && <Landing setRoute={setRoute} variant={tweaks.heroVariant}/>}
      {route === "console" && <Console section={section} setSection={setSection} dashboardVariant={tweaks.dashboardVariant}/>}
      {route === "offline" && <Offline/>}
      {route === "docs" && <Docs setRoute={setRoute}/>}
      {editMode && <TweaksDock tweaks={tweaks} setTweak={setTweak}/>}
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
