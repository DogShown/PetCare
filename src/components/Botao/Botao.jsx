import React from "react";
import styles from "./Botao.module.css";

function Botao({ texto, onClick, tipo = "primary" }) {
  return (
    <button className={`${styles.botao} ${styles[tipo]}`} onClick={onClick}>
      {texto}
    </button>
  );
}

export default Botao;