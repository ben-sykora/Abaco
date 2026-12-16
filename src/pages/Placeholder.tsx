import { useLang, type Key } from "../i18n.tsx";

export default function Placeholder({ titleKey }: { titleKey: Key }) {
  const { t } = useLang();
  return (
    <section className="page">
      <h1>{t(titleKey)}</h1>
      <p className="muted">{t("ph.building")}</p>
    </section>
  );
}
