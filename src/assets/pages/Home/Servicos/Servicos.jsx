import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import CardServico from "../../components/CardServico/CardServico";

import servicos from "../../data/servicos.json";

import styles from "./Servicos.module.css";

function Servicos() {
  return (
    <>
      <Navbar />

      <section className="container">
        <h1>Serviços</h1>

        <div className={styles.grid}>
          {servicos.map((s) => (
            <CardServico key={s.id} servico={s} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Servicos;