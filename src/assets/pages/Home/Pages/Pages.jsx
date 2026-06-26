import React, { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import CardPet from "../../components/CardPet/CardPet";
import BarraPesquisa from "../../components/BarraPesquisa/BarraPesquisa";
import FiltroEspecie from "../../components/FiltroEspecie/FiltroEspecie";

import petsData from "../../data/pets.json";

import styles from "./Pacientes.module.css";

function Pacientes() {
  const [search, setSearch] = useState("");
  const [filtro, setFiltro] = useState("");

  const filtrados = petsData.filter((pet) => {
    const matchNome = pet.nome.toLowerCase().includes(search.toLowerCase());
    const matchEspecie = filtro ? pet.especie === filtro : true;
    return matchNome && matchEspecie;
  });

  return (
    <>
      <Navbar />

      <section className="container">
        <h1>Pacientes</h1>

        <div className={styles.filtros}>
          <BarraPesquisa onSearch={setSearch} />
          <FiltroEspecie onChange={setFiltro} />
        </div>

        <div className={styles.grid}>
          {filtrados.map((pet) => (
            <CardPet key={pet.id} pet={pet} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Pacientes;