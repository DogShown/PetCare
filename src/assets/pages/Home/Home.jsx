import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import styles from "./Home.module.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className={styles.hero}>
        <div className="container">
          <h1>Bem-vindo ao PetCare 🐾</h1>
          <p>
            Cuidado completo, carinho e tecnologia para a saúde do seu pet.
          </p>
        </div>
      </section>

      <section className="container">
        <h2>Sobre a clínica</h2>
        <p>
          A PetCare é uma clínica veterinária moderna, focada em atendimento humanizado,
          diagnósticos precisos e bem-estar animal.
        </p>
      </section>

      <Footer />
    </>
  );
}

export default Home;