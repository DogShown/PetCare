import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function Sobre() {
  return (
    <>
      <Navbar />

      <section className="container">
        <h1>Sobre a PetCare</h1>

        <p>
          A PetCare nasceu com o objetivo de oferecer atendimento veterinário moderno,
          tecnológico e humanizado. Nosso foco é o bem-estar animal e a confiança dos tutores.
        </p>
      </section>

      <Footer />
    </>
  );
}

export default Sobre;