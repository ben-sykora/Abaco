const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Money is never translated by the browser (avoids the NaN bug on the live site). */
export default function Money({ cents }: { cents: number }) {
  return (
    <span className="money" translate="no">
      {fmt.format(cents / 100)}
    </span>
  );
}
