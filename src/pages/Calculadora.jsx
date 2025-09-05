import { useState } from "react";

export default function Calculadora() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [resultado, setResultado] = useState(null);

  const sumar = () => setResultado(Number(num1) + Number(num2));
  const restar = () => setResultado(Number(num1) - Number(num2));
  const multiplicar = () => setResultado(Number(num1) * Number(num2));
  const dividir = () => {
    if (Number(num2) === 0) {
      setResultado("❌ No se puede dividir entre 0");
    } else {
      setResultado(Number(num1) / Number(num2));
    }
  };

  return (
    <div className="page">
      <h2>🧮 Calculadora</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <div>
        <button onClick={sumar}>➕ Sumar</button>
        <button onClick={restar}>➖ Restar</button>
        <button onClick={multiplicar}>✖️ Multiplicar</button>
        <button onClick={dividir}>➗ Dividir</button>
      </div>
      {resultado !== null && <p>Resultado: {resultado}</p>}
    </div>
  );
}
