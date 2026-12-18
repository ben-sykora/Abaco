/**
 * Assumptions and open questions for the Ábaco team, shown at /supuestos.
 * Every "impact" figure is for a $10,000 invoice at 60 days and was checked
 * against the pricing engine. No em dashes (author preference).
 */
import type { Lang } from "../i18n.tsx";

export interface Assumption {
  id: string;
  title: string; // what the prototype assumes
  question: string;
  impact: string; // what changes if the answer differs
  to: string;
  toLabel: string;
}

export interface AssumptionsContent {
  kicker: string;
  title: string;
  accent: string;
  intro: string;
  moments: { label: string; to: string }[];
  tip: string;
  assumptionsTitle: string;
  assumptionsNote: string;
  questionLabel: string;
  impactLabel: string;
  items: Assumption[];
  businessTitle: string;
  business: { q: string; why: string }[];
}

const en: AssumptionsContent = {
  kicker: "For the Ábaco team",
  title: "Assumptions and",
  accent: "open questions",
  intro:
    "This prototype follows an SME through three moments: before signing up, when requesting an advance, and while waiting for its client to pay. Every screen uses the same pricing engine, built on the case's terms. Where the case leaves a gap, I made an assumption and marked it with ⓘ next to the number it affects.",
  moments: [
    { label: "Calculator", to: "/simulador" },
    { label: "Request an advance", to: "/solicitud" },
    { label: "My invoice", to: "/factura/INV-1044" },
    { label: "Agent links", to: "/agente" },
  ],
  tip: "Tip: on an invoice page, drag 'Simulate today's date' to see how the status, costs and next steps change over time.",
  assumptionsTitle: "The 7 assumptions",
  assumptionsNote: "Impact figures are for a $10,000 invoice at 60 days.",
  questionLabel: "Question",
  impactLabel: "If the answer is different",
  items: [
    {
      id: "A1",
      title: "A month is 30 days",
      question: "Is the 2.5% monthly rate prorated on 30-day months or on 365/12 days?",
      impact: "Interest is $419.18 instead of $425.00.",
      to: "/simulador?monto=10000&plazo=60",
      toLabel: "See it in the calculator",
    },
    {
      id: "A2",
      title: "The 1% fee comes out of the remainder",
      question: "Is the fee deducted from the advance on approval day, or from the remainder when the client pays?",
      impact: "The client receives $8,400 today instead of $8,500.",
      to: "/simulador?monto=10000&plazo=60",
      toLabel: "See it in the calculator",
    },
    {
      id: "A3",
      title: "Interest runs to the due date, even if the client pays early",
      question: "If the client pays before the due date, is interest recalculated to the actual payment date?",
      impact: "Paying 20 days early would save $141.67, and early payment becomes worth promoting.",
      to: "/factura/INV-1042",
      toLabel: "See it on an invoice",
    },
    {
      id: "A4",
      title: "After the due date, the 0.1% daily late fee replaces the 2.5% monthly interest",
      question: "Does the 2.5% monthly interest keep running in addition to the late fee?",
      impact: "At 10 days late, the client receives $819.17 instead of $890.00.",
      to: "/simulador?monto=10000&plazo=60",
      toLabel: "See the late-payment table",
    },
    {
      id: "A5",
      title: "Recourse starts on day 31 late, and late fees stop at 30 days",
      question: "What exactly does 'the SME covers the balance' include, and do late fees continue after day 30?",
      impact: "The SME owes $9,280.00. If fees continue, it grows by $8.50 a day ($9,407.50 at 45 days late).",
      to: "/factura/INV-1045",
      toLabel: "See an invoice close to recourse",
    },
    {
      id: "A6",
      title: "Each cost is rounded to the cent, late fees are the daily fee times the days, and the remainder is calculated from the rounded amounts",
      question: "Which rounding rule do your statements use?",
      impact: "A difference of a cent or two, but the calculator and the statement must match exactly.",
      to: "/simulador?monto=12346&plazo=37",
      toLabel: "See an amount that needs rounding",
    },
    {
      id: "A7",
      title: "The client pays the invoice to Ábaco, not to the SME",
      question: "Who does the client pay? Your live simulator has the SME repaying principal plus interest. Do you offer, or would you offer, both models?",
      impact: "If the client pays the SME, there is no remainder to release: the SME repays Ábaco by a date, and the invoice page has to be about the SME's own deadline.",
      to: "/factura/INV-1042",
      toLabel: "See it on an invoice",
    },
  ],
  businessTitle: "Other questions that would change the product",
  business: [
    {
      q: "Which pricing should the calculator show?",
      why: "The case's terms are about 10 to 15% cheaper than your live simulator (90% advance, 1.5% fee upfront).",
    },
    {
      q: "Can the SME pay us back early, before its client pays?",
      why: "If interest stops when it does, early repayment saves money and belongs on the invoice page. Today the prototype only offers it to stop late fees.",
    },
    {
      q: "Can the SME cover the balance in instalments instead of all at once?",
      why: "After day 30, a payment plan is the difference between keeping a client and opening a collections case. The invoice page would show the plan and the next payment.",
    },
    {
      q: "What happens if the client pays only part of the invoice, or disputes it?",
      why: "Both the remainder and the balance change, and nothing in the product would explain it today.",
    },
    {
      q: "When a client is late, who chases them: Ábaco or the SME?",
      why: "It decides what the invoice page asks the SME to do during the 30 days, and what our reminders say.",
    },
    {
      q: "Which channel do the 1,000 inquiries come through, and are they tagged by question?",
      why: "Without tagging, we can't tell which screen reduced which question.",
    },
    {
      q: "How many requests, approvals and active clients do you have per month?",
      why: "It decides whether A/B tests can reach a clear answer, or whether we rely on holdouts, cohorts and interviews.",
    },
    {
      q: "Is the chatbot live, and how many questions does it resolve on its own?",
      why: "If it is, it should call this pricing engine instead of doing the math itself.",
    },
    {
      q: "From day 31 late, when the SME covers the balance, what does the contract allow?",
      why: "Offsetting against other invoices, guarantees, a pagaré, credit bureau reporting. If offsetting is allowed, the invoice page has to say so before it happens.",
    },
    {
      q: "Does El Salvador's usury law apply to factoring, and how do fees count?",
      why: "It decides whether we can ever show an annualized rate.",
    },
  ],
};

