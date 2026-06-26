import React from "react";
import styles from "./BarraPesquisa.module.css";

function BarraPesquisa({ onSearch }) {
  return (
    <input
      className={styles.input}
      placeholder="Buscar pet..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default BarraPesquisa;