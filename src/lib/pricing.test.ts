// Run: node --test src/lib/pricing.test.ts
// Expected values are computed by hand from the case terms, not by the engine.
import { test } from "node:test";
import assert from "node:assert/strict";
import { quote, settle, milestones, daysBetween, validate } from "./pricing.ts";

const usd = (c: number) => c / 100;

test("$10,000 at 30 days", () => {
  const q = quote(10_000, 30);
  assert.equal(usd(q.advanceCents), 8_500);
  assert.equal(usd(q.feeCents), 100);
  assert.equal(usd(q.interestCents), 212.5); // 8,500 x 2.5% x 1
  assert.equal(usd(q.costOnTimeCents), 312.5);
  assert.equal(usd(q.remainderOnTimeCents), 1_187.5); // 1,500 - 312.50
  assert.equal(usd(q.totalReceivedOnTimeCents), 9_687.5);
});

test("$10,000 at 45 days (partial month)", () => {
  const q = quote(10_000, 45);
  assert.equal(usd(q.interestCents), 318.75); // 8,500 x 2.5% x 1.5
  assert.equal(usd(q.remainderOnTimeCents), 1_081.25);
});

test("$10,000 at 60 days", () => {
  const q = quote(10_000, 60);
  assert.equal(usd(q.interestCents), 425);
  assert.equal(usd(q.costOnTimeCents), 525);
  assert.equal(usd(q.remainderOnTimeCents), 975);
});

test("$10,000 at 120 days (longest term)", () => {
  const q = quote(10_000, 120);
  assert.equal(usd(q.interestCents), 850);
  assert.equal(usd(q.costOnTimeCents), 950);
  assert.equal(usd(q.remainderOnTimeCents), 550);
});

test("odd amount and term, rounding to cents", () => {
  const q = quote(12_345.67, 37);
  assert.equal(usd(q.advanceCents), 10_493.82); // 10,493.8195
  assert.equal(usd(q.feeCents), 123.46); // 123.4567
  assert.equal(usd(q.interestCents), 323.56); // 10,493.82 x 2.5% x 37/30 = 323.55945
  assert.equal(usd(q.remainderOnTimeCents), 1_404.83); // 1,851.85 - 123.46 - 323.56
});

test("client pays 10 days late", () => {
  const s = settle(10_000, 60, 10);
  assert.equal(s.status, "late");
  assert.equal(usd(s.lateFeeCents), 85); // 8,500 x 0.1% x 10
  assert.equal(usd(s.totalCostCents), 610);
  assert.equal(usd(s.remainderCents), 890);
  assert.equal(s.smeOwesCents, 0);
});

test("client pays 29 days late", () => {
  const s = settle(10_000, 60, 29);
  assert.equal(s.status, "late");
  assert.equal(usd(s.lateFeeCents), 246.5);
  assert.equal(usd(s.remainderCents), 728.5);
});

test("30 days late is still a normal late payment ('after 30 days' = day 31)", () => {
  const s = settle(10_000, 60, 30);
  assert.equal(s.status, "late");
  assert.equal(usd(s.lateFeeCents), 255);
  assert.equal(usd(s.totalCostCents), 780);
  assert.equal(usd(s.remainderCents), 720); // 1,500 - 780
  assert.equal(s.smeOwesCents, 0);
});

test("31 days late triggers recourse", () => {
  const s = settle(10_000, 60, 31);
  assert.equal(s.status, "recourse");
  assert.equal(usd(s.lateFeeCents), 255);
  assert.equal(usd(s.totalCostCents), 780);
  assert.equal(s.remainderCents, 0);
  assert.equal(usd(s.smeOwesCents), 9_280); // 8,500 + 780
});

test("late fees stop at day 30 (A5)", () => {
  assert.equal(settle(10_000, 60, 45).lateFeeCents, settle(10_000, 60, 30).lateFeeCents);
  assert.equal(usd(settle(10_000, 60, 45).smeOwesCents), 9_280);
});

test("worst case before recourse still leaves a positive remainder", () => {
  const s = settle(10_000, 120, 30);
  assert.equal(usd(s.totalCostCents), 1_205); // 950 + 255
  assert.equal(usd(s.remainderCents), 295);
});

test("invariant: advance + remainder + cost = invoice, remainder >= 0", () => {
  for (let i = 0; i < 20_000; i++) {
    const amount = Math.round((500 + Math.random() * 499_500) * 100) / 100;
    const term = 30 + Math.floor(Math.random() * 91);
    const late = Math.floor(Math.random() * 31); // 0..30, all before recourse
    const s = settle(amount, term, late);
    assert.equal(s.advanceCents + s.remainderCents + s.totalCostCents, s.invoiceCents);
    assert.ok(s.remainderCents >= 0);
  }
});

test("term validation", () => {
  assert.equal(validate(10_000, 29), "term_out_of_range");
  assert.equal(validate(10_000, 121), "term_out_of_range");
  assert.equal(validate(0, 60), "invalid_amount");
  assert.equal(validate(10_000, 60), null);
  assert.throws(() => quote(10_000, 15));
});

