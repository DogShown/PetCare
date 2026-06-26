import React from "react";
import styles from "./CardPet.module.css";
import { Link } from "react-router-dom";

function CardPet({ pet }) {
  return (
    <div className={styles.card}>
      <img src={pet.imagem} alt={pet.nome} />
      <h3>{pet.nome}</h3>
      <p>{pet.especie} - {pet.raca}</p>

      <Link to={`/detalhes/${pet.id}`} className={styles.link}>
        Ver detalhes
      </Link>
    </div>
  );
}

export default CardPet;