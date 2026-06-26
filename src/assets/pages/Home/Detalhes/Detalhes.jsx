import React from "react";
import { useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import pets from "../../data/pets.json";

import styles from "./Detalhes.module.css";

function Detalhes() {
  const { id } = useParams();

  const pet = pets.find((p) => p.id === Number(id));

  if (!pet) {
    return (
      <>
        <Navbar />
        <div className="container">
          <h2>Pet não encontrado</h2>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="container">
        <div className={styles.card}>
          <img src={pet.imagem} alt={pet.nome} />

          <h1>{pet.nome}</h1>
          <p><strong>Espécie:</strong> {pet.especie}</p>
          <p><strong>Raça:</strong> {pet.raca}</p>
          <p><strong>Tutor:</strong> {pet.tutor}</p>

          <h3>Histórico clínico</h3>

          <ul>
            {pet.historico.map((h, i) => (
              <li key={i}>
                {h.data} - {h.descricao}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Detalhes;