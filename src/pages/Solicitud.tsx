import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDays, daysBetween, milestones, quote, TERMS } from "../lib/pricing.ts";
import { INVOICES, SME_NAME, todayIso } from "../lib/invoices.ts";
import { useLang } from "../i18n.tsx";
import AmountInput from "../components/AmountInput.tsx";
import Money from "../components/Money.tsx";
import { Breakdown, LateTable } from "../components/Breakdown.tsx";

type Step = 1 | 2;

export default function Solicitud() {
  const { t, tf, date } = useLang();
  const navigate = useNavigate();
  const today = todayIso();
  const minDue = addDays(today, TERMS.minTermDays);
  const maxDue = addDays(today, TERMS.maxTermDays);

  const [step, setStep] = useState<Step>(1);
  const [client, setClient] = useState("");
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState(10_000);
  const [due, setDue] = useState(addDays(today, 60));
  const [accepted, setAccepted] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const term = due ? daysBetween(today, due) : NaN;
  const errors = {
    client: client.trim() === "" ? t("req.errClient") : "",
    amount: amount <= 0 ? t("req.errAmount") : "",
    due:
      !due || !Number.isInteger(term)
        ? t("req.errDue")
        : term < TERMS.minTermDays || term > TERMS.maxTermDays
          ? tf("req.errTerm", { min: date(minDue), max: date(maxDue) })
          : "",
  };
  const valid = !errors.client && !errors.amount && !errors.due;
  // The preview only needs amount and term, not the client name.
  const priceable = !errors.amount && !errors.due;
  const q = useMemo(() => (priceable ? quote(amount, term) : null), [priceable, amount, term]);
  const m = priceable ? milestones(today, term) : null;
  const clients = [...new Set(INVOICES.map((i) => i.client))];

  const confirm = () => {
    const p = new URLSearchParams({
      cliente: client.trim(),
      monto: String(amount),
      plazo: String(term),
      nueva: "1",
    });
    if (number.trim()) p.set("num", number.trim());
    navigate(`/factura/NUEVA?${p.toString()}`);
  };

  return (
    <section className="page request">
      <p className="muted small">{SME_NAME}</p>
      <h1>
        {t("req.title")} <span className="accent">{t("req.accent")}</span>
      </h1>

      <ol className="steps">
        <li className={step === 1 ? "current" : "done"}>{t("req.step1")}</li>
        <li className={step === 2 ? "current" : ""}>{t("req.step2")}</li>
        <li>{t("req.step3")}</li>
      </ol>

      {step === 1 && (
        <div className="req-grid">
          <form
            className="card req-form"
            onSubmit={(e) => {
              e.preventDefault();
              setTouched(true);
              if (valid) setStep(2);
            }}
            noValidate
          >
            <label className="field-label" htmlFor="client">{t("req.client")}</label>
            <input
              id="client"
              className={"input" + (touched && errors.client ? " invalid" : "")}
              list="known-clients"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder={t("req.clientPh")}
              autoComplete="off"
            />
            <datalist id="known-clients">
              {clients.map((c) => <option key={c} value={c} />)}
            </datalist>
            {touched && errors.client && <p className="field-hint">{errors.client}</p>}

            <label className="field-label" htmlFor="num">{t("req.number")}</label>
            <input
              id="num"
              className="input"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder={t("req.numberPh")}
              autoComplete="off"
            />

            <label className="field-label" htmlFor="monto">{t("sim.amount")}</label>
            <AmountInput id="monto" value={amount} onChange={setAmount} />
            {touched && errors.amount && <p className="field-hint">{errors.amount}</p>}

            <label className="field-label" htmlFor="due">{t("req.due")}</label>
            <input
              id="due"
              type="date"
              className={"input" + (errors.due ? " invalid" : "")}
              min={minDue}
              max={maxDue}
              value={due}
              onChange={(e) => setDue(e.target.value)}
            />
            {errors.due ? (
              <p className="field-hint">{errors.due}</p>
            ) : (
              <p className="small muted field-note">{tf("req.termIs", { days: term })}</p>
            )}

            <button type="submit" className="btn req-next">{t("req.review")}</button>
          </form>

          <aside className="card req-preview">
            <p className="muted">{t("sim.today")}</p>
            <p className="big">{q ? <Money cents={q.advanceCents} /> : "—"}</p>
            {q && (
              <p className="small muted">
                {t("req.previewNote")}
                <Money cents={q.costOnTimeCents} />
              </p>
            )}
          </aside>
        </div>
      )}

      {step === 2 && q && (
        <div className="req-review">
          <div className="card review-card">
            <div className="review-head">
              <div>
                <p className="muted small">{t("req.reviewOf")}</p>
                <h2>{client.trim()}</h2>
                {number.trim() && <p className="muted small">{number.trim()}</p>}
              </div>
              <button type="button" className="link-btn" onClick={() => setStep(1)}>
                {t("req.edit")}
              </button>
            </div>

            <ol className="review-timeline">
              <li>
                <span className="rt-date">{t("req.whenToday")}</span>
                <span className="rt-what">{t("req.rtAdvance")}</span>
                <span className="rt-amt good"><Money cents={q.advanceCents} /></span>
              </li>
              <li>
                <span className="rt-date">{date(m!.dueDate)}</span>
                <span className="rt-what">{t("req.rtRemainder")}</span>
                <span className="rt-amt good"><Money cents={q.remainderOnTimeCents} /></span>
              </li>
              <li className="danger">
                <span className="rt-date">{date(m!.recourseDate)}</span>
                <span className="rt-what">{t("req.rtRecourse")}</span>
                <span className="rt-amt"></span>
              </li>
            </ol>

            <Breakdown amount={amount} term={term} />
          </div>

          <div className="card review-card">
            <LateTable amount={amount} term={term} />
          </div>

          <div className="card review-card confirm-card">
            <label className="ack">
              <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
              <span>
                {t("req.ack")}
                <strong><Money cents={q.costOnTimeCents} /></strong>
                {tf("req.ack2", { date: date(m!.lastDayClientCanPay) })}
              </span>
            </label>
            <div className="confirm-row">
              <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                {t("req.back")}
              </button>
              <button type="button" className="btn" disabled={!accepted} onClick={confirm}>
                {t("req.confirm")}
                <Money cents={q.advanceCents} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
