import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";

/**
 * Our own reviewed copy in both languages. The whole page is marked
 * translate="no" so the browser never machine-translates financial terms
 * (that is how Ábaco's live simulator ends up showing NaN).
 *
 * Glossary (keep consistent):
 *   adelanto = advance · comisión = fee · plazo = term
 *   cliente = client (the SME's customer who pays the invoice)
 *   remanente = remainder · vencimiento = due date
 */

export type Lang = "es" | "en";

const dict = {
  es: {
    "meta.title": "Prototipo · Calculadora de adelantos",
    "badge": "Prototipo",
    "nav.simulator": "Simulador",
    "nav.request": "Solicitar adelanto",
    "nav.invoice": "Mi factura",
    "nav.agents": "Agentes",
    "nav.case": "Supuestos",
    "nav.presentation": "Presentación",
    "footer":
      "Prototipo creado por Ben Sykora como parte de un proceso de entrevista. No está afiliado a Ábaco ni es una oferta de financiamiento. Datos y condiciones ficticios del caso.",

    "home.accent": "Sin sorpresas",
    "home.title": "en cada etapa de tu adelanto",
    "home.lead":
      "Las consultas a soporte son un síntoma: el cliente no sabe qué esperar de su dinero. Este prototipo acompaña al cliente en todo el recorrido, con un solo motor de cálculo.",
    "home.s1.title": "Antes de registrarte",
    "home.s1.body": "Entiende cuánto recibes hoy, cuánto cuesta y qué pasa si tu cliente paga tarde.",
    "home.s2.title": "Al adelantar una factura",
    "home.s2.body": "El desglose completo de esta factura antes de confirmar.",
    "home.s3.title": "Mientras esperas el pago",
    "home.s3.body": "Estado, próximas fechas y qué pasa si se atrasa, siempre visible.",
    "home.assumptions": "Supuestos y preguntas abiertas para el equipo de Ábaco",
    "home.agents": "Herramienta para agentes de soporte",

    "sim.title": "Simulador de",
    "sim.accent": "adelanto",
    "sim.lead": "Todo lo que vas a recibir y pagar, antes de decidir.",
    "sim.amount": "Monto de tu factura (USD)",
    "sim.term": "Plazo de la factura",
    "sim.days": "días",
    "sim.customTerm": "Otro plazo (30 a 120 días)",
    "sim.termHint": "El plazo debe estar entre 30 y 120 días.",
    "sim.today": "Recibes hoy",
    "sim.todayNote": "85% del valor de tu factura, el día de la aprobación.",
    "sim.interest": "Interés",
    "sim.fee": "Comisión (1%)",
    "sim.cost": "Costo total",
    "sim.remainder": "Recibes cuando tu cliente nos pague",
    "sim.total": "Total que recibes",
    "sim.lateTitle": "¿Y si tu cliente paga tarde?",
    "sim.daysLate": "días tarde",
    "sim.youReceive": "Recibes",
    "sim.youOwe": "Debes cubrir",
    "sim.perDayA": "Cada día de atraso te cuesta",
    "sim.perDayB": "(0.1% del adelanto por día).",
    "sim.colDays": "Días de atraso",
    "sim.colFee": "Cargo por atraso",
    "sim.colCost": "Costo total",
    "sim.colReceive": "Recibes",
    "sim.onTime": "0 (a tiempo)",
    "sim.recourseNote": "Después de 30 días de atraso, cubres el saldo con nosotros: el adelanto más todos los costos. Tu cliente te sigue debiendo la factura completa.",

    "inv.title": "Factura",
    "inv.for": "Cliente",
    "inv.amount": "Monto",
    "inv.term": "Plazo",
    "inv.onTrack": "Todo en orden",
    "inv.dueSoon": "Tu cliente paga pronto",
    "inv.dueToday": "Tu cliente paga hoy",
    "inv.activeBody": "Tu cliente debe pagarnos en {days} días, el {due}. Cuando nos pague, te enviamos {remainder}.",
    "inv.dueTodayBody": "Hoy vence la factura. Cuando tu cliente nos pague, te enviamos {remainder}.",
    "inv.lateTitle": "Tu cliente lleva {days} días de atraso",
    "inv.lateBody": "Cada día de atraso te cuesta {daily}. Si tu cliente nos paga hoy, recibes {remainder}. Si no ha pagado al {lastDay}, desde el {recourse} cubres el saldo de {owed}.",
    "inv.recourseTitle": "Ahora cubres el saldo",
    "inv.recourseBody": "Tu cliente lleva más de 30 días de atraso. Nos debes {owed}: el adelanto más todos los costos. Tu cliente te sigue debiendo la factura completa de {amount}.",
    "inv.paidTitle": "Pagada. Te enviamos {remainder}",
    "inv.paidBody": "Tu cliente nos pagó el {date}. Costo total: {cost}.",
    "inv.paidLateBody": "Tu cliente nos pagó el {date}, con {days} días de atraso. Costo total: {cost}.",
    "inv.timeline": "Línea de tiempo",
    "inv.mAdvance": "Recibiste el adelanto",
    "inv.mDue": "Vence la factura",
    "inv.mLastDay": "Último día para que tu cliente pague",
    "inv.mRecourse": "Cubres el saldo",
    "inv.mPaid": "Tu cliente pagó",
    "inv.today": "Hoy",
    "inv.money": "Tu dinero",
    "inv.received": "Recibiste el {date}",
    "inv.costsSoFar": "Costos hasta hoy",
    "inv.lateFees": "Cargos por atraso",
    "inv.ifPaidToday": "Si tu cliente nos paga hoy, recibes",
    "inv.remainderPaid": "Te enviamos",
    "inv.youOwe": "Nos debes",
    "inv.next": "Lo que sigue",
    "inv.nothingNext": "Nada pendiente. Este adelanto está cerrado.",
    "inv.inDays": "en {days} días",
    "inv.recourseNext": "Escríbenos para acordar cómo cubrir el saldo. Si tu cliente te paga, puedes usar ese pago.",
    "inv.settleTitle": "Detén los cargos por atraso",
    "inv.settleBody": "Puedes cerrar este adelanto hoy pagándonos {balance}. Los cargos se detienen y cobras la factura completa de {amount} directamente a tu cliente.",
    "inv.settleSaves": "Frente a esperar al día 31, ahorras hasta {saves}.",
    "inv.proposal": "Propuesta",
    "inv.demo": "Control de demostración",
    "inv.simulate": "Simula la fecha de hoy",
    "inv.simDay": "Día {day} desde la aprobación",
    "inv.reset": "Volver a hoy",
    "inv.dayBack": "Un día antes",
    "inv.dayForward": "Un día después",
    "inv.jToday": "Hoy",
    "inv.jDue": "Vencimiento",
    "inv.jLast": "Último día",
    "inv.jRecourse": "Corte",
    "inv.others": "Facturas de {sme}",
    "inv.notFound": "No encontramos esa factura.",
    "inv.st.active": "En plazo",
    "inv.st.late": "Atrasada",
    "inv.st.recourse": "Saldo pendiente",
    "inv.st.paid": "Pagada",
    "req.title": "Solicita un",
    "req.accent": "adelanto",
    "req.step1": "Tu factura",
    "req.step2": "Revisa",
    "req.step3": "Recibe el dinero",
    "req.client": "Cliente que paga la factura",
    "req.clientPh": "Ej. Supermercados El Roble",
    "req.number": "Número de factura (DTE), opcional",
    "req.numberPh": "Ej. DTE-01-0001234",
    "req.due": "Fecha de vencimiento de la factura",
    "req.termIs": "Plazo: {days} días desde hoy.",
    "req.review": "Revisar el desglose",
    "req.errClient": "Escribe el nombre de tu cliente.",
    "req.errAmount": "Ingresa el monto de la factura.",
    "req.errDue": "Elige la fecha de vencimiento.",
    "req.errTerm": "La fecha debe estar entre el {min} y el {max} (30 a 120 días).",
    "req.previewNote": "Costo total si tu cliente paga a tiempo: ",
    "req.reviewOf": "Adelanto sobre tu factura a",
    "req.edit": "Editar",
    "req.whenToday": "Hoy",
    "req.rtAdvance": "Te enviamos el adelanto (85%)",
    "req.rtRemainder": "Tu cliente nos paga y te enviamos el resto",
    "req.rtRecourse": "Si tu cliente aún no ha pagado, cubres el saldo",
    "req.ack": "Entiendo que este adelanto cuesta ",
    "req.ack2": " si mi cliente paga a tiempo, que cada día de atraso tiene un costo adicional, y que si mi cliente no ha pagado al {date}, cubro el saldo con Ábaco.",
    "req.back": "Atrás",
    "req.confirm": "Confirmar y recibir ",
    "inv.newBanner": "Solicitud aprobada. Te enviamos {amount} hoy.",
    "inv.newNote": "Aprobación simulada para el prototipo. Desde aquí puedes seguir esta factura hasta que tu cliente pague.",
    "ag.kicker": "Herramienta interna para el equipo de soporte",
    "ag.title": "Responde con un",
    "ag.accent": "enlace",
    "ag.lead": "En lugar de calcular a mano por WhatsApp, el agente envía un mensaje listo con un enlace que el cliente puede abrir cuando quiera.",
    "ag.question": "¿Qué pregunta el cliente?",
    "ag.modeSim": "¿Cuánto recibo y cuánto cuesta?",
    "ag.modeInvoice": "¿Cómo va mi factura?",
    "ag.modeSimNote": "Una estimación para cualquier monto. No muestra la cuenta del cliente.",
    "ag.modeInvoiceNote": "Muestra el estado actual de esta factura, con fechas y montos.",
    "ag.invoice": "Factura del cliente",
    "ag.custLang": "Idioma del cliente",
    "ag.message": "Mensaje para WhatsApp",
    "ag.copyMsg": "Copiar mensaje",
    "ag.openWa": "Abrir en WhatsApp",
    "ag.link": "Enlace",
    "ag.copyLink": "Copiar enlace",
    "ag.copied": "¡Copiado!",
    "ag.preview": "Ver lo que verá el cliente →",
    "ph.building": "En construcción.",
    "ph.notFound": "Página no encontrada",
  },
  en: {
    "meta.title": "Prototype · Advance calculator",
    "badge": "Prototype",
    "nav.simulator": "Calculator",
    "nav.request": "Request an advance",
    "nav.invoice": "My invoice",
    "nav.agents": "Agents",
    "nav.case": "Assumptions",
    "nav.presentation": "Presentation",
    "footer":
      "Prototype by Ben Sykora for an interview case. Not affiliated with Ábaco and not a financing offer. Fictitious terms from the case.",

    "home.accent": "No surprises",
    "home.title": "at every stage of your advance",
    "home.lead":
      "Support inquiries are a symptom: clients don't know what to expect from their money. This prototype supports the client through the whole journey, with a single pricing engine.",
    "home.s1.title": "Before you sign up",
    "home.s1.body": "See what you receive today, what it costs, and what happens if your client pays late.",
    "home.s2.title": "When you advance an invoice",
    "home.s2.body": "The full breakdown for this invoice before you confirm.",
    "home.s3.title": "While you wait to be paid",
    "home.s3.body": "Status, upcoming dates, and what happens if payment is late, always visible.",
    "home.assumptions": "Assumptions and open questions for the Ábaco team",
    "home.agents": "Tool for support agents",

    "sim.title": "Advance",
    "sim.accent": "calculator",
    "sim.lead": "Everything you'll receive and pay, before you decide.",
    "sim.amount": "Invoice amount (USD)",
    "sim.term": "Invoice term",
    "sim.days": "days",
    "sim.customTerm": "Other term (30 to 120 days)",
    "sim.termHint": "The term must be between 30 and 120 days.",
    "sim.today": "You receive today",
    "sim.todayNote": "85% of your invoice value, on the day of approval.",
    "sim.interest": "Interest",
    "sim.fee": "Fee (1%)",
    "sim.cost": "Total cost",
    "sim.remainder": "Paid to you when your client pays us",
    "sim.total": "Total you receive",
    "sim.lateTitle": "What if your client pays late?",
    "sim.daysLate": "days late",
    "sim.youReceive": "You receive",
    "sim.youOwe": "You must cover",
    "sim.perDayA": "Each day late costs you",
    "sim.perDayB": "(0.1% of the advance per day).",
    "sim.colDays": "Days late",
    "sim.colFee": "Late fee",
    "sim.colCost": "Total cost",
    "sim.colReceive": "You receive",
    "sim.onTime": "0 (on time)",
    "sim.recourseNote": "After 30 days late, you cover the balance with us: the advance plus all costs. Your client still owes you the full invoice.",

    "inv.title": "Invoice",
    "inv.for": "Client",
    "inv.amount": "Amount",
    "inv.term": "Term",
    "inv.onTrack": "On track",
    "inv.dueSoon": "Your client pays soon",
    "inv.dueToday": "Your client pays today",
    "inv.activeBody": "Your client is due to pay us in {days} days, on {due}. When they pay us, we'll send you {remainder}.",
    "inv.dueTodayBody": "The invoice is due today. When your client pays us, we'll send you {remainder}.",
    "inv.lateTitle": "Your client is {days} days late",
    "inv.lateBody": "Each day late costs you {daily}. If your client pays us today, you receive {remainder}. If they haven't paid by {lastDay}, from {recourse} you cover the balance of {owed}.",
    "inv.recourseTitle": "You now cover the balance",
    "inv.recourseBody": "Your client is more than 30 days late. You owe us {owed}: the advance plus all costs. Your client still owes you the full invoice of {amount}.",
    "inv.paidTitle": "Paid. We sent you {remainder}",
    "inv.paidBody": "Your client paid us on {date}. Total cost: {cost}.",
    "inv.paidLateBody": "Your client paid us on {date}, {days} days late. Total cost: {cost}.",
    "inv.timeline": "Timeline",
    "inv.mAdvance": "You received the advance",
    "inv.mDue": "Invoice due",
    "inv.mLastDay": "Last day your client can pay",
    "inv.mRecourse": "You cover the balance",
    "inv.mPaid": "Your client paid",
    "inv.today": "Today",
    "inv.money": "Your money",
    "inv.received": "Received on {date}",
    "inv.costsSoFar": "Costs to date",
    "inv.lateFees": "Late fees",
    "inv.ifPaidToday": "If your client pays us today, you receive",
    "inv.remainderPaid": "We sent you",
    "inv.youOwe": "You owe us",
    "inv.next": "What's next",
    "inv.nothingNext": "Nothing pending. This advance is closed.",
    "inv.inDays": "in {days} days",
    "inv.recourseNext": "Message us to agree how you will cover the balance. If your client pays you, you can use that payment.",
    "inv.settleTitle": "Stop the late fees",
    "inv.settleBody": "You can close this advance today by paying us {balance}. The fees stop, and you collect the full {amount} invoice from your client directly.",
    "inv.settleSaves": "Compared with waiting until day 31, you save up to {saves}.",
    "inv.proposal": "Proposal",
    "inv.demo": "Demo control",
    "inv.simulate": "Simulate today's date",
    "inv.simDay": "Day {day} since approval",
    "inv.reset": "Back to today",
    "inv.dayBack": "One day earlier",
    "inv.dayForward": "One day later",
    "inv.jToday": "Today",
    "inv.jDue": "Due date",
    "inv.jLast": "Last day",
    "inv.jRecourse": "Recourse",
    "inv.others": "Invoices for {sme}",
    "inv.notFound": "We couldn't find that invoice.",
    "inv.st.active": "In term",
    "inv.st.late": "Late",
    "inv.st.recourse": "Balance due",
    "inv.st.paid": "Paid",
    "req.title": "Request an",
    "req.accent": "advance",
    "req.step1": "Your invoice",
    "req.step2": "Review",
    "req.step3": "Get paid",
    "req.client": "Client who pays the invoice",
    "req.clientPh": "e.g. Supermercados El Roble",
    "req.number": "Invoice number (DTE), optional",
    "req.numberPh": "e.g. DTE-01-0001234",
    "req.due": "Invoice due date",
    "req.termIs": "Term: {days} days from today.",
    "req.review": "Review the breakdown",
    "req.errClient": "Enter your client's name.",
    "req.errAmount": "Enter the invoice amount.",
    "req.errDue": "Choose the due date.",
    "req.errTerm": "The due date must be between {min} and {max} (30 to 120 days).",
    "req.previewNote": "Total cost if your client pays on time: ",
    "req.reviewOf": "Advance on your invoice to",
    "req.edit": "Edit",
    "req.whenToday": "Today",
    "req.rtAdvance": "We send you the advance (85%)",
    "req.rtRemainder": "Your client pays us and we send you the rest",
    "req.rtRecourse": "If your client still hasn't paid, you cover the balance",
    "req.ack": "I understand this advance costs ",
    "req.ack2": " if my client pays on time, that each day late adds a cost, and that if my client hasn't paid by {date}, I cover the balance with Ábaco.",
    "req.back": "Back",
    "req.confirm": "Confirm and receive ",
    "inv.newBanner": "Request approved. We sent you {amount} today.",
    "inv.newNote": "Simulated approval for the prototype. From here you can follow this invoice until your client pays.",
    "ag.kicker": "Internal tool for the support team",
    "ag.title": "Answer with a",
    "ag.accent": "link",
    "ag.lead": "Instead of working out numbers by hand on WhatsApp, the agent sends a ready-made message with a link the client can open whenever they want.",
    "ag.question": "What is the client asking?",
    "ag.modeSim": "How much do I get, what does it cost?",
    "ag.modeInvoice": "How is my invoice doing?",
    "ag.modeSimNote": "An estimate for any amount. It doesn't show the client's account.",
    "ag.modeInvoiceNote": "Shows this client's live status, dates and amounts.",
    "ag.invoice": "Client's invoice",
    "ag.custLang": "Client's language",
    "ag.message": "WhatsApp message",
    "ag.copyMsg": "Copy message",
    "ag.openWa": "Open in WhatsApp",
    "ag.link": "Link",
    "ag.copyLink": "Copy link",
    "ag.copied": "Copied!",
    "ag.preview": "See what the client will see →",
    "ph.building": "Under construction.",
    "ph.notFound": "Page not found",
  },
} as const;

