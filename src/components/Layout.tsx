import { Link, NavLink, Outlet } from "react-router-dom";

const nav = [
  { to: "/simulador", label: "Simulador" },
  { to: "/solicitud", label: "Solicitud" },
  { to: "/factura/INV-1042", label: "Mi factura" },
  { to: "/agente", label: "Agentes" },
  { to: "/caso", label: "El caso" },
];

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="wordmark" aria-label="Inicio">
            <span translate="no">ābaco</span>
            <span className="badge">Prototipo</span>
          </Link>
          <nav className="main-nav">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to}>
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          Prototipo creado por Ben Sykora como parte de un proceso de entrevista. No está afiliado a
          Ábaco ni es una oferta de financiamiento. Datos y condiciones ficticios del caso.
          <br />
          Prototype by Ben Sykora for an interview case. Not affiliated with Ábaco. Fictitious terms.
        </div>
      </footer>
    </>
  );
}
