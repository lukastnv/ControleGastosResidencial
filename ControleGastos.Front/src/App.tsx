import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import Pessoa from "./pages/Pessoa";
import Categoria from "./pages/Categoria";
import Transacao from "./pages/Transacao";
import Consulta from "./pages/Consulta";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pessoa" element={<Pessoa />} />
        <Route path="/categoria" element={<Categoria />} />
        <Route path="/transacao" element={<Transacao />} />
        <Route path="/consulta" element={<Consulta />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
