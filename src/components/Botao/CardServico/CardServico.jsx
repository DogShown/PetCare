import React from "react";
import styles from "./CardServico.module.css";

function CardServico({ servico }) {
  return (
    <div className={styles.card}>
      <img src={servico.imagem} alt={servico.nome} />
      <h3>{servico.nome}</h3>
      <p>{servico.descricao}</p>
      <span>R$ {servico.preco}</span>
    </div>
  );
}

export default CardServico;