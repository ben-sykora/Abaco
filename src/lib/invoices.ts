/**
 * Mock invoices for the prototype. Dates are relative to the real today, so
 * the demo always shows one invoice at each stage whenever it is opened.
 * Names are invented.
 */
import { addDays } from "./pricing.ts";

export interface MockInvoice {
  id: string;
  client: string; // the SME's customer, who pays Ábaco
  amount: number;
  termDays: number;
  approvedDaysAgo: number;
  paidOnDay?: number; // day (from approval) the client paid us, if it has
}

export const SME_NAME = "Distribuidora La Ceiba";

export const INVOICES: MockInvoice[] = [
  { id: "INV-1042", client: "Supermercados El Roble", amount: 10_000, termDays: 60, approvedDaysAgo: 20 },
  { id: "INV-1043", client: "Constructora Volcán", amount: 25_000, termDays: 90, approvedDaysAgo: 86 },
  { id: "INV-1044", client: "Hotel Brisas del Pacífico", amount: 8_000, termDays: 45, approvedDaysAgo: 57 },
  { id: "INV-1045", client: "Farmacias San Lucas", amount: 40_000, termDays: 30, approvedDaysAgo: 57 },
  { id: "INV-1046", client: "Café Montecristo", amount: 15_000, termDays: 60, approvedDaysAgo: 75, paidOnDay: 58 },
];

export function todayIso(): string {
  const d = new Date();
  // Local calendar date, not UTC, so "today" matches the user's clock.
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function approvalDate(inv: MockInvoice): string {
  return addDays(todayIso(), -inv.approvedDaysAgo);
}
