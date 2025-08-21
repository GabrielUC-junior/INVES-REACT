// Import React y los hooks que vamos a usar
import React, { useState, useEffect } from "react";

// Componente funcional Greeting
// Recibe una prop llamada "name"
function Greeting({ name }) {

  // useState crea un estado local llamado "count" que inicia en 0
  const [count, setCount] = useState(0);

  // useEffect se ejecuta después del render
  useEffect(() => {
    console.log(`You clicked ${count} times`);
  }, [count]);

  // Lo que el componente devuelve se renderiza en pantalla
  return (
    <div>
      {/* Mostramos un saludo usando la prop "name" */}
      <h1>Hello, {name}!</h1>

      {/* Botón que aumenta el contador al hacer click */}
      <button onClick={() => setCount(count + 1)}>
        Clicks: {count}
      </button>
    </div>
  );
}

// Exportamos App.jsx
export default Greeting;
