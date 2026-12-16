import { Link } from "react-router-dom";
import { ASSUMPTIONS_CONTENT } from "../content/supuestos.ts";
import { useLang } from "../i18n.tsx";

/** Small ⓘ next to a number that depends on an assumption. Links to its card on /supuestos. */
export default function Assume({ id }: { id: string }) {
  const { lang } = useLang();
  const a = ASSUMPTIONS_CONTENT[lang].items.find((x) => x.id === id);
  if (!a) return null;
  return (
    <Link
      to={`/supuestos#${id}`}
      className="assume"
      title={`${id}: ${a.title}`}
      aria-label={`${id}: ${a.title}`}
      onClick={(e) => e.stopPropagation()}
    >
      ⓘ
    </Link>
  );
}
