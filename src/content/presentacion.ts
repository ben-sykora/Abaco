/**
 * Hidden presentation page (/presentacion): Launch + Next steps.
 * All dashboard figures are SAMPLE DATA, invented to show what would be
 * measured; they are labeled as such on the page. No em dashes.
 */
import type { Lang } from "../i18n.tsx";

// ---------------------------------------------------------------- sample data
/** Inquiries per 100 active invoices, per week. Phase starts are week numbers. */
export const INQUIRY_TREND = [15.2, 14.8, 15.0, 15.0, 16.3, 15.9, 14.1, 12.9, 12.2, 11.4, 10.8, 10.1, 9.6, 9.0, 8.6, 8.3];
export const PHASE_STARTS = { invoice: 5, request: 9, calculator: 13 } as const;

/** Inquiries per 100 active invoices per week, by question: baseline (weeks 1-4) vs latest (weeks 13-16). */
export const BY_QUESTION = [
  { key: "today", before: 5.1, after: 3.0 },
  { key: "cost", before: 3.3, after: 2.1 },
  { key: "rest", before: 2.7, after: 0.9 },
  { key: "late", before: 2.3, after: 0.8 },
  { key: "due", before: 1.6, after: 0.5 },
  { key: "newEarly", before: 0, after: 0.6, isNew: true },
  { key: "newMismatch", before: 0, after: 0.4, isNew: true },
] as const;

/** New request flow: share of started requests reaching each step. */
export const FUNNEL = [
  { key: "started", value: 100 },
  { key: "reviewed", value: 88 },
  { key: "acknowledged", value: 79 },
  { key: "confirmed", value: 77 },
] as const;

/** ⓘ marker opens per 100 sessions. */
export const INFO_OPENS = [
  { id: "A7", value: 9.1 },
  { id: "A5", value: 7.4 },
  { id: "A2", value: 6.0 },
  { id: "A4", value: 4.2 },
  { id: "A1", value: 3.1 },
  { id: "A3", value: 2.5 },
  { id: "A6", value: 0.8 },
] as const;

// ---------------------------------------------------------------- copy
export interface Tile {
  label: string;
  before: string;
  after: string;
  note: string;
  status?: "good" | "warn";
  statusLabel?: string;
}

export interface AppendixRow {
  q: string;
  share: string;
  gap: string;
  built: string;
  link: { to: string; label: string };
  risk: string;
  catch: string;
}

export interface PresContent {
  kicker: string;
  tabs: { launch: string; next: string; appendix: string };
  sample: string;
  launch: {
    title: string;
    accent: string;
    lead: string;
    rolloutTitle: string;
    phases: { n: string; title: string; who: string; how: string; measure: string; risk?: string }[];
    baselineTitle: string;
    baseline: string[];
    baselineNote: string;
    northTitle: string;
    north: Tile;
    stagesTitle: string;
    stagesNote: string;
    stageLabels: { primary: string; guardrail: string };
    stages: { n: string; name: string; primary: Tile; guardrail: Tile }[];
    outcomeTitle: string;
    outcomes: Tile[];
    leadingTitle: string;
    trendTitle: string;
    trendNote: string;
    trendAxis: string;
    phaseLabels: { invoice: string; request: string; calculator: string };
    week: string;
    byQuestionTitle: string;
    byQuestionNote: string;
    before: string;
    after: string;
    newTag: string;
    questions: Record<(typeof BY_QUESTION)[number]["key"], string>;
    funnelTitle: string;
    funnelNote: string;
    funnel: Record<(typeof FUNNEL)[number]["key"], string>;
    infoTitle: string;
    infoNote: string;
    infoLabels: Record<(typeof INFO_OPENS)[number]["id"], string>;
    abTitle: string;
    ab: { a: string; b: string; aVal: string; bVal: string; verdict: string; detail: string };
    laggingTitle: string;
    lagging: Tile[];
    sideTitle: string;
    side: { t: string; d: string }[];
    tableView: string;
    beforeAfter: string;
  };
  next: {
    title: string;
    accent: string;
    ceilingTitle: string;
    ceiling: string;
    columns: { title: string; when: string; items: { t: string; d?: string }[] }[];
    betsTitle: string;
    bets: { t: string; d: string }[];
    governTitle: string;
    govern: string;
  };
  appendix: {
    title: string;
    accent: string;
    lead: string;
    cols: { q: string; gap: string; built: string; risk: string; catch: string };
    rows: AppendixRow[];
  };
}

