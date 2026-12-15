import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { quote, settle, TERMS } from "../lib/pricing.ts";
import Money from "../components/Money.tsx";

const PRESETS = [30, 60, 90, 120];
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export default function Simulador() {
  const [params, setParams] = useSearchParams();
  const [amount, setAmount] = useState(() => Number(params.get("monto")) || 10_000);
  const [term, setTerm] = useState(() =>
    clamp(Math.round(Number(params.get("plazo")) || 60), TERMS.minTermDays, TERMS.maxTermDays),
  );

  // Keep the URL in sync so any state can be shared as a link (agents, WhatsApp).
  useEffect(() => {
    setParams({ monto: String(amount), plazo: String(term) }, { replace: true });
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
          Simulador de <span className="accent">adelanto</span>
        </h1>
        <p className="lead">Todo lo que vas a recibir y pagar, antes de decidir.</p>

        <div className="panel">
          <label className="field-label" htmlFor="monto">Monto de tu factura (USD)</label>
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
          <span className="field-label">Plazo de la factura</span>
          <div className="seg">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={p === term ? "active" : ""}
                onClick={() => setTerm(p)}
                data-days={p}
              >
                <span translate="no">{p}</span> días
              </button>
            ))}
          </div>
          <label className="field-label" htmlFor="plazo">Otro plazo (30 a 120 días)</label>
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
          <p className="muted">Recibes hoy</p>
          <p className="big"><Money cents={q.advanceCents} /></p>
          <p className="muted small">85% del valor de tu factura, el día de la aprobación.</p>

          <dl className="breakdown">
            <div><dt>Interés ({term} días)</dt><dd><Money cents={q.interestCents} /></dd></div>
            <div><dt>Comisión (1%)</dt><dd><Money cents={q.feeCents} /></dd></div>
            <div className="total"><dt>Costo total</dt><dd><Money cents={q.costOnTimeCents} /></dd></div>
            <div><dt>Recibes cuando tu cliente pague</dt><dd><Money cents={q.remainderOnTimeCents} /></dd></div>
            <div className="total"><dt>Total que recibes</dt><dd><Money cents={q.totalReceivedOnTimeCents} /></dd></div>
          </dl>

          <h3>¿Y si tu cliente paga tarde?</h3>
          <table className="late">
            <tbody>
              {late.map((s) => (
                <tr key={s.daysLate} className={s.status}>
                  <td><span translate="no">{s.daysLate}</span> días tarde</td>
                  <td>
                    {s.status === "recourse" ? (
                      <>Debes cubrir <Money cents={s.smeOwesCents} /></>
                    ) : (
                      <>Recibes <Money cents={s.remainderCents} /></>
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
