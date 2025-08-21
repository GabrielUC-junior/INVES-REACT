import React from "react";
import ReactDOM from "react-dom/client"; //Se importa REACT DOM para renderizados
import App from "./App.jsx";

// Renderizamos el componente App dentro del elemento con id "root"
ReactDOM.createRoot(document.getElementById("root")).render(
    //Problemas??
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
