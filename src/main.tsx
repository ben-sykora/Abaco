import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles/abaco-tokens.css";
import "./styles/app.css";
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Simulador from "./pages/Simulador.tsx";
import Placeholder from "./pages/Placeholder.tsx";
import Factura from "./pages/Factura.tsx";
import Solicitud from "./pages/Solicitud.tsx";
import Agente from "./pages/Agente.tsx";
import Supuestos from "./pages/Supuestos.tsx";
import Presentacion from "./pages/Presentacion.tsx";
import { LangProvider } from "./i18n.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <LangProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="simulador" element={<Simulador />} />
          <Route path="solicitud" element={<Solicitud />} />
          <Route path="factura/:id" element={<Factura />} />
          <Route path="agente" element={<Agente />} />
          <Route path="supuestos" element={<Supuestos />} />
          <Route path="presentacion" element={<Presentacion />} />
          <Route path="caso" element={<Navigate to="/supuestos" replace />} />
          <Route path="*" element={<Placeholder titleKey="ph.notFound" />} />
        </Route>
      </Routes>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>,
);
