import { useMemo, useState } from "react";
import { quote, snapshot, TERMS } from "../lib/pricing.ts";
import { INVOICES } from "../lib/invoices.ts";
import { useLang, usd, type Lang } from "../i18n.tsx";
import AmountInput from "../components/AmountInput.tsx";
import TermInput from "../components/TermInput.tsx";

type Mode = "sim" | "invoice";

/** Messages are written in the customer's language, which may differ from the agent's UI language. */
const MSG = {
  es: {
    sim: "Hola, te comparto el cálculo para tu factura de {amount} a {term} días: hoy recibes {advance}, el costo total es {cost} y cuando tu cliente nos pague te enviamos {remainder}. Aquí puedes ver el detalle y qué pasa si tu cliente paga tarde: {link}",
    invoice: "Hola, aquí puedes ver en todo momento el estado de tu factura {id} a {client}: las próximas fechas, lo que recibes y qué pasa si se atrasa. {link}",
  },
  en: {
    sim: "Hi, here is the calculation for your {amount} invoice at {term} days: you receive {advance} today, the total cost is {cost}, and when your client pays us we send you {remainder}. You can see the details, and what happens if your client pays late, here: {link}",
    invoice: "Hi, you can follow your invoice {id} to {client} here at any time: upcoming dates, what you receive, and what happens if payment is late. {link}",
  },
} as const;

const fill = (tpl: string, v: Record<string, string | number>) =>
  tpl.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

export default function Agente() {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("sim");
  const [amount, setAmount] = useState(10_000);
  const [term, setTerm] = useState(60);
  const [invId, setInvId] = useState(INVOICES[2].id);
  const [custLang, setCustLang] = useState<Lang>("es");
  const [copied, setCopied] = useState<"" | "link" | "msg">("");

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const inv = INVOICES.find((i) => i.id === invId)!;

  const { link, message } = useMemo(() => {
    if (mode === "sim") {
      const q = quote(amount || 1, term);
      const link = `${origin}/simulador?monto=${amount}&plazo=${term}&lang=${custLang}`;
      const message = fill(MSG[custLang].sim, {
        amount: usd(q.invoiceCents),
        term,
        advance: usd(q.advanceCents),
        cost: usd(q.costOnTimeCents),
        remainder: usd(q.remainderOnTimeCents),
        link,
      });
      return { link, message };
    }
    const link = `${origin}/factura/${inv.id}?lang=${custLang}`;
    const message = fill(MSG[custLang].invoice, { id: inv.id, client: inv.client, link });
    return { link, message };
  }, [mode, amount, term, inv, custLang, origin]);

  const copy = async (what: "link" | "msg") => {
    try {
      await navigator.clipboard.writeText(what === "link" ? link : message);
      setCopied(what);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      /* clipboard unavailable: the text is still selectable */
    }
  };

  const invPhase = (id: string) => {
    const i = INVOICES.find((x) => x.id === id)!;
    return snapshot(i.amount, i.termDays, i.approvedDaysAgo, i.paidOnDay).phase;
  };

  return (
    <section className="page agent">
      <p className="muted small">{t("ag.kicker")}</p>
      <h1>
        {t("ag.title")} <span className="accent">{t("ag.accent")}</span>
      </h1>
      <p className="lead">{t("ag.lead")}</p>

      <div className="agent-grid">
        <div className="card agent-form">
          <span className="field-label">{t("ag.question")}</span>
          <div className="seg">
            <button type="button" className={mode === "sim" ? "active" : ""} onClick={() => setMode("sim")}>
              {t("ag.modeSim")}
            </button>
            <button type="button" className={mode === "invoice" ? "active" : ""} onClick={() => setMode("invoice")}>
              {t("ag.modeInvoice")}
            </button>
          </div>
          <p className="small muted">{mode === "sim" ? t("ag.modeSimNote") : t("ag.modeInvoiceNote")}</p>

          {mode === "sim" ? (
            <>
              <label className="field-label" htmlFor="ag-monto">{t("sim.amount")}</label>
              <AmountInput id="ag-monto" value={amount} onChange={setAmount} />
              <label className="field-label" htmlFor="ag-plazo">{t("sim.term")}</label>
              <TermInput
                id="ag-plazo"
                value={term}
                min={TERMS.minTermDays}
                max={TERMS.maxTermDays}
                onChange={setTerm}
                rangeHint={t("sim.termHint")}
              />
            </>
          ) : (
            <>
              <label className="field-label" htmlFor="ag-inv">{t("ag.invoice")}</label>
              <select id="ag-inv" className="input" value={invId} onChange={(e) => setInvId(e.target.value)}>
                {INVOICES.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.id} · {i.client} · {t(`inv.st.${invPhase(i.id)}` as const)}
                  </option>
                ))}
              </select>
            </>
          )}

          <span className="field-label">{t("ag.custLang")}</span>
          <div className="seg">
            {(["es", "en"] as Lang[]).map((l) => (
              <button key={l} type="button" className={custLang === l ? "active" : ""} onClick={() => setCustLang(l)}>
                {l === "es" ? "Español" : "English"}
              </button>
            ))}
          </div>
        </div>

        <div className="card agent-out">
          <span className="field-label">{t("ag.message")}</span>
          <div className="wa-bubble">{message}</div>
          <div className="agent-actions">
            <button type="button" className="btn" onClick={() => copy("msg")}>
              {copied === "msg" ? t("ag.copied") : t("ag.copyMsg")}
            </button>
            <a
              className="btn btn-outline"
              href={`https://wa.me/?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noreferrer"
            >
              {t("ag.openWa")}
            </a>
          </div>

          <span className="field-label">{t("ag.link")}</span>
          <div className="link-row">
            <code>{link}</code>
            <button type="button" className="link-btn" onClick={() => copy("link")}>
              {copied === "link" ? t("ag.copied") : t("ag.copyLink")}
            </button>
          </div>
          <a className="link-btn small" href={link} target="_blank" rel="noreferrer">
            {t("ag.preview")}
          </a>

          <div className="rule">
            <strong>{t("ag.ruleTitle")}</strong>
            <p className="small">{t("ag.rule")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
