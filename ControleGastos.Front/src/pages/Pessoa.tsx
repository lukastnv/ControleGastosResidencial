import { useEffect, useState } from "react";

interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export default function Pessoa() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState<number>(0);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const carregarPessoas = () => {
    fetch("https://localhost:7009/api/Pessoa")
      .then((res) => res.json())
      .then((data) => setPessoas(data))
      .catch(console.error);
  };

  useEffect(() => {
    carregarPessoas();
  }, []);

  const salvarPessoa = async () => {
    if (editandoId === null) {
      await fetch("https://localhost:7009/api/Pessoa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, idade }),
      });
    } else {
      await fetch(`https://localhost:7009/api/Pessoa/${editandoId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editandoId, nome, idade }),
      });
    }
    limparFormulario();
    carregarPessoas();
  };

  const excluirPessoa = async (id: number) => {
    await fetch(`https://localhost:7009/api/Pessoa/${id}`, { method: "DELETE" });
    carregarPessoas();
  };

  const editarPessoa = (p: Pessoa) => {
    setNome(p.nome);
    setIdade(p.idade);
    setEditandoId(p.id);
  };

  const limparFormulario = () => {
    setNome("");
    setIdade(0);
    setEditandoId(null);
  };

  return (
    <div className="container">
      <h2>Cadastro de Pessoas</h2>

      <div className="card form-card">
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="number"
          placeholder="Idade"
          value={idade}
          onChange={(e) => setIdade(Number(e.target.value))}
        />
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={salvarPessoa}>
            {editandoId === null ? "Adicionar" : "Salvar"}
          </button>
          {editandoId !== null && <button onClick={limparFormulario}>Cancelar</button>}
        </div>
      </div>

      <div className="card">
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Nome</th>
              <th>Idade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {pessoas.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.nome}</td>
                <td>{p.idade}</td>
                <td>
                  <button onClick={() => editarPessoa(p)}>Editar</button>{" "}
                  <button onClick={() => excluirPessoa(p.id)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
