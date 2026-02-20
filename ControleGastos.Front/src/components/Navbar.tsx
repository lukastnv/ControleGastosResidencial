import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <div className="navbar">
      <h1>Controle de Gastos</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/pessoa">Pessoa</Link>
        <Link to="/categoria">Categoria</Link>
        <Link to="/transacao">Transação</Link>
        <Link to="/consulta">Consulta</Link>
      </div>
    </div>
  );
}
