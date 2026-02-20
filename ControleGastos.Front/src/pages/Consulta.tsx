import { useEffect, useState } from "react";

interface PessoaTotais {
  pessoaId: number;
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

interface CategoriaTotais {
  categoriaId: number;
  descricao: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export default function Consulta() {
  const [pessoas, setPessoas] = useState<PessoaTotais[]>([]);
  const [categorias, setCategorias] = useState<CategoriaTotais[]>([]);
  const [totalPessoa, setTotalPessoa] = useState<any>(null);
  const [totalCategoria, setTotalCategoria] = useState<any>(null);

  useEffect(() => {
    fetch("https://localhost:7009/api/Pessoa/totais")
      .then(res => res.json())
      .then(data => {
        setPessoas(data.pessoas);
        setTotalPessoa(data);
      });

    fetch("https://localhost:7009/api/Categoria/totais")
      .then(res => res.json())
      .then(data => {
        setCategorias(data.categorias);
        setTotalCategoria(data);
      });
  }, []);

  return (
    <div className="container">
      <h2>Consultas Financeiras</h2>

      <div className="grid-2">

        {/* PESSOAS */}
        <div className="card">
          <h3>Totais por Pessoa</h3>
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Receitas</th>
                <th>Despesas</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {pessoas.map(p => (
                <tr key={p.pessoaId}>
                  <td>{p.nome}</td>
                  <td>{p.totalReceitas}</td>
                  <td>{p.totalDespesas}</td>
                  <td>{p.saldo}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalPessoa && (
            <div className="total-box">
              Receita: {totalPessoa.totalGeralReceitas} | 
              Despesa: {totalPessoa.totalGeralDespesas} | 
              Saldo: {totalPessoa.saldoGeral}
            </div>
          )}
        </div>

        {/* CATEGORIAS */}
        <div className="card">
          <h3>Totais por Categoria</h3>
          <table>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Receitas</th>
                <th>Despesas</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {categorias.map(c => (
                <tr key={c.categoriaId}>
                  <td>{c.descricao}</td>
                  <td>{c.totalReceitas}</td>
                  <td>{c.totalDespesas}</td>
                  <td>{c.saldo}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalCategoria && (
            <div className="total-box">
              Receita: {totalCategoria.totalGeralReceitas} | 
              Despesa: {totalCategoria.totalGeralDespesas} | 
              Saldo: {totalCategoria.saldoGeral}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
