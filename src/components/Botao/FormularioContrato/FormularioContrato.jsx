import React, { useState } from "react";
import styles from "./FormularioContato.module.css";

function FormularioContato() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    mensagem: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.nome || !form.email || !form.mensagem) {
      alert("Preencha todos os campos!");
      return;
    }

    alert("Mensagem enviada com sucesso!");
    setForm({ nome: "", email: "", mensagem: "" });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        name="nome"
        placeholder="Nome"
        value={form.nome}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <textarea
        name="mensagem"
        placeholder="Mensagem"
        value={form.mensagem}
        onChange={handleChange}
      />

      <button type="submit">Enviar</button>
    </form>
  );
}

export default FormularioContato;