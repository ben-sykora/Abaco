/**
 * Ábaco factoring pricing engine.
 *
 * One pure function that every surface (simulator, submission, invoice view,
 * agent links, chatbot tool) calls, so the numbers can never disagree.
 *
 * All money is handled in integer cents to avoid floating point drift.
 * Every interpretation of an ambiguous rule in the case is listed in
 * ASSUMPTIONS and referenced by id in the code.
 */

export const TERMS = {
  advanceRate: 0.85, // 85% of invoice value, paid on approval day
  monthlyRate: 0.025, // 2.5% per month on the advanced amount
  daysPerMonth: 30, // A1
  feeRate: 0.01, // 1% of invoice value
  lateDailyRate: 0.001, // 0.1% per day on the advanced amount
  graceDays: 30, // "after 30 days of delay the SME covers the balance": day 31 onward
  minTermDays: 30,
  maxTermDays: 120,
} as const;

/** Last day late on which the client can still pay and the SME still receives a remainder (A5). */
export const LAST_LATE_DAY = TERMS.graceDays;
/** First day late on which the SME covers the balance: "after 30 days of delay" (A5). */
export const RECOURSE_DAY_LATE = TERMS.graceDays + 1;

export const ASSUMPTIONS = [
  {
    id: "A1",
    text: "A month is 30 days, so daily interest is 2.5% / 30 on the advanced amount.",
    question: "Is the monthly rate prorated on a 30-day month or on 365/12 days?",
  },
  {
    id: "A2",
    text: "The 1% fee and the interest are deducted from the 15% remainder, so the SME receives the full 85% on approval day.",
    question: "Is the fee deducted from the advance on day one, or from the remainder at the end?",
  },
  {
    id: "A3",
    text: "Interest is charged from approval day to the invoice due date, even if the client pays early.",
    question: "If the client pays before the due date, is interest recalculated to the actual payment date?",
  },
  {
    id: "A4",
    text: "Late fees (0.1% per day on the advance) replace regular interest after the due date; they are not added on top of it.",
    question: "After the due date, does the 2.5% monthly interest keep accruing in addition to the 0.1% daily late fee?",
  },
  {
    id: "A5",
    text: "'After 30 days of delay' means recourse starts on day 31 past due. Day 30 is still an ordinary late day. On recourse the SME repays the advance plus all costs (with late fees capped at 30 days), and keeps the right to collect the full invoice from its client.",
    question: "What exactly does 'the SME covers the balance' include, and do late fees keep accruing after day 30?",
  },
  {
    id: "A7",
    text: "The client pays the invoice to Ábaco directly. The SME only pays Ábaco if the client is more than 30 days late.",
    question: "Does the client pay Ábaco or the SME? (Ábaco's live simulator has the SME repaying principal plus interest.)",
  },
  {
    id: "A6",
    text: "Each cost line is rounded to the cent (half up); the late fee is the daily fee, rounded to the cent, times the days late; the remainder is computed from the rounded lines so the breakdown always adds up exactly.",
    question: "What rounding rule does Ábaco use on statements?",
  },
] as const;

export type Status = "on_time" | "late" | "recourse";

export interface Quote {
  invoiceCents: number;
  termDays: number;
  advanceCents: number; // paid on approval day
  feeCents: number;
  interestCents: number;
  /** Total cost if the client pays on or before the due date. */
  costOnTimeCents: number;
  /** Remainder paid to the SME if the client pays on or before the due date. */
  remainderOnTimeCents: number;
  /** Total the SME ends up with (advance + remainder) if paid on time. */
  totalReceivedOnTimeCents: number;
  /** Cost as % of invoice and as simple annualized rate on the advance. */
  costPctOfInvoice: number;
  simpleAnnualRate: number;
  /** Cost of each day the client pays late (0.1% of the advance). */
  dailyLateFeeCents: number;
}

export interface Settlement extends Quote {
  daysLate: number; // 0 if on time or early
  status: Status;
  lateFeeCents: number;
  totalCostCents: number;
  /** Paid to the SME when the client pays. 0 under recourse. */
  remainderCents: number;
  /** Amount the SME must pay Ábaco under recourse (A5). 0 otherwise. */
  smeOwesCents: number;
}

const round = (x: number) => Math.round(x + Number.EPSILON); // half up for positive values

export function toCents(usd: number): number {
  return round(usd * 100);
}

export function validate(invoiceUsd: number, termDays: number): string | null {
  if (!Number.isFinite(invoiceUsd) || invoiceUsd <= 0) return "invalid_amount";
  if (!Number.isInteger(termDays)) return "invalid_term";
  if (termDays < TERMS.minTermDays || termDays > TERMS.maxTermDays) return "term_out_of_range";
  return null;
}

/** Answers: how much today, total cost, when/how much the rest (on-time case). */
export function quote(invoiceUsd: number, termDays: number): Quote {
  const err = validate(invoiceUsd, termDays);
  if (err) throw new Error(err);

  const invoiceCents = toCents(invoiceUsd);
  const advanceCents = round(invoiceCents * TERMS.advanceRate);
  const feeCents = round(invoiceCents * TERMS.feeRate); // A2
  const interestCents = round(
    (advanceCents * TERMS.monthlyRate * termDays) / TERMS.daysPerMonth, // A1, A3
  );
  const costOnTimeCents = feeCents + interestCents;
  const reserveCents = invoiceCents - advanceCents;
  const remainderOnTimeCents = reserveCents - costOnTimeCents; // A6

  return {
    invoiceCents,
    termDays,
    advanceCents,
    feeCents,
    interestCents,
    costOnTimeCents,
    remainderOnTimeCents,
    totalReceivedOnTimeCents: advanceCents + remainderOnTimeCents,
    costPctOfInvoice: costOnTimeCents / invoiceCents,
    simpleAnnualRate: (costOnTimeCents / advanceCents) * (365 / termDays),
    dailyLateFeeCents: round(advanceCents * TERMS.lateDailyRate),
  };
}

