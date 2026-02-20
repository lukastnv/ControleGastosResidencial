import { useEffect, useState } from "react";

interface Categoria {
  id: number;
  descricao: string;
  finalidade: number;
}

export default function Categoria() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [descricao, setDescricao] = useState("");
  const [finalidade, setFinalidade] = useState<number>(0);

  const carregarCategorias = () => {
    fetch("https://localhost:7009/api/Categoria")
      .then((res) => res.json())
      .then((data) => setCategorias(data));
  };

  useEffect(() => {
    carregarCategorias();
  }, []);

  const adicionarCategoria = async () => {
    await fetch("https://localhost:7009/api/Categoria", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ descricao, finalidade }),
    });
    setDescricao("");
    setFinalidade(0);
    carregarCategorias();
  };

  const traduzirFinalidade = (valor: number) => {
    return valor === 0 ? "Despesa" : valor === 1 ? "Receita" : "Ambas";
  };

  return (
    <div className="container">
      <h2>Cadastro de Categorias</h2>

      <div className="card form-card">
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <select value={finalidade} onChange={(e) => setFinalidade(Number(e.target.value))}>
          <option value={0}>Despesa</option>
          <option value={1}>Receita</option>
          <option value={2}>Ambas</option>
        </select>
        <button onClick={adicionarCategoria}>Adicionar</button>
      </div>

      <div className="card">
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Descrição</th>
              <th>Finalidade</th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.descricao}</td>
                <td>{traduzirFinalidade(c.finalidade)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
