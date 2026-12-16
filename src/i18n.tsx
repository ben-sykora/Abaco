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
    "nav.case": "El caso",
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
    "nav.case": "The case",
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

    "ph.building": "Under construction.",
    "ph.notFound": "Page not found",
  },
} as const;

export type Key = keyof (typeof dict)["es"];

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({
  lang: "es",
  setLang: () => {},
  t: (k) => dict.es[k],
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
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
