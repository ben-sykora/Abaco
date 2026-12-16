import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ASSUMPTIONS_CONTENT } from "../content/supuestos.ts";
import { useLang } from "../i18n.tsx";

export default function Supuestos() {
  const { lang } = useLang();
  const c = ASSUMPTIONS_CONTENT[lang];
  const { hash } = useLocation();

  // Arriving from an ⓘ marker: scroll to that assumption and highlight it.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    el.classList.add("flash");
    const t = setTimeout(() => el.classList.remove("flash"), 1600);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <section className="page assumptions">
      <p className="muted small">{c.kicker}</p>
      <h1>
        {c.title} <span className="accent">{c.accent}</span>
      </h1>
      <p className="lead">{c.intro}</p>
      <div className="moment-links">
        {c.moments.map((m) => (
          <Link key={m.to} to={m.to} className="chip">
            {m.label} →
          </Link>
        ))}
      </div>
      <p className="small muted tip">{c.tip}</p>

      <div className="as-head">
        <h2>{c.assumptionsTitle}</h2>
        <p className="small muted">{c.assumptionsNote}</p>
      </div>
      <div className="as-grid">
        {c.items.map((a) => (
          <article key={a.id} id={a.id} className="card as-card">
            <span className="as-id">{a.id}</span>
            <h3>{a.title}</h3>
            <dl>
              <dt>{c.questionLabel}</dt>
              <dd>{a.question}</dd>
              <dt>{c.impactLabel}</dt>
              <dd>{a.impact}</dd>
            </dl>
            <Link to={a.to} className="link-btn">
              {a.toLabel} →
            </Link>
          </article>
        ))}
      </div>

      <h2 className="biz-title">{c.businessTitle}</h2>
      <ol className="biz-list">
        {c.business.map((b) => (
          <li key={b.q}>
            <strong>{b.q}</strong>
            <span>{b.why}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
