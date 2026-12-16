import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/abaco-tokens.css";
import "./styles/app.css";
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Simulador from "./pages/Simulador.tsx";
import Placeholder from "./pages/Placeholder.tsx";
import Factura from "./pages/Factura.tsx";
import Solicitud from "./pages/Solicitud.tsx";
import Agente from "./pages/Agente.tsx";
import Caso from "./pages/Caso.tsx";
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
          <Route path="caso" element={<Caso />} />
          <Route path="*" element={<Placeholder titleKey="ph.notFound" />} />
        </Route>
      </Routes>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>,
);
