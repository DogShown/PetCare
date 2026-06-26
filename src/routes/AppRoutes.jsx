import React from "react";
import AppRoutes from "./routes/AppRoutes.js";

// Páginas (serão criadas na Etapa 3)
import Home from "../assets/pages/Home/Home.jsx";
import Sobre from "../pages/Sobre/Sobre";
import Pacientes from "../pages/Pacientes/Pacientes";
import Servicos from "../pages/Servicos/Servicos";
import Contato from "../pages/Contato/Contato";
import Detalhes from "../pages/Detalhes/Detalhes";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/pacientes" element={<Pacientes />} />
      <Route path="/servicos" element={<Servicos />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/detalhes/:id" element={<Detalhes />} />
    </Routes>
  );
}

export default AppRoutes;