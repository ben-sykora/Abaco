const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Consistent USD formatting. The whole page is, so no per-span marker is needed. */
export default function Money({ cents }: { cents: number }) {
  return (
    <span className="money">
      {fmt.format(cents / 100)}
    </span>
  );
}
