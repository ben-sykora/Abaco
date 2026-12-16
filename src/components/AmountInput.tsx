import { useLayoutEffect, useRef } from "react";

const fmt = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const MAX = 10_000_000;

/**
 * Whole-dollar amount with thousands separators ("12,346").
 * Keeps the caret in place while the separators are re-inserted.
 */
export default function AmountInput({
  id,
  value,
  onChange,
}: {
  id: string;
  value: number;
  onChange: (n: number) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const digitsBeforeCaret = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || digitsBeforeCaret.current === null) return;
    // Put the caret after the same number of digits as before formatting.
    let seen = 0;
    let pos = 0;
    while (pos < el.value.length && seen < digitsBeforeCaret.current) {
      if (/\d/.test(el.value[pos])) seen++;
      pos++;
    }
    el.setSelectionRange(pos, pos);
    digitsBeforeCaret.current = null;
  });

  return (
    <div className="amount-input">
      <span className="prefix">$</span>
      <input
        ref={ref}
        id={id}
        className="input"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={value ? fmt.format(value) : ""}
        onChange={(e) => {
          const raw = e.target.value;
          const caret = e.target.selectionStart ?? raw.length;
          digitsBeforeCaret.current = raw.slice(0, caret).replace(/\D/g, "").length;
          const digits = raw.replace(/\D/g, "").slice(0, 8);
          onChange(Math.min(MAX, Number(digits) || 0));
        }}
      />
    </div>
  );
}
