import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLang } from "../i18n.tsx";
import {
  PRES,
  INQUIRY_TREND,
  PHASE_STARTS,
  BY_QUESTION,
  FUNNEL,
  INFO_OPENS,
  type PresContent,
  type Tile,
} from "../content/presentacion.ts";

type Tab = "launch" | "next" | "appendix";

/** Hidden page for the interview: reached from the footer's invisible button or Alt+Shift+P. */
export default function Presentacion() {
  const { lang } = useLang();
  const c = PRES[lang];
  const [params, setParams] = useSearchParams();
  const raw = params.get("tab");
  const tab: Tab = raw === "next" || raw === "appendix" ? raw : "launch";
  const setTab = (t: Tab) =>
    setParams(
      (prev) => {
        prev.set("tab", t);
        return prev;
      },
      { replace: true },
    );

  return (
    <section className="page pres">
      <p className="muted small">{c.kicker}</p>
      <div className="pres-tabs" role="tablist">
        {(["launch", "next", "appendix"] as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={tab === t ? "active" : ""}
            onClick={() => setTab(t)}
          >
            {c.tabs[t]}
          </button>
        ))}
      </div>
      {tab === "launch" && <Launch c={c} />}
      {tab === "next" && <Next c={c} />}
      {tab === "appendix" && <Appendix c={c} />}
    </section>
  );
}