const es: AssumptionsContent = {
  kicker: "Para el equipo de Ábaco",
  title: "Supuestos y",
  accent: "preguntas abiertas",
  intro:
    "Este prototipo acompaña a una pyme en tres momentos: antes de registrarse, al solicitar un adelanto y mientras espera que su cliente pague. Todas las pantallas usan el mismo motor de precios, con los términos del caso. Donde el caso deja un hueco, hice un supuesto y lo marqué con ⓘ junto al número que afecta.",
  moments: [
    { label: "Simulador", to: "/simulador" },
    { label: "Solicitar adelanto", to: "/solicitud" },
    { label: "Mi factura", to: "/factura/INV-1044" },
    { label: "Enlaces para agentes", to: "/agente" },
  ],
  tip: "Tip: en una factura, mueve 'Simula la fecha de hoy' para ver cómo cambian el estado, los costos y los próximos pasos.",
  assumptionsTitle: "Los 7 supuestos",
  assumptionsNote: "El impacto está calculado para una factura de $10,000 a 60 días.",
  questionLabel: "Pregunta",
  impactLabel: "Si la respuesta es otra",
  items: [
    {
      id: "A1",
      title: "Un mes son 30 días",
      question: "¿La tasa de 2.5% mensual se prorratea con meses de 30 días o con 365/12 días?",
      impact: "El interés es $419.18 en lugar de $425.00.",
      to: "/simulador?monto=10000&plazo=60",
      toLabel: "Verlo en el simulador",
    },
    {
      id: "A2",
      title: "La comisión de 1% sale del remanente",
      question: "¿La comisión se descuenta del adelanto el día de la aprobación, o del remanente cuando el cliente paga?",
      impact: "El cliente recibe $8,400 hoy en lugar de $8,500.",
      to: "/simulador?monto=10000&plazo=60",
      toLabel: "Verlo en el simulador",
    },
    {
      id: "A3",
      title: "El interés corre hasta el vencimiento, aunque el cliente pague antes",
      question: "Si el cliente paga antes del vencimiento, ¿se recalcula el interés a la fecha real de pago?",
      impact: "Pagar 20 días antes ahorraría $141.67, y valdría la pena promover el pago anticipado.",
      to: "/factura/INV-1042",
      toLabel: "Verlo en una factura",
    },
    {
      id: "A4",
      title: "Después del vencimiento, el cargo diario de 0.1% reemplaza el interés de 2.5% mensual",
      question: "¿El interés de 2.5% mensual sigue corriendo además del cargo por atraso?",
      impact: "Con 10 días de atraso, el cliente recibe $819.17 en lugar de $890.00.",
      to: "/simulador?monto=10000&plazo=60",
      toLabel: "Ver la tabla de atraso",
    },
    {
      id: "A5",
      title: "El corte empieza el día 31 de atraso, y los cargos se detienen a los 30 días",
      question: "¿Qué incluye exactamente 'la pyme cubre el saldo', y siguen los cargos después del día 30?",
      impact: "La pyme debe $9,280.00. Si los cargos siguen, sube $8.50 por día ($9,407.50 a los 45 días de atraso).",
      to: "/factura/INV-1045",
      toLabel: "Ver una factura cerca del corte",
    },
    {
      id: "A6",
      title: "Cada costo se redondea al centavo, el cargo por atraso es el cargo diario por los días, y el remanente se calcula con los montos redondeados",
      question: "¿Qué regla de redondeo usan sus estados de cuenta?",
      impact: "Una diferencia de uno o dos centavos, pero el simulador y el estado de cuenta deben coincidir exactamente.",
      to: "/simulador?monto=12346&plazo=37",
      toLabel: "Ver un monto que requiere redondeo",
    },
    {
      id: "A7",
      title: "El cliente le paga la factura a Ábaco, no a la pyme",
      question: "¿A quién le paga el cliente? Su simulador actual dice que la pyme paga capital más interés. ¿Ofrecen, u ofrecerían, ambos modelos?",
      impact: "Si el cliente le paga a la pyme, no hay remanente que liberar: la pyme le paga a Ábaco en una fecha, y la página de factura tiene que hablar de ese vencimiento.",
      to: "/factura/INV-1042",
      toLabel: "Verlo en una factura",
    },
  ],
  businessTitle: "Otras preguntas que cambiarían el producto",
  business: [
    {
      q: "¿Qué precios debe mostrar el simulador?",
      why: "Los términos del caso son entre 10 y 15% más baratos que su simulador actual (90% de adelanto, 1.5% de comisión al inicio).",
    },
    {
      q: "¿La pyme puede pagarnos antes, sin esperar a que pague su cliente?",
      why: "Si el interés se detiene al hacerlo, pagar antes ahorra dinero y debería aparecer en la página de factura. Hoy el prototipo solo lo ofrece para detener los cargos por atraso.",
    },
    {
      q: "¿La pyme puede cubrir el saldo en cuotas en lugar de todo de una vez?",
      why: "Después del día 30, un plan de pagos es la diferencia entre conservar un cliente y abrir un caso de cobranza. La página de factura mostraría el plan y el próximo pago.",
    },
    {
      q: "¿Qué pasa si el cliente paga solo una parte de la factura, o la disputa?",
      why: "Cambian tanto el remanente como el saldo, y hoy nada en el producto lo explicaría.",
    },
    {
      q: "Cuando un cliente se atrasa, ¿quién le cobra: Ábaco o la pyme?",
      why: "Define qué le pide la página de factura a la pyme durante los 30 días, y qué dicen nuestros recordatorios.",
    },
    {
      q: "¿Por qué canal llegan las mil consultas, y están etiquetadas por pregunta?",
      why: "Sin etiquetas, no podemos saber qué pantalla redujo qué pregunta.",
    },
    {
      q: "¿Cuántas solicitudes, aprobaciones y clientes activos tienen al mes?",
      why: "Define si las pruebas A/B pueden llegar a una respuesta clara, o si dependemos de grupos de control, cohortes y entrevistas.",
    },
    {
      q: "¿El chatbot está activo, y cuántas preguntas resuelve solo?",
      why: "Si lo está, debería usar este motor de precios en lugar de hacer las cuentas por su cuenta.",
    },
    {
      q: "Desde el día 31 de atraso, cuando la pyme cubre el saldo, ¿qué permite el contrato?",
      why: "Compensar con otras facturas, garantías, pagaré, reporte a burós de crédito. Si se puede compensar, la página de factura tiene que avisarlo antes de que pase.",
    },
    {
      q: "¿La Ley contra la Usura aplica al factoraje, y cómo cuentan las comisiones?",
      why: "Define si alguna vez podemos mostrar una tasa anualizada.",
    },
  ],
};

export const ASSUMPTIONS_CONTENT: Record<Lang, AssumptionsContent> = { es, en };
