import React, { Component } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articulos: [
        { codigo: 1, descripcion: 'Coca-Cola', precio: 2.50 },
        { codigo: 2, descripcion: 'Inka-Cola', precio: 2.20 },
        { codigo: 3, descripcion: 'Fanta', precio: 1.70 }
      ]
    };
    this.borrar = this.borrar.bind(this);
  }

  borrar(cod) {
    const temp = this.state.articulos.filter((el) => el.codigo !== cod);
    this.setState({ articulos: temp });
  }

  render() {
    return (
      <div className="app-container">
        <div className="table-card shadow p-4 rounded-4">
          <h1 className="titulo mb-4 text-center">✨ Listado de Artículos ✨</h1>
          <table className="table table-bordered text-center align-middle tabla-personalizada">
            <thead>
              <tr>
                <th>Código</th>
                <th>Descripción</th>
                <th>Precio (S/)</th>
                <th>Borrar</th>
              </tr>
            </thead>
            <tbody>
              {this.state.articulos.map((elemento) => (
                <tr key={elemento.codigo}>
                  <td>{elemento.codigo}</td>
                  <td>{elemento.descripcion}</td>
                  <td>{elemento.precio.toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-sm boton-borrar"
                      onClick={() => this.borrar(elemento.codigo)}
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
              {this.state.articulos.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-muted">No hay artículos</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
}

export default App;
