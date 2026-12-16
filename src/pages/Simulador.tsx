import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { quote, settle, TERMS } from "../lib/pricing.ts";
import Money from "../components/Money.tsx";
import { useLang } from "../i18n.tsx";

const PRESETS = [30, 60, 90, 120];
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export default function Simulador() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const [amount, setAmount] = useState(() => Number(params.get("monto")) || 10_000);
  const [term, setTerm] = useState(() =>
    clamp(Math.round(Number(params.get("plazo")) || 60), TERMS.minTermDays, TERMS.maxTermDays),
  );

  // Keep the URL in sync so any state can be shared as a link (agents, WhatsApp).
  useEffect(() => {
    setParams(
      (prev) => {
        prev.set("monto", String(amount));
        prev.set("plazo", String(term));
        return prev;
      },
      { replace: true },
    );
  }, [amount, term, setParams]);

  const valid = amount > 0;
  const q = useMemo(() => (valid ? quote(amount, term) : null), [amount, term, valid]);
  const late = useMemo(
    () => (valid ? [10, 20, 29, 30].map((d) => settle(amount, term, d)) : []),
    [amount, term, valid],
  );

  return (
    <section className="page sim">
      <div>
        <h1>
          {t("sim.title")} <span className="accent">{t("sim.accent")}</span>
        </h1>
        <p className="lead">{t("sim.lead")}</p>

        <div className="panel">
          <label className="field-label" htmlFor="monto">{t("sim.amount")}</label>
          <input
            id="monto"
            className="input"
            type="number"
            min={1}
            step={100}
            value={amount || ""}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <div className="panel">
          <span className="field-label">{t("sim.term")}</span>
          <div className="seg">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={p === term ? "active" : ""}
                onClick={() => setTerm(p)}
                data-days={p}
              >
                {p} {t("sim.days")}
              </button>
            ))}
          </div>
          <label className="field-label" htmlFor="plazo">{t("sim.customTerm")}</label>
          <input
            id="plazo"
            className="input"
            type="number"
            min={TERMS.minTermDays}
            max={TERMS.maxTermDays}
            value={term}
            onChange={(e) =>
              setTerm(clamp(Math.round(Number(e.target.value)), TERMS.minTermDays, TERMS.maxTermDays))
            }
          />
        </div>
      </div>

      {q && (
        <div className="card result">
          <p className="muted">{t("sim.today")}</p>
          <p className="big"><Money cents={q.advanceCents} /></p>
          <p className="muted small">{t("sim.todayNote")}</p>

          <dl className="breakdown">
            <div><dt>{t("sim.interest")} ({term} {t("sim.days")})</dt><dd><Money cents={q.interestCents} /></dd></div>
            <div><dt>{t("sim.fee")}</dt><dd><Money cents={q.feeCents} /></dd></div>
            <div className="total"><dt>{t("sim.cost")}</dt><dd><Money cents={q.costOnTimeCents} /></dd></div>
            <div><dt>{t("sim.remainder")}</dt><dd><Money cents={q.remainderOnTimeCents} /></dd></div>
            <div className="total"><dt>{t("sim.total")}</dt><dd><Money cents={q.totalReceivedOnTimeCents} /></dd></div>
          </dl>

          <h3>{t("sim.lateTitle")}</h3>
          <table className="late">
            <tbody>
              {late.map((s) => (
                <tr key={s.daysLate} className={s.status}>
                  <td>{s.daysLate} {t("sim.daysLate")}</td>
                  <td>
                    {s.status === "recourse" ? (
                      <>{t("sim.youOwe")} <Money cents={s.smeOwesCents} /></>
                    ) : (
                      <>{t("sim.youReceive")} <Money cents={s.remainderCents} /></>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
