import { Link } from "react-router-dom";
import { useLang, type Key } from "../i18n.tsx";

const stages: { to: string; step: string; title: Key; body: Key }[] = [
  { to: "/simulador", step: "1", title: "home.s1.title", body: "home.s1.body" },
  { to: "/solicitud", step: "2", title: "home.s2.title", body: "home.s2.body" },
  { to: "/factura/INV-1042", step: "3", title: "home.s3.title", body: "home.s3.body" },
];

export default function Home() {
  const { t } = useLang();
  return (
    <section className="hero">
      <h1>
        <span className="accent">{t("home.accent")}</span> {t("home.title")}
      </h1>
      <p className="lead">{t("home.lead")}</p>
      <div className="stage-grid">
        {stages.map((s) => (
          <Link key={s.to} to={s.to} className="card stage-card">
            <span className="stage-step">{s.step}</span>
            <h3>{t(s.title)}</h3>
            <p>{t(s.body)}</p>
          </Link>
        ))}
      </div>
      <div className="home-more">
        <Link to="/supuestos" className="link-btn">{t("home.assumptions")} →</Link>
        <Link to="/agente" className="link-btn">{t("home.agents")} →</Link>
      </div>
    </section>
  );
}
