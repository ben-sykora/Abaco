import { Link } from "react-router-dom";
import { CASE } from "../content/caso.ts";
import { useLang } from "../i18n.tsx";

export default function Caso() {
  const { lang } = useLang();
  const c = CASE[lang];

  return (
    <div className="case">
      <header className="case-hero">
        <p className="muted small">{c.kicker}</p>
        <h1>
          {c.title} <span className="accent">{c.accent}</span>
        </h1>
        <p className="lead">{c.thesis}</p>

        <div className="journey">
          <p className="field-label">{c.journeyTitle}</p>
          <div className="journey-grid">
            {c.journey.map((j) => (
              <Link key={j.to} to={j.to} className="card journey-card">
                <span className="journey-share">{j.share}</span>
                <strong>{j.stage}</strong>
                <span className="small">{j.q}</span>
              </Link>
            ))}
          </div>
        </div>
      </header>

      <nav className="case-nav" aria-label="Sections">
        {c.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`}>
            <span>{s.num}</span> {s.title.split(":")[0]}
          </a>
        ))}
      </nav>

      {c.sections.map((s) => (
        <section key={s.id} id={s.id} className="case-section">
          <div className="case-section-head">
            <span className="case-num">{s.num}</span>
            <div>
              <h2>{s.title}</h2>
              <p>{s.intro}</p>
            </div>
          </div>

          <div className="case-groups">
            {s.groups.map((g) => (
              <div key={g.title} className={`case-group tone-${g.tone ?? "default"}`}>
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.t}>
                      <strong>{it.t}</strong>
                      {it.d && <span>{it.d}</span>}
                      {it.to && (
                        <Link to={it.to} className="link-btn small">
                          {c.open} {it.to.split("?")[0]} →
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