/** Answers: what happens if the client pays `daysLate` days after the due date. */
export function settle(invoiceUsd: number, termDays: number, daysLate: number): Settlement {
  if (!Number.isInteger(daysLate) || daysLate < 0) throw new Error("invalid_days_late");
  const q = quote(invoiceUsd, termDays);

  const status: Status =
    daysLate === 0 ? "on_time" : daysLate < RECOURSE_DAY_LATE ? "late" : "recourse";
  const chargedLateDays = Math.min(daysLate, LAST_LATE_DAY); // A4, A5
  // Daily fee (rounded to the cent) x days, so "each day costs $X" always multiplies out exactly (A6).
  const lateFeeCents = q.dailyLateFeeCents * chargedLateDays;
  const totalCostCents = q.costOnTimeCents + lateFeeCents;
  const reserveCents = q.invoiceCents - q.advanceCents;

  if (status === "recourse") {
    return {
      ...q,
      daysLate,
      status,
      lateFeeCents,
      totalCostCents,
      remainderCents: 0,
      smeOwesCents: q.advanceCents + totalCostCents, // A5
    };
  }

  const remainderCents = reserveCents - totalCostCents;
  if (remainderCents < 0) throw new Error("negative_remainder"); // cannot happen within TERMS
  return { ...q, daysLate, status, lateFeeCents, totalCostCents, remainderCents, smeOwesCents: 0 };
}

/** Date helpers. Dates are calendar days in local terms, handled as UTC to avoid DST bugs. */
export function addDays(isoDate: string, days: number): string {
  const d = new Date(isoDate + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function daysBetween(fromIso: string, toIso: string): number {
  const a = Date.parse(fromIso + "T00:00:00Z");
  const b = Date.parse(toIso + "T00:00:00Z");
  return Math.round((b - a) / 86_400_000);
}

/** Key dates for the timeline: answers "when is it due" and "when is the cliff". */
export function milestones(approvalIso: string, termDays: number) {
  const dueDay = termDays;
  const lastPayDay = termDays + LAST_LATE_DAY;
  const recourseDay = termDays + RECOURSE_DAY_LATE;
  return {
    // Days counted from approval
    dueDay,
    lastPayDay,
    recourseDay,
    // Calendar dates
    advancePaid: approvalIso,
    dueDate: addDays(approvalIso, dueDay), // client pays; SME receives the remainder
    lastDayClientCanPay: addDays(approvalIso, lastPayDay), // still "late", remainder still paid
    recourseDate: addDays(approvalIso, recourseDay), // SME must cover the balance
  };
}

export type Phase = "active" | "late" | "recourse" | "paid";

export interface Snapshot {
  dayOffset: number; // days since approval on the simulated date
  phase: Phase;
  daysToDue: number; // > 0 before due date, 0 on due date, negative after
  daysPastDue: number; // 0 until the due date has passed
  daysUntilRecourse: number; // days until recourse starts (day 31 past due)
  lateFeeSoFarCents: number;
  costSoFarCents: number;
  /** Remainder the SME would receive if the client paid on the simulated date. */
  remainderIfPaidTodayCents: number;
  /** What it takes to close the advance on the simulated date (advance + costs so far). */
  balanceTodayCents: number;
  /** Set when phase is "paid": the final settlement. */
  settlement?: Settlement;
  paidOnDay?: number;
}

/**
 * Where an invoice stands on a given day. `paidOnDay` is the day (counted from
 * approval) the client paid Ábaco, if it has happened by `dayOffset`.
 */
export function snapshot(
  invoiceUsd: number,
  termDays: number,
  dayOffset: number,
  paidOnDay?: number,
): Snapshot {
  if (!Number.isInteger(dayOffset) || dayOffset < 0) throw new Error("invalid_day");
  const q = quote(invoiceUsd, termDays);
  const daysToDue = termDays - dayOffset;
  const daysPastDue = Math.max(0, -daysToDue);
  const daysUntilRecourse = termDays + RECOURSE_DAY_LATE - dayOffset;

  if (paidOnDay !== undefined && paidOnDay <= dayOffset) {
    const settlement = settle(invoiceUsd, termDays, Math.max(0, paidOnDay - termDays));
    return {
      dayOffset,
      phase: settlement.status === "recourse" ? "recourse" : "paid",
      daysToDue,
      daysPastDue,
      daysUntilRecourse,
      lateFeeSoFarCents: settlement.lateFeeCents,
      costSoFarCents: settlement.totalCostCents,
      remainderIfPaidTodayCents: settlement.remainderCents,
      balanceTodayCents: 0,
      settlement,
      paidOnDay,
    };
  }

  const s = settle(invoiceUsd, termDays, daysPastDue);
  return {
    dayOffset,
    phase: s.status === "on_time" ? "active" : s.status,
    daysToDue,
    daysPastDue,
    daysUntilRecourse,
    lateFeeSoFarCents: s.lateFeeCents,
    costSoFarCents: s.totalCostCents,
    remainderIfPaidTodayCents: s.remainderCents,
    balanceTodayCents: q.advanceCents + s.totalCostCents,
  };
}