const en: PresContent = {
  kicker: "Ábaco · Head of Product case · Ben Sykora",
  tabs: { launch: "3. Launch and KPIs", next: "4. Next steps", appendix: "5. Appendix" },
  sample: "Sample data. These figures are invented to show what I would measure, not results.",
  launch: {
    title: "Launch where there's",
    accent: "nothing to lose first",
    lead:
      "The invoice page goes to clients who have already advanced, so it can't cost us a sale, and it targets the questions behind the support calls. The calculator and the request flow sit in the path to new business, so they only go live behind a test, with measurement built in. And the problem grows: Ábaco plans $350M in credit over 24 months, about 3.5 times today's pace. At about one contact per advance, support load grows with it.",
    rolloutTitle: "Rollout",
    phases: [
      {
        n: "0",
        title: "Baseline",
        who: "2 to 4 weeks, no changes",
        how: "Tag every inquiry by stage and question. Log events by client and invoice. Feature flags.",
        measure: "Inquiries per 100 active invoices, per week, by question",
      },
      {
        n: "1",
        title: "Invoice page and agent links",
        who: "Clients with an active advance",
        how: "Staged by cohort. Agents send the invoice link instead of typing numbers.",
        measure: "Inquiries per 100 active invoices, per week; statement complaints; reply time",
        risk: "Accuracy and anxiety: a countdown can raise contacts before it lowers them",
      },
      {
        n: "2",
        title: "Request review and acknowledgment",
        who: "New requests, 20% holdout on the current flow",
        how: "Measured in the flow: time to submit, step drop-off, ⓘ opens.",
        measure: "Completion rate (guardrail)",
        risk: "Friction before the money",
      },
      {
        n: "3",
        title: "Public calculator",
        who: "Website visitors, A/B test",
        how: "Headline first vs. full breakdown first. Transparency is a hypothesis.",
        measure: "Visit to sign-up conversion (guardrail)",
        risk: "Showing every cost could scare prospects, or win them",
      },
    ],
    baselineTitle: "Where the baseline comes from",
    baseline: [
      "More than $100M originated across roughly 25,000 advances: about $4,000 each. About $48M in 2025: roughly 900 advances a month.",
      "1,000 inquiries a month for 900 advances: about one support contact per advance.",
      "About 1,800 active invoices at a time (60 days on average): roughly 13 inquiries per 100 active invoices, per week. The sample data starts at 15.",
    ],
    baselineNote: "Back-of-envelope estimate from public figures. Your real numbers replace it in phase 0.",
    northTitle: "North star",
    north: {
      label: "Advances that close with no support contact",
      before: "50%",
      after: "72%",
      note: "From request to final payment, the client never had to ask. One number for every stage, so no screen can win at another's expense.",
    },
    stagesTitle: "One primary metric per stage",
    stagesNote: "Each stage steers by its own metric and is held by a guardrail. Stage 1 feeds the north star indirectly: its real test is whether the clients it brings in need us less later.",
    stageLabels: { primary: "Primary", guardrail: "Guardrail" },
    stages: [
      {
        n: "1",
        name: "Before signing up: public calculator",
        primary: { label: "Visit to sign-up", before: "3.1%", after: "3.6%", note: "A/B test, not yet significant", status: "warn", statusLabel: "Watching" },
        guardrail: { label: "First advances with a cost question", before: "22%", after: "14%", note: "\"I didn't know it cost this much\"", status: "good", statusLabel: "Better" },
      },
      {
        n: "2",
        name: "Requesting: review and acknowledgment",
        primary: { label: "Requests with no contact before the money arrives", before: "78%", after: "89%", note: "Holdout vs. new flow", status: "good", statusLabel: "Better" },
        guardrail: { label: "Request completion", before: "74%", after: "77%", note: "Must not drop", status: "good", statusLabel: "Holding" },
      },
      {
        n: "3",
        name: "Waiting: invoice page",
        primary: { label: "Inquiries per 100 active invoices, per week", before: "15.0", after: "8.3", note: "Staged by cohort", status: "good", statusLabel: "Better" },
        guardrail: { label: "Statement complaints per 100 invoices", before: "n/a", after: "0.4", note: "New: precise numbers create a new failure", status: "warn", statusLabel: "Watching" },
      },
    ],
    outcomeTitle: "Business outcomes it should predict",
    outcomes: [
      { label: "Clients who advance a second invoice within 90 days", before: "41%", after: "47%", note: "Slow and moved by more than this product. Test on baseline data: do no-contact clients come back more?" },
      { label: "Dollars advanced per month", before: "$4.1M", after: "$4.4M", note: "Must not drop. Also moves with seasonality.", status: "good", statusLabel: "Holding" },
    ],
    leadingTitle: "Leading: is the experience working?",
    trendTitle: "Inquiries per 100 active invoices, per week",
    trendNote:
      "Normalized by active invoices, so growth doesn't hide progress. Note the bump after the invoice page launches: more visibility, more questions at first.",
    trendAxis: "per 100 invoices",
    phaseLabels: { invoice: "Invoice page", request: "Request review", calculator: "Calculator" },
    week: "Week",
    byQuestionTitle: "Which questions are going away",
    byQuestionNote: "Per 100 active invoices per week. Watch for new kinds of question, not just fewer.",
    before: "Baseline",
    after: "Latest",
    newTag: "new",
    questions: {
      today: "How much do I receive today?",
      cost: "How much does it cost in total?",
      rest: "When do I receive the rest?",
      late: "What if my client pays late?",
      due: "When is my payment due?",
      newEarly: "Can I pay early?",
      newMismatch: "My statement doesn't match",
    },
    funnelTitle: "Request flow, new version",
    funnelNote: "Share of started requests reaching each step. The acknowledgment costs 9 points; completion still beats the old flow.",
    funnel: { started: "Started", reviewed: "Saw the breakdown", acknowledged: "Ticked the acknowledgment", confirmed: "Confirmed" },
    infoTitle: "Which ⓘ markers get opened",
    infoNote: "Per 100 sessions. A direct map of where the terms confuse people, and which copy to fix first.",
    infoLabels: {
      A7: "A7 Who the client pays",
      A5: "A5 Recourse after day 30",
      A2: "A2 Where the fee comes from",
      A4: "A4 Late fees vs. interest",
      A1: "A1 30-day month",
      A3: "A3 Paying early",
      A6: "A6 Rounding",
    },
    abTitle: "Calculator A/B readout",
    ab: {
      a: "Headline first",
      b: "Breakdown first",
      aVal: "3.1%",
      bVal: "3.6%",
      verdict: "Not significant yet",
      detail: "+0.5 points, 95% interval -0.2 to +1.2. Transparency isn't hurting. Keep it running and add interviews.",
    },
    laggingTitle: "Lagging: are we paid on time, and do clients come back?",
    lagging: [
      { label: "Average days late, when late", before: "9.8", after: "7.1", note: "Clients chase their clients earlier", status: "good", statusLabel: "Better" },
      { label: "Advances reaching recourse", before: "3.2%", after: "2.4%", note: "Warnings before day 31", status: "good", statusLabel: "Better" },
      { label: "Advances per client per year", before: "3.4", after: "3.9", note: "Feeds lifetime value", status: "good", statusLabel: "Better" },
    ],
    sideTitle: "Side effects to watch",
    side: [
      { t: "New kinds of question", d: "Fewer tickets is good; different tickets means the page created a new confusion." },
      { t: "Calculator vs. statement", d: "Any mismatch, even a cent, becomes a complaint. One engine, tested." },
      { t: "Drop-off at the acknowledgment", d: "If it grows, shorten the wording before removing it." },
      { t: "More contacts near the cliff", d: "Expected at first. Should turn into earlier action, not panic." },
    ],
    tableView: "View as table",
    beforeAfter: "Before → after",
  },
  next: {
    title: "If it's a huge success,",
    accent: "invest beyond the calculator",
    ceilingTitle: "The calculator has a low ceiling",
    ceiling:
      "Once the five questions are answered clearly, every extra improvement returns less. Optimize it, keep it honest, then put the money where the ceiling is higher: acting before the client has to ask, and making Ábaco's pricing usable by other systems.",
    columns: [
      {
        title: "Now",
        when: "0 to 3 months",
        items: [
          { t: "Invoice page on real data", d: "Behind login, or short-lived links tied to the client's phone." },
          { t: "WhatsApp reminders", d: "Due soon, late, and 5 days before recourse. Each links to the invoice page." },
          { t: "The chatbot calls the engine", d: "The model explains; it never does the math." },
          { t: "Agent links in the support tool" },
        ],
      },
      {
        title: "Next",
        when: "3 to 9 months",
        items: [
          { t: "Request review and public calculator", d: "Each after its test." },
          { t: "A way out instead of a cliff", d: "Payment plans and partial payments at recourse." },
          { t: "Cash-flow view inside Business Suite", d: "All advances in one place: what arrives when, what's late, what's at risk. Next to the invoicing and reports clients already use there." },
          { t: "The same engine for ProntoPago", d: "Reverse factoring priced on the corporate buyer: same breakdown, same invoice page." },
          { t: "Promo pricing from the same engine", d: "New-client offers are just different settings." },
        ],
      },
      {
        title: "Later",
        when: "9+ months",
        items: [
          { t: "When will my client really pay?", d: "Predicted from each debtor's history." },
          { t: "Pricing by debtor risk" },
        ],
      },
    ],
    betsTitle: "Bigger bets",
    bets: [
      {
        t: "An interface for AI agents (MCP)",
        d: "Businesses will use agents to find and buy financing. An agent can only choose Ábaco if the price is transparent and machine-readable. The engine becomes a sales channel, and transparency becomes the differentiator.",
      },
      {
        t: "Two models, two markets",
        d: "Ábaco in the middle: the client pays us and we see the payment, so terms can be generous, priced on the client. Confidential: the client never knows and the SME repays by a fixed date, so terms are stricter, priced on the SME. Each reaches SMEs the other can't, on the same engine. A business account could bridge them: if clients pay into an Ábaco account, we see every payment without notifying anyone. To check: confidential factoring under Salvadoran law.",
      },
      {
        t: "AI review of client contracts",
        d: "The SME uploads its contract with a client; we flag risky payment terms against industry norms and suggest better wording. Better terms for the SME, better invoices for Ábaco, more data for pricing.",
      },
    ],
    governTitle: "Govern the numbers",
    govern:
      "One engine, two kinds of numbers: published (website, promos, labeled as estimates, with versioned terms) and statement (the client's own, from our system). For the same terms they must never disagree.",
  },
  appendix: {
    title: "The five questions,",
    accent: "one by one",
    lead: "For each question in the case: why clients ask it today, based on what's visible on the current site; what the prototype does about it; the new risk it creates; and how we'd catch that risk.",
    cols: { q: "Question", gap: "Why they ask today", built: "What I built", risk: "New risk", catch: "How we'd catch it" },
    rows: [
      {
        q: "How much do I receive today?",
        share: "34%",
        gap: "The public simulator gives an estimate based on average rates, with no advance percentage or fee. Its term buttons show NaN when the page is machine-translated.",
        built: "The exact amount and the full breakdown, from one engine, in the calculator and the request review.",
        link: { to: "/simulador?monto=10000&plazo=60", label: "Calculator" },
        risk: "A precise number that differs from the real statement creates a new kind of complaint.",
        catch: "Published and statement numbers come from the same engine. Stage 3 guardrail: statement complaints.",
      },
      {
        q: "How much does it cost in total?",
        share: "22%",
        gap: "The cost appears as an unlabeled figure, with no split between interest and fee.",
        built: "Interest, fee, total cost and remainder listed separately, with an ⓘ on each assumption.",
        link: { to: "/simulador?monto=10000&plazo=60", label: "Calculator" },
        risk: "Seeing the full cost puts prospects off.",
        catch: "A/B test, headline first vs. breakdown first. Guardrail: visit-to-sign-up conversion.",
      },
      {
        q: "When do I receive the rest?",
        share: "18%",
        gap: "Nothing on the public site mentions a remainder. After approval, status is visible only if the client asks the chatbot.",
        built: "A dated plan when requesting, and an invoice page: when your client pays us, we send you the remainder.",
        link: { to: "/factura/INV-1042", label: "Invoice page" },
        risk: "The client pays late and the expected date slips.",
        catch: "Dates are always tied to \"when your client pays us\". Inquiries per invoice, by question.",
      },
      {
        q: "What happens if my client pays late?",
        share: "15%",
        gap: "Late fees and the day-31 rule appear nowhere on the public site.",
        built: "A late-payment table with the daily cost and day 31, a countdown on the invoice page, and an option to stop the late fees.",
        link: { to: "/factura/INV-1045", label: "Invoice near recourse" },
        risk: "A visible countdown raises anxiety, so contacts rise near the cliff.",
        catch: "Staged rollout. Watch contacts in the last 10 days before recourse.",
      },
      {
        q: "When is my payment due?",
        share: "11%",
        gap: "In the case's model the SME only pays at recourse, while the live site says the SME repays. Clients can't tell which date matters.",
        built: "The invoice page shows the due date, the last day the client can pay, and the recourse date, with a countdown.",
        link: { to: "/factura/INV-1044", label: "Late invoice" },
        risk: "If the real model is the other one (A7), the page tells the wrong story.",
        catch: "Confirm A7 before launch. Inquiries per invoice for this question.",
      },
    ],
  },
};

