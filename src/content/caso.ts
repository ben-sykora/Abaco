/**
 * Content for /caso: the four answers for the interview session.
 * Written in both languages; no em dashes (author preference).
 */
import type { Lang } from "../i18n.tsx";

export interface Item {
  t: string; // headline
  d?: string; // detail
  to?: string; // link into the live prototype
}
export interface Group {
  title: string;
  items: Item[];
  tone?: "default" | "muted" | "accent";
}
export interface Section {
  id: string;
  num: string;
  title: string;
  intro: string;
  groups: Group[];
}
export interface CaseContent {
  kicker: string;
  title: string;
  accent: string;
  thesis: string;
  journey: { stage: string; share: string; q: string; to: string }[];
  journeyTitle: string;
  open: string;
  sections: Section[];
}

const en: CaseContent = {
  kicker: "Head of Product case · Ben Sykora",
  title: "Support tickets are a",
  accent: "symptom",
  thesis:
    "1,000 inquiries a month are the visible part of a bigger problem: clients don't know what to expect from their money. Stress pushes them to write to support, and stressed clients don't come back. The goal is not fewer tickets. It is clients who understand the deal at every stage and factor their next invoice. Tickets are how we measure the stress.",
  journeyTitle: "The five questions, by moment",
  journey: [
    { stage: "Before advancing", share: "56%", q: "How much do I receive today? What does it cost in total?", to: "/simulador" },
    { stage: "While waiting", share: "44%", q: "When do I receive the rest? What if my client pays late? When is my payment due?", to: "/factura/INV-1044" },
  ],
  open: "Open",
  sections: [
    {
      id: "decisions",
      num: "1",
      title: "Decisions: what I built, what I left out, and why",
      intro:
        "Ábaco already has a public simulator and a chatbot, and the inquiries still arrive. So I didn't build another calculator. I built the layer that is missing: one transparent pricing engine, used at every moment of the journey.",
      groups: [
        {
          title: "Who it's for",
          items: [
            {
              t: "Existing SMEs, at three moments",
              d: "Before signing up (education), when advancing a specific invoice (decision), and while waiting for their client to pay (reassurance). Plus the support agent who answers them.",
            },
          ],
        },
        {
          title: "What I built",
          items: [
            {
              t: "One pricing engine for everything",
              d: "Integer cents, every assumption written down, 21 tests checked against hand calculations, and an invariant run on 20,000 random invoices: advance + remainder + costs always equals the invoice. The calculator, request flow, invoice page and agent links all call it, so they can never disagree.",
            },
            {
              t: "Calculator with the full deal",
              d: "Today, total cost, the remainder, and a late-payment table that shows the daily cost and the day-31 cliff. Shareable links. Ábaco's live simulator shows only the headline.",
              to: "/simulador",
            },
            {
              t: "Request flow with one acknowledgment",
              d: "A dated plan in plain language and a single checkbox with the real dollars and dates. Sets expectations without adding steps.",
              to: "/solicitud",
            },
            {
              t: "Always-on invoice page",
              d: "Status in plain language, timeline, countdown to recourse, and a proposal to stop late fees early. A 'simulate today' control for the demo.",
              to: "/factura/INV-1045",
            },
            {
              t: "Agent link builder",
              d: "A ready-made WhatsApp reply with a link, in the client's language. Simulations travel in the URL; statements never do.",
              to: "/agente",
            },
            {
              t: "Reviewed copy in Spanish and English",
              d: "Ábaco's simulator relies on Google Translate, and the term buttons show NaN when translated. Here financial terms are written, not machine-translated.",
            },
          ],
        },
        {
          title: "What I left out, and why",
          tone: "muted",
          items: [
            { t: "Login, real data, backend", d: "A prototype. In production, invoice links need authentication." },
            { t: "WhatsApp reminders and notifications", d: "The highest-value next step, but it needs real data. It is in the roadmap." },
            { t: "Analytics instrumentation", d: "Deliberately. The measurement plan matters more than live charts in a prototype." },
            { t: "Savings from paying early", d: "Under the case's terms interest runs to the due date, so paying early saves nothing. I only show early settlement where it does save: late fees." },
            { t: "Approval checks and KYC", d: "Approval is instant and simulated." },
          ],
        },
        {
          title: "Pricing benchmark (my research, Dec 2026)",
          items: [
            {
              t: "The case is about 10 to 15% cheaper than Ábaco's live simulator",
              d: "I worked out the live formula: 90% advance, 1.5% fee upfront, 2.5% a month. At 30 days the case costs 3.13% of the invoice; the live site 3.75%.",
            },
            {
              t: "Annualized, the case runs from about 34% (120 days) to 45% (30 days)",
              d: "Between a bank (BAC factoring, 26.41% effective, SSF May 2026) and a savings-and-credit company (90.55%). US factoring typically costs 1 to 5% of the invoice per month; the case is about 2.1% plus the 1% fee.",
            },
            {
              t: "Show dollars and % of invoice, not an annual rate",
              d: "El Salvador's usury law caps rates at 1.6 times the BCR average. Whether it applies to factoring, and how fees count, is a question for legal.",
            },
          ],
        },
      ],
    },
    {
      id: "questions",
      num: "2",
      title: "Questions: for the Ábaco team and for clients",
      intro:
        "The case leaves gaps. Rather than hide them, I wrote each one down as an assumption in the engine. Every assumption is a question.",
      groups: [
        {
          title: "For the Ábaco team: the math",
          items: [
            { t: "A1. Is a month 30 days or 365/12?", d: "At 60 days, interest is $425 versus $419.18." },
            { t: "A2. Is the 1% fee taken from the advance or from the remainder?", d: "Changes what the client receives today: $8,500 versus $8,400." },
            { t: "A3. If the client pays early, is interest recalculated?", d: "Decides whether paying early can ever save money." },
            { t: "A4. After the due date, does the 2.5% keep accruing on top of the 0.1% daily?" },
            { t: "A5. What does 'the SME covers the balance' include, and do late fees continue after day 30?" },
            { t: "A6. What rounding rule do your statements use?" },
            { t: "A7. Does the client pay Ábaco, or the SME?", d: "The case implies Ábaco; your live simulator has the SME repaying. This decides who the invoice page speaks to." },
          ],
        },
        {
          title: "For the Ábaco team: the business",
          items: [
            { t: "Which channel do the 1,000 inquiries come through, and are they tagged by stage and type?" },
            { t: "Is the chatbot live? How many questions does it resolve without a human?" },
            { t: "How many requests, approvals and active clients per month?", d: "Decides whether A/B testing is realistic." },
            { t: "What share of advances reach recourse, and how many are recovered?" },
            { t: "After day 31, what does the contract allow?", d: "Offsetting against other invoices, guarantees, a pagaré, credit bureau reporting." },
            { t: "Your simulator shows NaN in Google Translate. Is English a priority market?" },
          ],
        },
        {
          title: "For clients",
          tone: "accent",
          items: [
            { t: "When do you ask: before deciding, or while waiting?" },
            { t: "Who asks: the owner or the accountant?" },
            { t: "What surprised you about your first advance?" },
            { t: "What do you do when your client is late?" },
            { t: "What would make you advance your next invoice with us?" },
          ],
        },
      ],
    },
    {
      id: "launch",
      num: "3",
      title: "Launch: how I would roll it out and what I would measure",
      intro:
        "Tickets are a symptom, so they are not the north star. The north star is clients who come back. And less business is the one outcome we can't fix by hiring.",
      groups: [
        {
          title: "Metric tree",
          items: [
            { t: "North star: repeat factoring", d: "Share of clients who advance a second invoice within 60 to 90 days of the first." },
            { t: "Guardrails (must not drop)", d: "Simulator to sign-up conversion, request completion, dollars advanced." },
            { t: "Experience", d: "Surprise rate (did the remainder match what they expected?), CSAT when the first advance closes, inquiries per active invoice by stage and type." },
            { t: "Efficiency", d: "Agent handle time, chatbot resolution rate. Real, but last." },
          ],
        },
        {
          title: "Rollout",
          items: [
            { t: "0. Baseline (2 to 4 weeks)", d: "Tag inquiries by stage and question; join events by client and invoice; feature flags." },
            { t: "1. Public calculator: A/B test", d: "Headline first versus breakdown first. It has the traffic for a real test." },
            { t: "2. Request flow: holdout", d: "A share of new requests keep the current flow. Watch completion above all." },
            { t: "3. Invoice page: staged rollout", d: "Measure inquiries per active invoice and the surprise rate." },
            { t: "4. Agent links", d: "Time to reply, and whether the client writes again within 48 hours." },
          ],
        },
        {
          title: "Three positions I would defend",
          tone: "accent",
          items: [
            { t: "Transparency is a hypothesis, not a cost", d: "In a market that distrusts lenders, hidden costs are a reason to hesitate. Showing everything may increase conversion. We test it." },
            { t: "Classic A/B testing has limits at Ábaco's volume", d: "Test where there is traffic. Elsewhere use holdouts, cohort comparisons and interviews." },
            { t: "Test how to show the cost, never whether", d: "In fintech, a variant that hides costs to lift conversion is off the table." },
          ],
        },
      ],
    },
    {
      id: "roadmap",
      num: "4",
      title: "Roadmap: if the calculator is a huge success",
      intro:
        "Success means the engine is trusted. Then it becomes infrastructure: every channel uses it, and it starts acting before the client has to ask.",
      groups: [
        {
          title: "Now",
          items: [
            { t: "The chatbot calls the engine as a tool", d: "The LLM explains; it never does the math." },
            { t: "Agent links inside the support tool" },
            { t: "Upgrade the public simulator and fix the NaN bug" },
          ],
        },
        {
          title: "Next",
          items: [
            { t: "Proactive WhatsApp reminders", d: "Due soon, late, and five days before recourse. Each one links to the invoice page." },
            { t: "Authenticated statement links", d: "Short-lived, tied to the client's phone." },
            { t: "A way out instead of a cliff", d: "Payment plans at recourse; clear notice before offsetting other remainders." },
            { t: "Cash-flow view across all invoices" },
          ],
        },
        {
          title: "Later",
          tone: "accent",
          items: [
            { t: "No typing at all", d: "Invoices come from electronic invoicing (DTE), already in Ábaco's systems." },
            { t: "When will my client really pay?", d: "Predicted from each debtor's payment history." },
            { t: "Pricing by debtor risk, and an early settlement policy" },
            { t: "The same engine for Ábaco's other products, and an API for accounting software" },
          ],
        },
      ],
    },
  ],
};

