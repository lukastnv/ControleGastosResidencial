import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Home() {
  const [totalPessoas, setTotalPessoas] = useState(0);
  const [totalCategorias, setTotalCategorias] = useState(0);
  const [totalTransacoes, setTotalTransacoes] = useState(0);

  useEffect(() => {
    // Buscar total de Pessoas
    api.get("/Pessoa")
      .then(res => setTotalPessoas(res.data.length))
      .catch(console.error);

    // Buscar total de Categorias
    api.get("/Categoria")
      .then(res => setTotalCategorias(res.data.length))
      .catch(console.error);

    // Buscar total de Transações
    api.get("/Transacao")
      .then(res => setTotalTransacoes(res.data.length))
      .catch(console.error);
  }, []);

  return (
    <div className="container">
      <h2>Bem-vindo ao Controle de Gastos</h2>
      <p>Resumo rápido do seu sistema</p>

      <div className="grid-2">
        <div className="card">
          <h3>Pessoas</h3>
          <p>Total cadastradas: <strong>{totalPessoas}</strong></p>
        </div>

        <div className="card">
          <h3>Categorias</h3>
          <p>Total cadastradas: <strong>{totalCategorias}</strong></p>
        </div>

        <div className="card">
          <h3>Transações</h3>
          <p>Total cadastradas: <strong>{totalTransacoes}</strong></p>
        </div>
      </div>
    </div>
  );
}
