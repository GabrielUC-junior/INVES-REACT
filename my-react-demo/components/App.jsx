import React from "react";
import Greeting from "./components/Greeting";
import Counter from "./components/Counter";

// Componente principal App
function App() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: 16 }}>
      <section style={{ marginBottom: 24 }}>
        <h2>Greeting (Functional Component)</h2>
        <Greeting name="Gabriel" />
      </section>

      <section>
        <h2>Counter (Class Component)</h2>
        <Counter />
      </section>
    </main>
  );
}

// Exportamos el componente para usarlo en main.jsx
export default App;