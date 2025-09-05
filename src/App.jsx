import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Calculadora from "./pages/Calculadora";

export default function App() {
  return (
    <div>
      <h1>🚀 Aplicación con Rutas</h1>
      <nav>
        <Link to="/">Inicio</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/registro">Registro</Link> |{" "}
        <Link to="/calculadora">Calculadora</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/calculadora" element={<Calculadora />} />
      </Routes>
    </div>
  );
}

