import React from "react";
import styles from "./FiltroEspecie.module.css";

function FiltroEspecie({ onChange }) {
  return (
    <select className={styles.filtro} onChange={(e) => onChange(e.target.value)}>
      <option value="">Todas espécies</option>
      <option value="Cachorro">Cachorro</option>
      <option value="Gato">Gato</option>
    </select>
  );
}

export default FiltroEspecie;