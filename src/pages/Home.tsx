import { Link } from "react-router-dom";

const stages = [
  {
    to: "/simulador",
    step: "1",
    title: "Antes de registrarte",
    body: "Entiende cuánto recibes hoy, cuánto cuesta y qué pasa si tu cliente paga tarde.",
  },
  {
    to: "/solicitud",
    step: "2",
    title: "Al adelantar una factura",
    body: "El desglose completo de esta factura antes de confirmar.",
  },
  {
    to: "/factura/INV-1042",
    step: "3",
    title: "Mientras esperas el pago",
    body: "Estado, próximas fechas y qué pasa si se atrasa, siempre visible.",
  },
];

export default function Home() {
  return (
    <section className="hero">
      <h1>
        <span className="accent">Sin sorpresas</span> en cada etapa de tu adelanto
      </h1>
      <p className="lead">
        Las consultas a soporte son un síntoma: el cliente no sabe qué esperar de su dinero. Este
        prototipo acompaña al cliente en todo el recorrido, con un solo motor de cálculo.
      </p>
      <div className="stage-grid">
        {stages.map((s) => (
          <Link key={s.to} to={s.to} className="card stage-card">
            <span className="stage-step">{s.step}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
