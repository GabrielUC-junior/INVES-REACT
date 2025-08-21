import React, { Component } from "react";

class Counter extends Component {
    // Inicializamos el estado en el constructor
  constructor(props) {
    super(props);
    // Definimos el estado inicial del componente 0
    this.state = {
      count: 0
    };
  }

  //Usamos arrow para que this funcione correctamente
  increment = () => {
    // Actualizamos el estado al incrementar el contador
    this.setState({ count: this.state.count + 1 });
  };

  //Render muestra lo que hay en pantalla
  render() {
    return (
      <div>
        <h1>Counter</h1>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
//Exportamos el componente para usarlo en App.jsx
export default Counter;
