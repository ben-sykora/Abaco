import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/abaco-tokens.css";
import "./styles/app.css";
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import Simulador from "./pages/Simulador.tsx";
import Placeholder from "./pages/Placeholder.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="simulador" element={<Simulador />} />
          <Route path="solicitud" element={<Placeholder title="Solicitud de adelanto" />} />
          <Route path="factura/:id" element={<Placeholder title="Mi factura" />} />
          <Route path="agente" element={<Placeholder title="Generador de enlaces para agentes" />} />
          <Route path="caso" element={<Placeholder title="El caso" />} />
          <Route path="*" element={<Placeholder title="Página no encontrada" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