// ------------------------------------------------------------------ Launch tab
function Launch({ c }: { c: PresContent }) {
  const L = c.launch;
  return (
    <div className="pres-body">
      <h1>
        {L.title} <span className="accent">{L.accent}</span>
      </h1>
      <p className="lead">{L.lead}</p>

      <h2 className="pres-h2">{L.rolloutTitle}</h2>
      <ol className="rollout">
        {L.phases.map((p) => (
          <li key={p.n} className={p.n === "1" ? "first" : ""}>
            <span className="phase-n">{p.n}</span>
            <strong>{p.title}</strong>
            <span className="phase-who">{p.who}</span>
            <span className="phase-how">{p.how}</span>
            <span className="phase-measure">◎ {p.measure}</span>
            {p.risk && <span className="phase-risk">⚠ {p.risk}</span>}
          </li>
        ))}
      </ol>

      <div className="sample-banner" role="note">{c.sample}</div>

      <div className="baseline-card">
        <strong>{L.baselineTitle}</strong>
        <ol>
          {L.baseline.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ol>
        <span className="small muted">{L.baselineNote}</span>
      </div>

      <h2 className="pres-h2">{L.northTitle}</h2>
      <TileCard tile={L.north} hero arrow={L.beforeAfter} />

      <h2 className="pres-h2">{L.stagesTitle}</h2>
      <p className="small muted pres-note">{L.stagesNote}</p>
      <div className="stage-metrics">
        {L.stages.map((st) => (
          <div key={st.n} className="card stage-metric">
            <div className="stage-metric-head">
              <span className="phase-n">{st.n}</span>
              <strong>{st.name}</strong>
            </div>
            <span className="metric-kind">{L.stageLabels.primary}</span>
            <MetricLine tile={st.primary} big />
            <span className="metric-kind">{L.stageLabels.guardrail}</span>
            <MetricLine tile={st.guardrail} />
          </div>
        ))}
      </div>

      <h3 className="pres-h3">{L.outcomeTitle}</h3>
      <div className="outcome-row">
        {L.outcomes.map((o) => (
          <TileCard key={o.label} tile={o} arrow={L.beforeAfter} />
        ))}
      </div>

      <h2 className="pres-h2">{L.leadingTitle}</h2>
      <div className="chart-grid">
        <div className="card chart-card wide">
          <h3>{L.trendTitle}</h3>
          <p className="small muted">{L.trendNote}</p>
          <TrendChart c={c} />
        </div>

        <div className="card chart-card">
          <h3>{L.byQuestionTitle}</h3>
          <p className="small muted">{L.byQuestionNote}</p>
          <div className="legend">
            <span><i className="sw sw-before" /> {L.before}</span>
            <span><i className="sw sw-after" /> {L.after}</span>
          </div>
          <div className="hbars">
            {BY_QUESTION.map((q) => {
              const max = 5.5;
              return (
                <div key={q.key} className="hbar-row">
                  <span className="hbar-label">
                    {L.questions[q.key]}
                    {"isNew" in q && q.isNew && <span className="new-tag">{L.newTag}</span>}
                  </span>
                  <div className="hbar-pair">
                    <div className="hbar-track">
                      {q.before > 0 && <div className="hbar before" style={{ width: `${(q.before / max) * 100}%` }} />}
                      <span className="hbar-val">{q.before > 0 ? q.before.toFixed(1) : "0"}</span>
                    </div>
                    <div className="hbar-track">
                      <div className="hbar after" style={{ width: `${(q.after / max) * 100}%` }} />
                      <span className="hbar-val">{q.after.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card chart-card">
          <h3>{L.funnelTitle}</h3>
          <p className="small muted">{L.funnelNote}</p>
          <div className="hbars single">
            {FUNNEL.map((f) => (
              <div key={f.key} className="hbar-row">
                <span className="hbar-label">{L.funnel[f.key]}</span>
                <div className="hbar-track">
                  <div className="hbar after" style={{ width: `${f.value}%` }} />
                  <span className="hbar-val">{f.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card chart-card">
          <h3>{L.infoTitle}</h3>
          <p className="small muted">{L.infoNote}</p>
          <div className="hbars single">
            {INFO_OPENS.map((f) => (
              <div key={f.id} className="hbar-row">
                <span className="hbar-label">{L.infoLabels[f.id]}</span>
                <div className="hbar-track">
                  <div className="hbar after" style={{ width: `${(f.value / 10) * 100}%` }} />
                  <span className="hbar-val">{f.value.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card chart-card ab-card">
          <h3>{L.abTitle}</h3>
          <div className="ab">
            <div>
              <span className="muted small">{L.ab.a}</span>
              <strong>{L.ab.aVal}</strong>
            </div>
            <div>
              <span className="muted small">{L.ab.b}</span>
              <strong className="accent-num">{L.ab.bVal}</strong>
            </div>
          </div>
          <p className="status-line warn">⏳ {L.ab.verdict}</p>
          <p className="small">{L.ab.detail}</p>
        </div>
      </div>

      <h2 className="pres-h2">{L.laggingTitle}</h2>
      <div className="tile-grid">
        {L.lagging.map((t) => (
          <TileCard key={t.label} tile={t} arrow={L.beforeAfter} />
        ))}
      </div>

      <h2 className="pres-h2">{L.sideTitle}</h2>
      <div className="side-grid">
        {L.side.map((s) => (
          <div key={s.t} className="side-card">
            <strong>{s.t}</strong>
            <span>{s.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TileCard({ tile, hero, arrow }: { tile: Tile; hero?: boolean; arrow: string }) {
  return (
    <div className={`card tile ${hero ? "hero" : ""}`}>
      <span className="tile-label">{tile.label}</span>
      <div className="tile-values" aria-label={arrow}>
        <span className="tile-before">{tile.before}</span>
        <span className="tile-arrow">→</span>
        <span className="tile-after">{tile.after}</span>
      </div>
      {tile.status && (
        <span className={`status-line ${tile.status}`}>
          {tile.status === "good" ? "✓" : "⏳"} {tile.statusLabel}
        </span>
      )}
      <span className="tile-note">{tile.note}</span>
    </div>
  );
}

function MetricLine({ tile, big }: { tile: Tile; big?: boolean }) {
  return (
    <div className={`metric-line ${big ? "big" : ""}`}>
      <span className="tile-label">{tile.label}</span>
      <div className="tile-values">
        <span className="tile-before">{tile.before}</span>
        <span className="tile-arrow">→</span>
        <span className="tile-after">{tile.after}</span>
        {tile.status && (
          <span className={`status-line ${tile.status}`}>
            {tile.status === "good" ? "✓" : "⏳"} {tile.statusLabel}
          </span>
        )}
      </div>
      <span className="tile-note">{tile.note}</span>
    </div>
  );
}

// ------------------------------------------------------------------ Trend chart
function TrendChart({ c }: { c: PresContent }) {
  const L = c.launch;
  const [hover, setHover] = useState<number | null>(null);
  const W = 720, H = 260, padL = 40, padR = 16, padT = 34, padB = 34;
  const n = INQUIRY_TREND.length;
  const yMax = 20;
  const x = (i: number) => padL + (i / (n - 1)) * (W - padL - padR);
  const y = (v: number) => padT + (1 - v / yMax) * (H - padT - padB);
  const path = INQUIRY_TREND.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const phases = [
    { w: PHASE_STARTS.invoice, label: L.phaseLabels.invoice },
    { w: PHASE_STARTS.request, label: L.phaseLabels.request },
    { w: PHASE_STARTS.calculator, label: L.phaseLabels.calculator },
  ];
  const colW = (W - padL - padR) / (n - 1);

  return (
    <>
      <div className="trend-wrap">
        <svg viewBox={`0 0 ${W} ${H}`} className="trend" role="img" aria-label={L.trendTitle}>
          {[0, 5, 10, 15, 20].map((v) => (
            <g key={v}>
              <line x1={padL} x2={W - padR} y1={y(v)} y2={y(v)} className="grid" />
              <text x={padL - 8} y={y(v) + 4} className="axis" textAnchor="end">{v}</text>
            </g>
          ))}
          {phases.map((p) => (
            <g key={p.w}>
              <line x1={x(p.w - 1)} x2={x(p.w - 1)} y1={padT - 14} y2={H - padB} className="phase-line" />
              <text x={x(p.w - 1) + 5} y={padT - 18} className="phase-text">{p.label}</text>
            </g>
          ))}
          <path d={path} className="trend-line" />
          {INQUIRY_TREND.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r={hover === i ? 6 : 4} className="trend-dot" />
          ))}
          {/* last value, labeled directly */}
          <text x={x(n - 1)} y={y(INQUIRY_TREND[n - 1]) - 12} textAnchor="end" className="end-label">
            {INQUIRY_TREND[n - 1].toFixed(1)}
          </text>
          <text x={x(0)} y={y(INQUIRY_TREND[0]) - 12} className="end-label muted-label">
            {INQUIRY_TREND[0].toFixed(1)}
          </text>
          {INQUIRY_TREND.map((_, i) => (
            <text key={`x${i}`} x={x(i)} y={H - padB + 18} className="axis" textAnchor="middle">
              {i % 2 === 0 ? i + 1 : ""}
            </text>
          ))}
          {/* hover targets, wider than the marks */}
          {INQUIRY_TREND.map((_, i) => (
            <rect
              key={`h${i}`}
              x={x(i) - colW / 2}
              y={padT}
              width={colW}
              height={H - padT - padB}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={padT} y2={H - padB} className="crosshair" />}
        </svg>
        {hover !== null && (
          <div className="tooltip" style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(INQUIRY_TREND[hover]) / H) * 100}%` }}>
            <strong>{L.week} {hover + 1}</strong>
            <span>{INQUIRY_TREND[hover].toFixed(1)} {L.trendAxis}</span>
          </div>
        )}
      </div>
      <details className="table-view">
        <summary>{L.tableView}</summary>
        <table>
          <thead><tr><th>{L.week}</th><th>{L.trendAxis}</th></tr></thead>
          <tbody>
            {INQUIRY_TREND.map((v, i) => (
              <tr key={i}><td>{i + 1}</td><td>{v.toFixed(1)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}

// ------------------------------------------------------------------ Next steps tab
function Next({ c }: { c: PresContent }) {
  const N = c.next;
  return (
    <div className="pres-body">
      <h1>
        {N.title} <span className="accent">{N.accent}</span>
      </h1>

      <div className="ceiling">
        <strong>{N.ceilingTitle}</strong>
        <p>{N.ceiling}</p>
      </div>

      <div className="roadmap">
        {N.columns.map((col) => (
          <div key={col.title} className="card road-col">
            <div className="road-head">
              <h3>{col.title}</h3>
              <span className="muted small">{col.when}</span>
            </div>
            <ul>
              {col.items.map((it) => (
                <li key={it.t}>
                  <strong>{it.t}</strong>
                  {it.d && <span>{it.d}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="pres-h2">{N.betsTitle}</h2>
      <div className="bets">
        {N.bets.map((b) => (
          <div key={b.t} className="bet">
            <strong>{b.t}</strong>
            <p>{b.d}</p>
          </div>
        ))}
      </div>

      <div className="govern">
        <strong>{N.governTitle}</strong>
        <p>{N.govern}</p>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ Appendix tab
function Appendix({ c }: { c: PresContent }) {
  const A = c.appendix;
  return (
    <div className="pres-body">
      <h1>
        {A.title} <span className="accent">{A.accent}</span>
      </h1>
      <p className="lead">{A.lead}</p>
      <div className="appendix-wrap">
        <table className="appendix">
          <thead>
            <tr>
              <th>{A.cols.q}</th>
              <th>{A.cols.gap}</th>
              <th>{A.cols.built}</th>
              <th>{A.cols.risk}</th>
              <th>{A.cols.catch}</th>
            </tr>
          </thead>
          <tbody>
            {A.rows.map((r) => (
              <tr key={r.q}>
                <th scope="row" data-label={A.cols.q}>
                  <span className="ap-share">{r.share}</span>
                  {r.q}
                </th>
                <td data-label={A.cols.gap}>{r.gap}</td>
                <td data-label={A.cols.built}>
                  {r.built}{" "}
                  <Link to={r.link.to} className="link-btn">
                    {r.link.label} →
                  </Link>
                </td>
                <td data-label={A.cols.risk}>{r.risk}</td>
                <td data-label={A.cols.catch}>{r.catch}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