const es: CaseContent = {
  kicker: "Caso Head of Product · Ben Sykora",
  title: "Las consultas a soporte son un",
  accent: "síntoma",
  thesis:
    "Mil consultas al mes son la parte visible de un problema mayor: el cliente no sabe qué esperar de su dinero. El estrés lo lleva a escribir a soporte, y un cliente estresado no vuelve. La meta no es menos consultas. Es clientes que entienden el trato en cada etapa y adelantan su siguiente factura. Las consultas son cómo medimos el estrés.",
  journeyTitle: "Las cinco preguntas, por momento",
  journey: [
    { stage: "Antes de adelantar", share: "56%", q: "¿Cuánto recibo hoy? ¿Cuánto me cuesta en total?", to: "/simulador" },
    { stage: "Mientras espera", share: "44%", q: "¿Cuándo recibo el resto? ¿Qué pasa si mi cliente paga tarde? ¿Cuándo vence mi pago?", to: "/factura/INV-1044" },
  ],
  open: "Abrir",
  sections: [
    {
      id: "decisions",
      num: "1",
      title: "Decisiones: qué construí, qué dejé fuera y por qué",
      intro:
        "Ábaco ya tiene un simulador público y un chatbot, y las consultas siguen llegando. Por eso no construí otra calculadora. Construí la capa que falta: un solo motor de precios transparente, usado en cada momento del recorrido.",
      groups: [
        {
          title: "Para quién",
          items: [
            {
              t: "Pymes clientes, en tres momentos",
              d: "Antes de registrarse (educación), al adelantar una factura específica (decisión) y mientras esperan que su cliente pague (tranquilidad). Y el agente de soporte que les responde.",
            },
          ],
        },
        {
          title: "Qué construí",
          items: [
            {
              t: "Un solo motor de precios para todo",
              d: "Centavos enteros, cada supuesto por escrito, 21 pruebas verificadas contra cálculos a mano, y una prueba con 20,000 facturas al azar: adelanto + remanente + costos siempre suman la factura. La calculadora, la solicitud, la página de factura y los enlaces de agentes lo usan, así que nunca se contradicen.",
            },
            {
              t: "Calculadora con el trato completo",
              d: "Lo de hoy, el costo total, el remanente y una tabla de atraso con el costo diario y el corte del día 31. Enlaces para compartir. El simulador actual de Ábaco muestra solo el titular.",
              to: "/simulador",
            },
            {
              t: "Solicitud con una sola confirmación",
              d: "Un plan con fechas en lenguaje simple y una casilla con los dólares y fechas reales. Fija expectativas sin agregar pasos.",
              to: "/solicitud",
            },
            {
              t: "Página de factura siempre visible",
              d: "Estado en lenguaje simple, línea de tiempo, cuenta regresiva al corte y una propuesta para detener los cargos por atraso. Un control para simular la fecha en la demo.",
              to: "/factura/INV-1045",
            },
            {
              t: "Generador de enlaces para agentes",
              d: "Una respuesta lista para WhatsApp con enlace, en el idioma del cliente. Las simulaciones viajan en la URL; los estados de cuenta nunca.",
              to: "/agente",
            },
            {
              t: "Textos revisados en español e inglés",
              d: "El simulador de Ábaco depende de Google Translate, y los botones de plazo muestran NaN al traducirse. Aquí los términos financieros están escritos, no traducidos por máquina.",
            },
          ],
        },
        {
          title: "Qué dejé fuera y por qué",
          tone: "muted",
          items: [
            { t: "Inicio de sesión, datos reales, backend", d: "Es un prototipo. En producción, los enlaces de factura requieren autenticación." },
            { t: "Recordatorios y notificaciones por WhatsApp", d: "El siguiente paso de más valor, pero necesita datos reales. Está en el roadmap." },
            { t: "Instrumentación de analítica", d: "A propósito. El plan de medición importa más que gráficos en vivo en un prototipo." },
            { t: "Ahorro por pagar antes", d: "Con los términos del caso el interés corre hasta el vencimiento, así que pagar antes no ahorra nada. Solo muestro el cierre anticipado donde sí ahorra: los cargos por atraso." },
            { t: "Validaciones de aprobación y KYC", d: "La aprobación es instantánea y simulada." },
          ],
        },
        {
          title: "Comparación de precios (mi investigación, dic. 2026)",
          items: [
            {
              t: "El caso es entre 10 y 15% más barato que el simulador actual de Ábaco",
              d: "Deduje la fórmula del sitio: 90% de adelanto, 1.5% de comisión al inicio, 2.5% mensual. A 30 días el caso cuesta 3.13% de la factura; el sitio, 3.75%.",
            },
            {
              t: "Anualizado, el caso va de cerca de 34% (120 días) a 45% (30 días)",
              d: "Entre un banco (factoraje de BAC, 26.41% efectiva, SSF mayo 2026) y una sociedad de ahorro y crédito (90.55%). En EE. UU. el factoraje cuesta de 1 a 5% de la factura por mes; el caso, cerca de 2.1% más la comisión de 1%.",
            },
            {
              t: "Mostrar dólares y % de la factura, no una tasa anual",
              d: "La Ley contra la Usura limita las tasas a 1.6 veces el promedio del BCR. Si aplica al factoraje, y cómo cuentan las comisiones, es una pregunta para el equipo legal.",
            },
          ],
        },
      ],
    },
    {
      id: "questions",
      num: "2",
      title: "Preguntas: para el equipo de Ábaco y para los clientes",
      intro:
        "El caso deja huecos. En lugar de esconderlos, escribí cada uno como un supuesto en el motor. Cada supuesto es una pregunta.",
      groups: [
        {
          title: "Para el equipo de Ábaco: los números",
          items: [
            { t: "A1. ¿Un mes son 30 días o 365/12?", d: "A 60 días, el interés es $425 frente a $419.18." },
            { t: "A2. ¿La comisión de 1% sale del adelanto o del remanente?", d: "Cambia lo que el cliente recibe hoy: $8,500 frente a $8,400." },
            { t: "A3. Si el cliente paga antes, ¿se recalcula el interés?", d: "Decide si pagar antes puede ahorrar algo." },
            { t: "A4. Después del vencimiento, ¿el 2.5% sigue corriendo además del 0.1% diario?" },
            { t: "A5. ¿Qué incluye 'la pyme cubre el saldo', y siguen los cargos después del día 30?" },
            { t: "A6. ¿Qué regla de redondeo usan sus estados de cuenta?" },
            { t: "A7. ¿El cliente le paga a Ábaco o a la pyme?", d: "El caso sugiere Ábaco; su simulador actual dice que la pyme paga. Esto define a quién le habla la página de factura." },
          ],
        },
        {
          title: "Para el equipo de Ábaco: el negocio",
          items: [
            { t: "¿Por qué canal llegan las mil consultas, y están etiquetadas por etapa y tipo?" },
            { t: "¿El chatbot está activo? ¿Cuántas preguntas resuelve sin una persona?" },
            { t: "¿Cuántas solicitudes, aprobaciones y clientes activos hay al mes?", d: "Define si una prueba A/B es realista." },
            { t: "¿Qué porcentaje de adelantos llega al corte, y cuántos se recuperan?" },
            { t: "Después del día 31, ¿qué permite el contrato?", d: "Compensar con otras facturas, garantías, pagaré, reporte a burós de crédito." },
            { t: "Su simulador muestra NaN con Google Translate. ¿El inglés es un mercado prioritario?" },
          ],
        },
        {
          title: "Para los clientes",
          tone: "accent",
          items: [
            { t: "¿Cuándo preguntas: antes de decidir o mientras esperas?" },
            { t: "¿Quién pregunta: el dueño o el contador?" },
            { t: "¿Qué te sorprendió de tu primer adelanto?" },
            { t: "¿Qué haces cuando tu cliente se atrasa?" },
            { t: "¿Qué te haría adelantar tu siguiente factura con nosotros?" },
          ],
        },
      ],
    },
    {
      id: "launch",
      num: "3",
      title: "Lanzamiento: cómo lo lanzaría y qué mediría",
      intro:
        "Las consultas son un síntoma, así que no son la estrella del norte. La estrella del norte es que los clientes vuelvan. Y menos negocio es lo único que no se arregla contratando más gente.",
      groups: [
        {
          title: "Árbol de métricas",
          items: [
            { t: "Estrella del norte: factoraje recurrente", d: "Porcentaje de clientes que adelantan una segunda factura dentro de 60 a 90 días de la primera." },
            { t: "Límites (no deben bajar)", d: "Conversión del simulador al registro, solicitudes completadas, dólares adelantados." },
            { t: "Experiencia", d: "Tasa de sorpresa (¿el remanente fue el esperado?), CSAT al cerrar el primer adelanto, consultas por factura activa según etapa y tipo." },
            { t: "Eficiencia", d: "Tiempo de atención del agente, resolución del chatbot. Importa, pero va al final." },
          ],
        },
        {
          title: "Despliegue",
          items: [
            { t: "0. Línea base (2 a 4 semanas)", d: "Etiquetar consultas por etapa y pregunta; unir eventos por cliente y factura; feature flags." },
            { t: "1. Calculadora pública: prueba A/B", d: "Titular primero frente a desglose primero. Tiene el tráfico para una prueba real." },
            { t: "2. Solicitud: grupo de control", d: "Una parte de las solicitudes nuevas mantiene el flujo actual. Vigilar sobre todo que se completen." },
            { t: "3. Página de factura: despliegue por etapas", d: "Medir consultas por factura activa y la tasa de sorpresa." },
            { t: "4. Enlaces de agentes", d: "Tiempo de respuesta y si el cliente vuelve a escribir en 48 horas." },
          ],
        },
        {
          title: "Tres posturas que defendería",
          tone: "accent",
          items: [
            { t: "La transparencia es una hipótesis, no un costo", d: "En un mercado que desconfía de los prestamistas, los costos ocultos son motivo para dudar. Mostrar todo puede aumentar la conversión. Lo probamos." },
            { t: "Las pruebas A/B clásicas tienen límites con el volumen de Ábaco", d: "Probar donde hay tráfico. En lo demás, grupos de control, comparación de cohortes y entrevistas." },
            { t: "Probar cómo mostrar el costo, nunca si mostrarlo", d: "En fintech, una variante que esconde costos para subir la conversión no es una opción." },
          ],
        },
      ],
    },
    {
      id: "roadmap",
      num: "4",
      title: "Roadmap: si la calculadora es un gran éxito",
      intro:
        "Éxito significa que el motor es confiable. Entonces se vuelve infraestructura: todos los canales lo usan, y empieza a actuar antes de que el cliente tenga que preguntar.",
      groups: [
        {
          title: "Ahora",
          items: [
            { t: "El chatbot usa el motor como herramienta", d: "El modelo explica; nunca hace las cuentas." },
            { t: "Enlaces de agentes dentro de la herramienta de soporte" },
            { t: "Mejorar el simulador público y corregir el error NaN" },
          ],
        },
        {
          title: "Siguiente",
          items: [
            { t: "Recordatorios proactivos por WhatsApp", d: "Vence pronto, atraso y cinco días antes del corte. Cada uno lleva a la página de factura." },
            { t: "Enlaces de estado de cuenta autenticados", d: "Temporales, ligados al teléfono del cliente." },
            { t: "Una salida en lugar de un precipicio", d: "Planes de pago en el corte; aviso claro antes de compensar con otros remanentes." },
            { t: "Vista de flujo de caja con todas las facturas" },
          ],
        },
        {
          title: "Después",
          tone: "accent",
          items: [
            { t: "Sin escribir nada", d: "Las facturas llegan de la facturación electrónica (DTE), que Ábaco ya tiene." },
            { t: "¿Cuándo me pagará de verdad mi cliente?", d: "Predicción según el historial de pago de cada deudor." },
            { t: "Precios según el riesgo del deudor, y una política de cierre anticipado" },
            { t: "El mismo motor para otros productos de Ábaco, y una API para software contable" },
          ],
        },
      ],
    },
  ],
};

export const CASE: Record<Lang, CaseContent> = { es, en };
