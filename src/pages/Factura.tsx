import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { addDays, milestones, quote, settle, snapshot, RECOURSE_DAY_LATE, TERMS, type Phase } from "../lib/pricing.ts";
import { INVOICES, SME_NAME, approvalDate, type MockInvoice } from "../lib/invoices.ts";
import Money from "../components/Money.tsx";
import Assume from "../components/Assume.tsx";
import { useLang, usd } from "../i18n.tsx";

const phaseOf = (inv: MockInvoice) =>
  snapshot(inv.amount, inv.termDays, inv.approvedDaysAgo, inv.paidOnDay).phase;

export default function Factura() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const inv = id === "NUEVA" ? fromRequest(params) : INVOICES.find((i) => i.id === id);
  const { t } = useLang();
  if (!inv) {
    return (
      <section className="page">
        <h1>{t("inv.notFound")}</h1>
        <InvoicePicker current="" />
      </section>
    );
  }
  return <InvoiceView key={inv.id} inv={inv} />;
}

function InvoiceView({ inv }: { inv: MockInvoice }) {
  const { t, tf, date } = useLang();
  const [params, setParams] = useSearchParams();
  const approval = approvalDate(inv);
  const m = milestones(approval, inv.termDays);
  // The demo stops at the first day of recourse: past that, nothing changes.
  const maxDay = m.recourseDay;
  const realDay = inv.approvedDaysAgo;
  // A paid invoice is closed: nothing left to simulate.
  const closed = inv.paidOnDay !== undefined && inv.paidOnDay <= realDay;
  const [day, setDay] = useState(() => {
    if (closed) return realDay;
    const fromUrl = Number(params.get("dia"));
    return Number.isInteger(fromUrl) && params.has("dia") ? Math.min(maxDay, Math.max(0, fromUrl)) : realDay;
  });

  // Simulated day lives in the URL so a specific moment can be shared in the demo.
  // Written once the slider pauses: rewriting the address on every step makes
  // mobile Chrome throttle history updates and re-renders the whole app.
  useEffect(() => {
    const timer = setTimeout(() => {
      setParams(
        (prev) => {
          if (day === realDay) prev.delete("dia");
          else prev.set("dia", String(day));
          return prev;
        },
        { replace: true },
      );
    }, 350);
    return () => clearTimeout(timer);
  }, [day, realDay, setParams]);
  const clampDay = (d: number) => Math.min(maxDay, Math.max(0, d));

  const simDate = addDays(approval, day);

  const q = useMemo(() => quote(inv.amount, inv.termDays), [inv]);
  const s = useMemo(() => snapshot(inv.amount, inv.termDays, day, inv.paidOnDay), [inv, day]);
  const atRecourse = settle(inv.amount, inv.termDays, RECOURSE_DAY_LATE);

  // ---- Status message -------------------------------------------------------
  let title: string;
  let body: string;
  if (s.phase === "paid") {
    const paidDate = addDays(approval, inv.paidOnDay!);
    title = tf("inv.paidTitle", { remainder: usd(s.settlement!.remainderCents) });
    body =
      s.settlement!.daysLate > 0
        ? tf("inv.paidLateBody", { date: date(paidDate), days: s.settlement!.daysLate, cost: usd(s.costSoFarCents) })
        : tf("inv.paidBody", { date: date(paidDate), cost: usd(s.costSoFarCents) });
  } else if (s.phase === "recourse") {
    title = t("inv.recourseTitle");
    body = tf("inv.recourseBody", { owed: usd(s.balanceTodayCents), amount: usd(q.invoiceCents) });
  } else if (s.phase === "late") {
    title = tf("inv.lateTitle", { days: s.daysPastDue });
    body = tf("inv.lateBody", {
      daily: usd(q.dailyLateFeeCents),
      remainder: usd(s.remainderIfPaidTodayCents),
      lastDay: date(m.lastDayClientCanPay),
      recourse: date(m.recourseDate),
      owed: usd(atRecourse.smeOwesCents),
    });
  } else if (s.daysToDue === 0) {
    title = t("inv.dueToday");
    body = tf("inv.dueTodayBody", { remainder: usd(s.remainderIfPaidTodayCents) });
  } else {
    title = s.daysToDue <= 7 ? t("inv.dueSoon") : t("inv.onTrack");
    body = tf("inv.activeBody", {
      days: s.daysToDue,
      due: date(m.dueDate),
      remainder: usd(s.remainderIfPaidTodayCents),
    });
  }

  // ---- Upcoming milestones ----------------------------------------------------
  const upcoming =
    s.phase === "paid" || s.phase === "recourse"
      ? []
      : [
          { d: m.dueDay, label: t("inv.mDue"), date: m.dueDate },
          { d: m.lastPayDay, label: t("inv.mLastDay"), date: m.lastDayClientCanPay },
          { d: m.recourseDay, label: t("inv.mRecourse"), date: m.recourseDate, danger: true },
        ].filter((x) => x.d > day);

  // ---- Timeline geometry ------------------------------------------------------
  const pct = (d: number) => `${(Math.min(d, maxDay) / maxDay) * 100}%`;
  const ticks = [
    { d: 0, label: t("inv.mAdvance"), date: m.advancePaid },
    { d: m.dueDay, label: t("inv.mDue"), date: m.dueDate },
    { d: m.recourseDay, label: t("inv.mRecourse"), date: m.recourseDate },
  ];
  const paidShown = inv.paidOnDay !== undefined && inv.paidOnDay <= day;

  return (
    <section className="page invoice">
      {params.get("nueva") === "1" ? (
        <div className="new-banner">
          <strong>{tf("inv.newBanner", { amount: usd(q.advanceCents) })}</strong>
          <span>{t("inv.newNote")}</span>
        </div>
      ) : (
        <InvoicePicker current={inv.id} />
      )}

      <div className="inv-head">
        <div>
          <p className="muted small">{t("inv.title")} {inv.id}</p>
          <h1>{inv.client}</h1>
        </div>
        <dl className="inv-facts">
          <div><dt>{t("inv.amount")}</dt><dd><Money cents={q.invoiceCents} /></dd></div>
          <div><dt>{t("inv.term")}</dt><dd>{inv.termDays} {t("sim.days")}</dd></div>
        </dl>
      </div>

      <div className={`status-card ${statusTone(s.phase, s.daysToDue)}`}>
        <span className="status-pill">{t(`inv.st.${s.phase}` as const)}</span>
        <h2>{title}</h2>
        <p>{body}</p>
      </div>

      {/* Timeline */}
      <div className="card timeline-card">
        <h3>{t("inv.timeline")}</h3>
        <div className="timeline">
          <div className="seg seg-term" style={{ left: 0, width: pct(m.dueDay) }} />
          <div
            className="seg seg-grace"
            style={{ left: pct(m.dueDay), width: `calc(${pct(m.recourseDay)} - ${pct(m.dueDay)})` }}
          />
          <div
            className="seg seg-recourse"
            style={{ left: pct(m.recourseDay), right: 0 }}
          />
          {ticks.map((tk) => (
            <div key={tk.d} className="tick" style={{ left: pct(tk.d) }} />
          ))}
          {paidShown && (
            <div className="paid-marker" style={{ left: pct(inv.paidOnDay!) }} title={t("inv.mPaid")} />
          )}
          <div className="today" style={{ left: pct(day) }}>
            <span>{t("inv.today")}</span>
          </div>
        </div>
        <div className="tick-labels">
          {ticks.map((tk, i) => (
            <div key={tk.d} className={`tick-label tl-${i}`} style={{ left: pct(tk.d) }}>
              <strong>{tk.label}</strong>
              <span>{date(tk.date)}</span>
            </div>
          ))}
        </div>

        {!closed && (
        <div className="sim-control">
          <span className="demo-tag">{t("inv.demo")}</span>
          <label htmlFor="sim-day" className="field-label">
            {t("inv.simulate")}: <strong>{date(simDate)}</strong>{" "}
            <span className="muted sim-dayno">({tf("inv.simDay", { day })})</span>
          </label>
          <div className="sim-row">
            <button
              type="button"
              className="step-btn"
              aria-label={t("inv.dayBack")}
              onClick={() => setDay((d) => clampDay(d - 1))}
              disabled={day <= 0}
            >
              −
            </button>
            <input
              id="sim-day"
              type="range"
              min={0}
              max={maxDay}
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
            />
            <button
              type="button"
              className="step-btn"
              aria-label={t("inv.dayForward")}
              onClick={() => setDay((d) => clampDay(d + 1))}
              disabled={day >= maxDay}
            >
              +
            </button>
          </div>
          <div className="jump-chips">
            {[
              { d: realDay, label: t("inv.jToday") },
              { d: m.dueDay, label: t("inv.jDue") },
              { d: m.lastPayDay, label: t("inv.jLast") },
              { d: m.recourseDay, label: t("inv.jRecourse") },
            ].map((j) => (
              <button
                key={j.label}
                type="button"
                className={`jump ${day === j.d ? "active" : ""}`}
                onClick={() => setDay(clampDay(j.d))}
              >
                {j.label}
              </button>
            ))}
          </div>
        </div>
        )}
      </div>

      <div className="inv-grid">
        {/* Money */}
        <div className="card inv-money">
          <h3>{t("inv.money")}</h3>
          <dl className="breakdown">
            <div><dt>{tf("inv.received", { date: date(approval) })}</dt><dd><Money cents={q.advanceCents} /></dd></div>
            <div><dt>{t("sim.interest")} ({inv.termDays} {t("sim.days")})<Assume id="A3" /></dt><dd><Money cents={q.interestCents} /></dd></div>
            <div><dt>{t("sim.fee")}</dt><dd><Money cents={q.feeCents} /></dd></div>
            {s.lateFeeSoFarCents > 0 && (
              <div className="warn"><dt>{t("inv.lateFees")}</dt><dd><Money cents={s.lateFeeSoFarCents} /></dd></div>
            )}
            <div className="total"><dt>{t("inv.costsSoFar")}</dt><dd><Money cents={s.costSoFarCents} /></dd></div>
            {s.phase === "paid" && (
              <div className="total good"><dt>{t("inv.remainderPaid")}</dt><dd><Money cents={s.settlement!.remainderCents} /></dd></div>
            )}
            {(s.phase === "active" || s.phase === "late") && (
              <div className="total good"><dt>{t("inv.ifPaidToday")}<Assume id="A7" /></dt><dd><Money cents={s.remainderIfPaidTodayCents} /></dd></div>
            )}
            {s.phase === "recourse" && (
              <div className="total bad"><dt>{t("inv.youOwe")}</dt><dd><Money cents={s.balanceTodayCents} /></dd></div>
            )}
          </dl>
        </div>

        {/* Next */}
        <div className="card inv-next">
          <h3>{t("inv.next")}</h3>
          {upcoming.length === 0 ? (
            <p className="muted">{s.phase === "paid" ? t("inv.nothingNext") : t("inv.recourseNext")}</p>
          ) : (
            <ul className="next-list">
              {upcoming.map((m) => (
                <li key={m.d} className={m.danger ? "danger" : ""}>
                  <strong>
                    {m.label}
                    {m.danger && <Assume id="A5" />}
                  </strong>
                  <span>
                    {date(m.date)} · {tf("inv.inDays", { days: m.d - day })}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {s.phase === "late" && (
            <div className="settle">
              <span className="proposal-tag">{t("inv.proposal")}</span>
              <h4>{t("inv.settleTitle")}</h4>
              <p>{tf("inv.settleBody", { balance: usd(s.balanceTodayCents), amount: usd(q.invoiceCents) })}</p>
              <p className="small muted">
                {tf("inv.settleSaves", { saves: usd(atRecourse.smeOwesCents - s.balanceTodayCents) })}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** An invoice just approved in the request flow, rebuilt from the URL (no backend in the prototype). */
function fromRequest(p: URLSearchParams): MockInvoice | undefined {
  const amount = Math.round(Number(p.get("monto")));
  const termDays = Math.round(Number(p.get("plazo")));
  const client = p.get("cliente")?.trim();
  if (!client || !(amount > 0) || termDays < TERMS.minTermDays || termDays > TERMS.maxTermDays) return undefined;
  return { id: p.get("num") || "NUEVA", client, amount, termDays, approvedDaysAgo: 0 };
}

function statusTone(phase: Phase, daysToDue: number) {
  if (phase === "paid") return "tone-good";
  if (phase === "recourse") return "tone-bad";
  if (phase === "late") return "tone-warn";
  return daysToDue <= 7 ? "tone-soon" : "tone-ok";
}

function InvoicePicker({ current }: { current: string }) {
  const { t, tf } = useLang();
  return (
    <div className="picker">
      <span className="muted small">{tf("inv.others", { sme: SME_NAME })}</span>
      <div className="picker-chips">
        {INVOICES.map((i) => {
          const ph = phaseOf(i);
          return (
            <Link key={i.id} to={`/factura/${i.id}`} className={`chip ${i.id === current ? "active" : ""}`}>
              <span className={`dot dot-${ph}`} />
              {i.id} · {t(`inv.st.${ph}` as const)}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