const es: PresContent = {
  kicker: "Ábaco · Caso Head of Product · Ben Sykora",
  tabs: { launch: "3. Lanzamiento y KPIs", next: "4. Próximos pasos", appendix: "5. Apéndice" },
  sample: "Datos de ejemplo. Estas cifras son inventadas para mostrar qué mediría, no son resultados.",
  launch: {
    title: "Lanzar primero donde",
    accent: "no hay nada que perder",
    lead:
      "La página de factura va a clientes que ya adelantaron, así que no puede costarnos una venta, y ataca las preguntas detrás de las llamadas a soporte. El simulador y la solicitud están en el camino a nuevos negocios, así que solo salen con una prueba y medición integrada. Y el problema crece: Ábaco planea $350M en crédito en 24 meses, cerca de 3.5 veces el ritmo actual. Con cerca de un contacto por adelanto, la carga de soporte crece igual.",
    rolloutTitle: "Despliegue",
    phases: [
      {
        n: "0",
        title: "Línea base",
        who: "2 a 4 semanas, sin cambios",
        how: "Etiquetar cada consulta por etapa y pregunta. Registrar eventos por cliente y factura. Feature flags.",
        measure: "Consultas por cada 100 facturas activas, por semana y por pregunta",
      },
      {
        n: "1",
        title: "Página de factura y enlaces de agentes",
        who: "Clientes con un adelanto activo",
        how: "Por cohortes. Los agentes envían el enlace en lugar de escribir números.",
        measure: "Consultas por cada 100 facturas activas, por semana; reclamos por estado de cuenta; tiempo de respuesta",
        risk: "Precisión y ansiedad: una cuenta regresiva puede subir los contactos antes de bajarlos",
      },
      {
        n: "2",
        title: "Revisión y confirmación de la solicitud",
        who: "Solicitudes nuevas, 20% de control con el flujo actual",
        how: "Medido en el flujo: tiempo hasta enviar, abandono por paso, ⓘ abiertos.",
        measure: "Tasa de solicitudes completadas (límite)",
        risk: "Fricción antes del dinero",
      },
      {
        n: "3",
        title: "Simulador público",
        who: "Visitantes del sitio, prueba A/B",
        how: "Titular primero frente a desglose completo primero. La transparencia es una hipótesis.",
        measure: "Conversión de visita a registro (límite)",
        risk: "Mostrar cada costo puede asustar a prospectos, o convencerlos",
      },
    ],
    baselineTitle: "De dónde sale la línea base",
    baseline: [
      "Más de $100M originados en unos 25,000 adelantos: cerca de $4,000 cada uno. Cerca de $48M en 2025: unos 900 adelantos al mes.",
      "1,000 consultas al mes para 900 adelantos: cerca de un contacto con soporte por adelanto.",
      "Cerca de 1,800 facturas activas a la vez (60 días en promedio): unas 13 consultas por cada 100 facturas activas, por semana. Los datos de ejemplo empiezan en 15.",
    ],
    baselineNote: "Estimación rápida con cifras públicas. Sus números reales la reemplazan en la fase 0.",
    northTitle: "Estrella del norte",
    north: {
      label: "Adelantos que cierran sin ningún contacto con soporte",
      before: "50%",
      after: "72%",
      note: "De la solicitud al pago final, el cliente nunca tuvo que preguntar. Un solo número para todas las etapas, para que ninguna pantalla gane a costa de otra.",
    },
    stagesTitle: "Una métrica principal por etapa",
    stagesNote: "Cada etapa se guía por su propia métrica y la sostiene un límite. La etapa 1 alimenta la estrella del norte de forma indirecta: su verdadera prueba es si los clientes que trae nos necesitan menos después.",
    stageLabels: { primary: "Principal", guardrail: "Límite" },
    stages: [
      {
        n: "1",
        name: "Antes de registrarse: simulador público",
        primary: { label: "Visita a registro", before: "3.1%", after: "3.6%", note: "Prueba A/B, aún no significativa", status: "warn", statusLabel: "En observación" },
        guardrail: { label: "Primeros adelantos con una pregunta de costo", before: "22%", after: "14%", note: "\"No sabía que costaba tanto\"", status: "good", statusLabel: "Mejor" },
      },
      {
        n: "2",
        name: "Al solicitar: revisión y confirmación",
        primary: { label: "Solicitudes sin contacto antes de recibir el dinero", before: "78%", after: "89%", note: "Control frente al flujo nuevo", status: "good", statusLabel: "Mejor" },
        guardrail: { label: "Solicitudes completadas", before: "74%", after: "77%", note: "No debe bajar", status: "good", statusLabel: "Se mantiene" },
      },
      {
        n: "3",
        name: "Mientras espera: página de factura",
        primary: { label: "Consultas por cada 100 facturas activas, por semana", before: "15.0", after: "8.3", note: "Por cohortes", status: "good", statusLabel: "Mejor" },
        guardrail: { label: "Reclamos por estado de cuenta, por 100 facturas", before: "n/d", after: "0.4", note: "Nuevo: números precisos crean un nuevo tipo de falla", status: "warn", statusLabel: "En observación" },
      },
    ],
    outcomeTitle: "Resultados de negocio que debería predecir",
    outcomes: [
      { label: "Clientes que adelantan una segunda factura en 90 días", before: "41%", after: "47%", note: "Lento y depende de más que este producto. Probar con la línea base: ¿los clientes sin contacto vuelven más?" },
      { label: "Dólares adelantados al mes", before: "$4.1M", after: "$4.4M", note: "No debe bajar. También varía por temporada.", status: "good", statusLabel: "Se mantiene" },
    ],
    leadingTitle: "Adelantados: ¿funciona la experiencia?",
    trendTitle: "Consultas por cada 100 facturas activas, por semana",
    trendNote:
      "Normalizado por facturas activas, para que el crecimiento no esconda el avance. Ojo con el salto tras lanzar la página de factura: más visibilidad, más preguntas al inicio.",
    trendAxis: "por 100 facturas",
    phaseLabels: { invoice: "Página de factura", request: "Revisión de solicitud", calculator: "Simulador" },
    week: "Semana",
    byQuestionTitle: "Qué preguntas están desapareciendo",
    byQuestionNote: "Por cada 100 facturas activas por semana. Vigilar preguntas nuevas, no solo menos preguntas.",
    before: "Línea base",
    after: "Actual",
    newTag: "nueva",
    questions: {
      today: "¿Cuánto recibo hoy?",
      cost: "¿Cuánto me cuesta en total?",
      rest: "¿Cuándo recibo el resto?",
      late: "¿Qué pasa si mi cliente paga tarde?",
      due: "¿Cuándo vence mi pago?",
      newEarly: "¿Puedo pagar antes?",
      newMismatch: "Mi estado de cuenta no coincide",
    },
    funnelTitle: "Solicitud, versión nueva",
    funnelNote: "Porcentaje de solicitudes iniciadas que llega a cada paso. La confirmación cuesta 9 puntos; aun así se completa más que con el flujo anterior.",
    funnel: { started: "Iniciada", reviewed: "Vio el desglose", acknowledged: "Marcó la confirmación", confirmed: "Confirmada" },
    infoTitle: "Qué marcadores ⓘ se abren",
    infoNote: "Por cada 100 sesiones. Un mapa directo de dónde confunden los términos y qué texto corregir primero.",
    infoLabels: {
      A7: "A7 A quién paga el cliente",
      A5: "A5 Corte después del día 30",
      A2: "A2 De dónde sale la comisión",
      A4: "A4 Cargo por atraso e interés",
      A1: "A1 Mes de 30 días",
      A3: "A3 Pagar antes",
      A6: "A6 Redondeo",
    },
    abTitle: "Resultado A/B del simulador",
    ab: {
      a: "Titular primero",
      b: "Desglose primero",
      aVal: "3.1%",
      bVal: "3.6%",
      verdict: "Aún no significativo",
      detail: "+0.5 puntos, intervalo de 95% de -0.2 a +1.2. La transparencia no está perjudicando. Seguir midiendo y sumar entrevistas.",
    },
    laggingTitle: "Rezagados: ¿nos pagan a tiempo y vuelven los clientes?",
    lagging: [
      { label: "Días promedio de atraso, cuando hay atraso", before: "9.8", after: "7.1", note: "Las pymes cobran antes a sus clientes", status: "good", statusLabel: "Mejor" },
      { label: "Adelantos que llegan al corte", before: "3.2%", after: "2.4%", note: "Avisos antes del día 31", status: "good", statusLabel: "Mejor" },
      { label: "Adelantos por cliente al año", before: "3.4", after: "3.9", note: "Alimenta el valor de vida del cliente", status: "good", statusLabel: "Mejor" },
    ],
    sideTitle: "Efectos secundarios a vigilar",
    side: [
      { t: "Preguntas nuevas", d: "Menos consultas es bueno; consultas distintas significan que la página creó una confusión nueva." },
      { t: "Simulador frente a estado de cuenta", d: "Cualquier diferencia, aunque sea un centavo, se vuelve un reclamo. Un solo motor, probado." },
      { t: "Abandono en la confirmación", d: "Si crece, acortar el texto antes de quitarla." },
      { t: "Más contactos cerca del corte", d: "Esperado al inicio. Debe convertirse en acción temprana, no en pánico." },
    ],
    tableView: "Ver como tabla",
    beforeAfter: "Antes → después",
  },
  next: {
    title: "Si es un gran éxito,",
    accent: "invertir más allá del simulador",
    ceilingTitle: "El simulador tiene un techo bajo",
    ceiling:
      "Una vez que las cinco preguntas tienen respuesta clara, cada mejora adicional rinde menos. Optimizarlo, mantenerlo honesto, y poner la inversión donde el techo es más alto: actuar antes de que el cliente tenga que preguntar, y hacer que otros sistemas puedan usar los precios de Ábaco.",
    columns: [
      {
        title: "Ahora",
        when: "0 a 3 meses",
        items: [
          { t: "Página de factura con datos reales", d: "Con inicio de sesión, o enlaces temporales ligados al teléfono del cliente." },
          { t: "Recordatorios por WhatsApp", d: "Vence pronto, atraso y 5 días antes del corte. Cada uno lleva a la página de factura." },
          { t: "El chatbot usa el motor", d: "El modelo explica; nunca hace las cuentas." },
          { t: "Enlaces de agentes en la herramienta de soporte" },
        ],
      },
      {
        title: "Siguiente",
        when: "3 a 9 meses",
        items: [
          { t: "Revisión de solicitud y simulador público", d: "Cada uno después de su prueba." },
          { t: "Una salida en lugar de un precipicio", d: "Planes de pago y pagos parciales en el corte." },
          { t: "Flujo de caja dentro de Business Suite", d: "Todos los adelantos en un lugar: qué llega y cuándo, qué está atrasado, qué está en riesgo. Junto a la facturación y los reportes que los clientes ya usan ahí." },
          { t: "El mismo motor para ProntoPago", d: "Factoraje inverso con precio según el comprador corporativo: mismo desglose, misma página de factura." },
          { t: "Precios promocionales con el mismo motor", d: "Ofertas para clientes nuevos son solo otros parámetros." },
        ],
      },
      {
        title: "Después",
        when: "9+ meses",
        items: [
          { t: "¿Cuándo me pagará de verdad mi cliente?", d: "Predicción según el historial de cada deudor." },
          { t: "Precios según el riesgo del deudor" },
        ],
      },
    ],
    betsTitle: "Apuestas más grandes",
    bets: [
      {
        t: "Una interfaz para agentes de IA (MCP)",
        d: "Las empresas usarán agentes para encontrar y contratar financiamiento. Un agente solo puede elegir a Ábaco si el precio es transparente y legible por máquina. El motor se vuelve un canal de venta, y la transparencia, el diferenciador.",
      },
      {
        t: "Dos modelos, dos mercados",
        d: "Ábaco en el medio: el cliente nos paga y vemos el pago, así que los términos pueden ser generosos, con precio según el cliente. Confidencial: el cliente nunca se entera y la pyme paga en una fecha fija, así que los términos son más estrictos, con precio según la pyme. Cada uno llega a pymes que el otro no alcanza, con el mismo motor. Una cuenta empresarial podría unirlos: si los clientes pagan a una cuenta de Ábaco, vemos cada pago sin avisarle a nadie. Por confirmar: el factoraje confidencial bajo la ley salvadoreña.",
      },
      {
        t: "Revisión de contratos con IA",
        d: "La pyme sube su contrato con un cliente; señalamos términos de pago riesgosos frente a la norma de la industria y sugerimos mejor redacción. Mejores términos para la pyme, mejores facturas para Ábaco, más datos para fijar precios.",
      },
    ],
    governTitle: "Gobernar los números",
    govern:
      "Un motor, dos tipos de números: publicados (sitio web, promociones, marcados como estimaciones, con términos versionados) y de estado de cuenta (los del cliente, desde nuestro sistema). Para los mismos términos, nunca deben contradecirse.",
  },
  appendix: {
    title: "Las cinco preguntas,",
    accent: "una por una",
    lead: "Para cada pregunta del caso: por qué los clientes la hacen hoy, según lo que se ve en el sitio actual; qué hace el prototipo al respecto; el nuevo riesgo que crea; y cómo detectaríamos ese riesgo.",
    cols: { q: "Pregunta", gap: "Por qué preguntan hoy", built: "Qué construí", risk: "Nuevo riesgo", catch: "Cómo lo detectaríamos" },
    rows: [
      {
        q: "¿Cuánto recibo hoy si adelanto esta factura?",
        share: "34%",
        gap: "El simulador público da una estimación con tasas promedio, sin porcentaje de adelanto ni comisión. Sus botones de plazo muestran NaN cuando la página se traduce automáticamente.",
        built: "El monto exacto y el desglose completo, desde un solo motor, en el simulador y en la revisión de la solicitud.",
        link: { to: "/simulador?monto=10000&plazo=60", label: "Simulador" },
        risk: "Un número preciso que no coincide con el estado de cuenta real crea un nuevo tipo de reclamo.",
        catch: "Los números publicados y los del estado de cuenta salen del mismo motor. Límite de la etapa 3: reclamos por estado de cuenta.",
      },
      {
        q: "¿Cuánto me cuesta en total?",
        share: "22%",
        gap: "El costo aparece como una cifra sin etiqueta, sin separar interés y comisión.",
        built: "Interés, comisión, costo total y remanente por separado, con un ⓘ en cada supuesto.",
        link: { to: "/simulador?monto=10000&plazo=60", label: "Simulador" },
        risk: "Ver el costo completo aleja a los prospectos.",
        catch: "Prueba A/B, titular primero frente a desglose primero. Límite: conversión de visita a registro.",
      },
      {
        q: "¿Cuándo recibo el resto?",
        share: "18%",
        gap: "Nada en el sitio público menciona un remanente. Después de la aprobación, el estado solo se ve si el cliente le pregunta al chatbot.",
        built: "Un plan con fechas al solicitar, y una página de factura: cuando tu cliente nos pague, te enviamos el remanente.",
        link: { to: "/factura/INV-1042", label: "Página de factura" },
        risk: "El cliente paga tarde y la fecha esperada se corre.",
        catch: "Las fechas siempre van atadas a \"cuando tu cliente nos pague\". Consultas por factura, por pregunta.",
      },
      {
        q: "¿Qué pasa si mi cliente paga tarde?",
        share: "15%",
        gap: "Los cargos por atraso y la regla del día 31 no aparecen en ninguna parte del sitio público.",
        built: "Una tabla de atraso con el costo diario y el día 31, una cuenta regresiva en la página de factura y una opción para detener los cargos.",
        link: { to: "/factura/INV-1045", label: "Factura cerca del corte" },
        risk: "Una cuenta regresiva visible genera ansiedad, y suben los contactos cerca del corte.",
        catch: "Despliegue por etapas. Vigilar los contactos en los últimos 10 días antes del corte.",
      },
      {
        q: "¿Cuándo vence mi pago?",
        share: "11%",
        gap: "En el modelo del caso la pyme solo paga en el corte, mientras que el sitio actual dice que la pyme paga. El cliente no sabe qué fecha importa.",
        built: "La página de factura muestra el vencimiento, el último día en que el cliente puede pagar y la fecha de corte, con cuenta regresiva.",
        link: { to: "/factura/INV-1044", label: "Factura atrasada" },
        risk: "Si el modelo real es el otro (A7), la página cuenta la historia equivocada.",
        catch: "Confirmar A7 antes del lanzamiento. Consultas por factura para esta pregunta.",
      },
    ],
  },
};

export const PRES: Record<Lang, PresContent> = { es, en };
