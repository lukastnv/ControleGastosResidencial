import { useEffect, useState } from "react";

interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: string;
  pessoa: string;
  categoria: string;
}

interface Pessoa {
  id: number;
  nome: string;
}

interface Categoria {
  id: number;
  descricao: string;
  finalidade: number;
}

export default function Transacao() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState(0);
  const [tipo, setTipo] = useState(0);
  const [pessoaId, setPessoaId] = useState(0);
  const [categoriaId, setCategoriaId] = useState(0);

  useEffect(() => {
    fetch("https://localhost:7009/api/Transacao").then(res => res.json()).then(setTransacoes);
    fetch("https://localhost:7009/api/Pessoa").then(res => res.json()).then(setPessoas);
    fetch("https://localhost:7009/api/Categoria").then(res => res.json()).then(setCategorias);
  }, []);

  const cadastrarTransacao = () => {
    const novaTransacao = { descricao, valor, tipo, pessoaId, categoriaId };
    fetch("https://localhost:7009/api/Transacao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaTransacao),
    })
      .then((res) => {
        if (!res.ok) return res.text().then((t) => { throw new Error(t); });
        return res.json();
      })
      .then(() => {
        setDescricao("");
        setValor(0);
        setTipo(0);
        setPessoaId(0);
        setCategoriaId(0);
        fetch("https://localhost:7009/api/Transacao").then(r => r.json()).then(setTransacoes);
      })
      .catch((err) => alert(err.message));

  };

  return (
    <div className="container">
      <h2>Cadastro de Transações</h2>

      <div className="card form-card">
        <input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        <input type="number" placeholder="Valor" value={valor} onChange={(e) => setValor(Number(e.target.value))} />
        <select value={tipo} onChange={(e) => setTipo(Number(e.target.value))}>
          <option value={0}>Despesa</option>
          <option value={1}>Receita</option>
        </select>
        <select value={pessoaId} onChange={(e) => setPessoaId(Number(e.target.value))}>
          <option value={0}>Selecione Pessoa</option>
          {pessoas.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
        </select>
        <select value={categoriaId} onChange={(e) => setCategoriaId(Number(e.target.value))}>
          <option value={0}>Selecione Categoria</option>
          {categorias.map(c => <option key={c.id} value={c.id}>{c.descricao}</option>)}
        </select>
        <button onClick={cadastrarTransacao}>Cadastrar</button>
      </div>

      <div className="card">
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Id</th>
              <th>Descrição</th>
              <th>Valor</th>
              <th>Tipo</th>
              <th>Pessoa</th>
              <th>Categoria</th>
            </tr>
          </thead>
          <tbody>
            {transacoes.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.descricao}</td>
                <td>{t.valor}</td>
                <td>{t.tipo}</td>
                <td>{t.pessoa}</td>
                <td>{t.categoria}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
