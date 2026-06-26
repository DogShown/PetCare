import React from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import FormularioContato from "../../components/FormularioContato/FormularioContato";

import styles from "./Contato.module.css";

function Contato() {
  return (
    <>
      <Navbar />

      <section className="container">
        <h1>Contato</h1>

        <div className={styles.box}>
          <FormularioContato />
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contato;