test("milestones across a month and year boundary", () => {
  const m = milestones("2026-12-15", 60);
  assert.equal(m.dueDate, "2027-02-13");
  assert.equal(m.lastDayClientCanPay, "2027-03-15");
  assert.equal(m.recourseDate, "2027-03-16");
  assert.equal(daysBetween("2026-12-15", m.dueDate), 60);
});

test("milestones across a leap day", () => {
  assert.equal(milestones("2028-02-01", 30).dueDate, "2028-03-02");
});

import { snapshot } from "./pricing.ts";

test("snapshot: day 20 of a 60-day advance", () => {
  const s = snapshot(10_000, 60, 20);
  assert.equal(s.phase, "active");
  assert.equal(s.daysToDue, 40);
  assert.equal(s.daysUntilRecourse, 71); // recourse starts day 91
  assert.equal(usd(s.costSoFarCents), 525); // interest is fixed to the due date (A3)
  assert.equal(usd(s.remainderIfPaidTodayCents), 975);
  assert.equal(usd(s.balanceTodayCents), 9_025);
});

test("snapshot: on the due date", () => {
  const s = snapshot(10_000, 60, 60);
  assert.equal(s.phase, "active");
  assert.equal(s.daysToDue, 0);
  assert.equal(s.lateFeeSoFarCents, 0);
});

test("snapshot: 12 days past due", () => {
  const s = snapshot(10_000, 60, 72);
  assert.equal(s.phase, "late");
  assert.equal(s.daysPastDue, 12);
  assert.equal(usd(s.lateFeeSoFarCents), 102); // 8,500 x 0.1% x 12
  assert.equal(usd(s.remainderIfPaidTodayCents), 873); // 1,500 - 525 - 102
  assert.equal(usd(s.balanceTodayCents), 9_127);
  assert.equal(s.daysUntilRecourse, 19);
});

test("snapshot: day 30 past due is the last late day, day 31 is recourse", () => {
  assert.equal(snapshot(10_000, 60, 90).phase, "late");
  assert.equal(snapshot(10_000, 60, 90).daysUntilRecourse, 1);
  const r = snapshot(10_000, 60, 91);
  assert.equal(r.phase, "recourse");
  assert.equal(usd(r.balanceTodayCents), 9_280);
  assert.equal(r.remainderIfPaidTodayCents, 0);
});

test("snapshot: paid early, then later dates show the final settlement", () => {
  const before = snapshot(10_000, 60, 50, 55);
  assert.equal(before.phase, "active");
  const after = snapshot(10_000, 60, 70, 55);
  assert.equal(after.phase, "paid");
  assert.equal(usd(after.settlement!.remainderCents), 975); // early payment: same cost (A3)
});

test("snapshot: paid 8 days late", () => {
  const s = snapshot(10_000, 60, 80, 68);
  assert.equal(s.phase, "paid");
  assert.equal(usd(s.lateFeeSoFarCents), 68);
  assert.equal(usd(s.settlement!.remainderCents), 907);
});

import { LAST_LATE_DAY, RECOURSE_DAY_LATE } from "./pricing.ts";

test("day rules: last late day 30, recourse from day 31", () => {
  assert.equal(LAST_LATE_DAY, 30);
  assert.equal(RECOURSE_DAY_LATE, 31);
  assert.equal(settle(10_000, 60, LAST_LATE_DAY).status, "late");
  assert.equal(settle(10_000, 60, RECOURSE_DAY_LATE).status, "recourse");
});

test("daily late fee comes from the engine", () => {
  assert.equal(usd(quote(10_000, 60).dailyLateFeeCents), 8.5); // 8,500 x 0.1%
  assert.equal(usd(quote(8_000, 45).dailyLateFeeCents), 6.8);
  assert.equal(usd(quote(12_345.67, 37).dailyLateFeeCents), 10.49); // 10,493.82 x 0.1% = 10.494
  // 10 days of the daily fee equals the late fee the engine charges for 10 days
  const q = quote(10_000, 60);
  assert.equal(q.dailyLateFeeCents * 10, settle(10_000, 60, 10).lateFeeCents);
});

test("milestones give day offsets that agree with snapshot()", () => {
  const m = milestones("2026-12-15", 60);
  assert.deepEqual([m.dueDay, m.lastPayDay, m.recourseDay], [60, 90, 91]);
  assert.equal(snapshot(10_000, 60, m.dueDay).phase, "active");
  assert.equal(snapshot(10_000, 60, m.lastPayDay).phase, "late");
  assert.equal(snapshot(10_000, 60, m.recourseDay).phase, "recourse");
  assert.equal(snapshot(10_000, 60, 20).daysUntilRecourse, m.recourseDay - 20);
});

test("late fee is exactly the daily fee times the days late, even on odd amounts (A6)", () => {
  const q = quote(12_345.67, 37);
  for (const d of [1, 7, 10, 29, 30]) {
    assert.equal(settle(12_345.67, 37, d).lateFeeCents, q.dailyLateFeeCents * d);
  }
  assert.equal(usd(settle(12_345.67, 37, 10).lateFeeCents), 104.9);
});