export type Key = keyof (typeof dict)["es"];

type Vars = Record<string, string | number>;
interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
  /** Template with {placeholders}. */
  tf: (k: Key, vars: Vars) => string;
  date: (iso: string) => string;
}

const fill = (tpl: string, vars: Vars) =>
  tpl
    .replace(/\{(\w+)\}/g, (_, v) => String(vars[v] ?? ""))
    // Singular for one day: "1 days" -> "1 day", "1 días" -> "1 día"
    .replace(/(^|[^\d.,])1 days\b/g, "$11 day")
    .replace(/(^|[^\d.,])1 días\b/g, "$11 día");
const usdFmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const usd = (cents: number) => usdFmt.format(cents / 100);

const LangContext = createContext<Ctx>({
  lang: "es",
  setLang: () => {},
  t: (k) => dict.es[k],
  tf: (k, v) => fill(dict.es[k], v),
  date: (iso) => iso,
});

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "es") return fromUrl;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* storage unavailable */
  }
  return "es";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [, setParams] = useSearchParams();

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* storage unavailable */
    }
    setParams(
      (prev) => {
        prev.set("lang", l);
        return prev;
      },
      { replace: true },
    );
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict[lang]["meta.title"];
  }, [lang]);

  const t = (k: Key) => dict[lang][k];
  const tf = (k: Key, vars: Vars) => fill(dict[lang][k], vars);
  const date = (iso: string) =>
    new Intl.DateTimeFormat(lang === "es" ? "es-SV" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(iso + "T00:00:00Z"));
  return (
    <LangContext.Provider value={{ lang, setLang, t, tf, date }}>{children}</LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
