import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h2 className={styles.logo}>PetCare</h2>

      <ul className={styles.links}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/pacientes">Pacientes</Link></li>
        <li><Link to="/servicos">Serviços</Link></li>
        <li><Link to="/sobre">Sobre</Link></li>
        <li><Link to="/contato">Contato</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;