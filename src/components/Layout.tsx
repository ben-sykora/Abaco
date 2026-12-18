import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useLang, type Key, type Lang } from "../i18n.tsx";

const nav: { to: string; key: Key }[] = [
  { to: "/simulador", key: "nav.simulator" },
  { to: "/solicitud", key: "nav.request" },
  { to: "/factura/INV-1042", key: "nav.invoice" },
  { to: "/agente", key: "nav.agents" },
  { to: "/supuestos", key: "nav.case" },
];

export default function Layout() {
  const { lang, setLang, t } = useLang();
  const { pathname, hash } = useLocation();
  const section = (to: string) => "/" + to.split("/")[1];
  const navigate = useNavigate();

  // Hidden way into the presentation: Alt+Shift+P (Option+Shift+P on a Mac).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && e.code === "KeyP") {
        e.preventDefault();
        navigate("/presentacion");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);
  // New page starts at the top (query-string changes like the slider do not scroll).
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0); // a #anchor is handled by the page itself
  }, [pathname, hash]);
  const langs: Lang[] = ["es", "en"];
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="wordmark" aria-label="ābaco">
            <img src="/abaco-logo.png" alt="ābaco" className="logo" width={115} height={32} />
            <span className="badge">{t("badge")}</span>
          </Link>
          <div className="header-right">
            <nav className="main-nav">
              {nav.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={() => (pathname.startsWith(section(n.to)) ? "active" : "")}
                >
                  {t(n.key)}
                </NavLink>
              ))}
            </nav>
            <div className="lang-switch" role="group" aria-label="Idioma / Language">
              {langs.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={l === lang ? "active" : ""}
                  aria-pressed={l === lang}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          {t("footer")}
          {/* Invisible entrance to the presentation, bottom right */}
          <Link to="/presentacion" className="secret-door" aria-hidden="true" tabIndex={-1} />
        </div>
      </footer>
    </>
  );
}
