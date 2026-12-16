import { useMemo } from "react";
import { quote, settle, TERMS } from "../lib/pricing.ts";
import { useLang } from "../i18n.tsx";
import Money from "./Money.tsx";

/** Cost breakdown for an invoice, paid on time. Shared by the calculator and the request flow. */
export function Breakdown({ amount, term }: { amount: number; term: number }) {
  const { t } = useLang();
  const q = useMemo(() => quote(amount, term), [amount, term]);
  return (
    <dl className="breakdown">
      <div><dt>{t("sim.interest")} ({term} {t("sim.days")})</dt><dd><Money cents={q.interestCents} /></dd></div>
      <div><dt>{t("sim.fee")}</dt><dd><Money cents={q.feeCents} /></dd></div>
      <div className="total"><dt>{t("sim.cost")}</dt><dd><Money cents={q.costOnTimeCents} /></dd></div>
      <div><dt>{t("sim.remainder")}</dt><dd><Money cents={q.remainderOnTimeCents} /></dd></div>
      <div className="total"><dt>{t("sim.total")}</dt><dd><Money cents={q.totalReceivedOnTimeCents} /></dd></div>
    </dl>
  );
}

/** "What if your client pays late?" table: 0, 10, 20, 30 and 31+ days. */
export function LateTable({ amount, term }: { amount: number; term: number }) {
  const { t } = useLang();
  const q = useMemo(() => quote(amount, term), [amount, term]);
  const rows = useMemo(() => [0, 10, 20, 30, 31].map((d) => settle(amount, term, d)), [amount, term]);
  const dailyLateCents = Math.round(q.advanceCents * TERMS.lateDailyRate);
  return (
    <>
      <h3>{t("sim.lateTitle")}</h3>
      <p className="small daily">
        {t("sim.perDayA")} <strong><Money cents={dailyLateCents} /></strong> {t("sim.perDayB")}
      </p>
      <table className="late-table">
        <thead>
          <tr>
            <th>{t("sim.colDays")}</th>
            <th className="col-fee">{t("sim.colFee")}</th>
            <th>{t("sim.colCost")}</th>
            <th>{t("sim.colReceive")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.daysLate} className={s.status}>
              <td>
                {s.status === "on_time"
                  ? t("sim.onTime")
                  : s.status === "recourse"
                    ? `${TERMS.graceDays + 1}+`
                    : s.daysLate}
                <span className="fee-inline">
                  {t("sim.colFee")}: <Money cents={s.lateFeeCents} />
                </span>
              </td>
              <td className="col-fee"><Money cents={s.lateFeeCents} /></td>
              <td><Money cents={s.totalCostCents} /></td>
              <td>
                {s.status === "recourse" ? (
                  <><span className="owe-label">{t("sim.youOwe")}</span><Money cents={s.smeOwesCents} /></>
                ) : (
                  <Money cents={s.remainderCents} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small muted recourse-note">{t("sim.recourseNote")}</p>
    </>
  );
}
