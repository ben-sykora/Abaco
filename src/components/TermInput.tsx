import { useEffect, useState } from "react";

/**
 * Term in days. Lets the user type freely (e.g. "4" on the way to "45")
 * and only commits values inside [min, max]. Out-of-range input is clamped
 * when the field loses focus.
 */
export default function TermInput({
  id,
  value,
  min,
  max,
  onChange,
  rangeHint,
}: {
  id: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  rangeHint: string;
}) {
  const [draft, setDraft] = useState(String(value));

  // Follow external changes (preset buttons).
  useEffect(() => setDraft(String(value)), [value]);

  const n = Number(draft);
  const inRange = draft !== "" && Number.isInteger(n) && n >= min && n <= max;

  const commit = () => {
    const clamped = Math.min(max, Math.max(min, Math.round(Number(draft) || value)));
    setDraft(String(clamped));
    onChange(clamped);
  };

  return (
    <>
      <input
        id={id}
        className={"input" + (inRange ? "" : " invalid")}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        value={draft}
        onChange={(e) => {
          const v = e.target.value.replace(/\D/g, "").slice(0, 3);
          setDraft(v);
          const num = Number(v);
          if (v !== "" && num >= min && num <= max) onChange(num);
        }}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
        }}
      />
      {!inRange && <p className="field-hint">{rangeHint}</p>}
    </>
  );
}
