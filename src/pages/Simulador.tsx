import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { quote, TERMS } from "../lib/pricing.ts";
import { Breakdown, LateTable } from "../components/Breakdown.tsx";
import Money from "../components/Money.tsx";
import { useLang } from "../i18n.tsx";
import AmountInput from "../components/AmountInput.tsx";
import TermInput from "../components/TermInput.tsx";

const PRESETS = [30, 60, 90, 120];
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export default function Simulador() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const [amount, setAmount] = useState(() => Math.round(Number(params.get("monto"))) || 10_000);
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

  return (
    <section className="page sim">
      <div>
        <h1>
          {t("sim.title")} <span className="accent">{t("sim.accent")}</span>
        </h1>
        <p className="lead">{t("sim.lead")}</p>

        <div className="panel">
          <label className="field-label" htmlFor="monto">{t("sim.amount")}</label>
          <AmountInput id="monto" value={amount} onChange={setAmount} />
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
          <TermInput
            id="plazo"
            value={term}
            min={TERMS.minTermDays}
            max={TERMS.maxTermDays}
            onChange={setTerm}
            rangeHint={t("sim.termHint")}
          />
        </div>
      </div>

      {q && (
        <div className="card result">
          <p className="muted">{t("sim.today")}</p>
          <p className="big"><Money cents={q.advanceCents} /></p>
          <p className="muted small">{t("sim.todayNote")}</p>

          <Breakdown amount={amount} term={term} />
          <LateTable amount={amount} term={term} />
        </div>
      )}
    </section>
  );
}
