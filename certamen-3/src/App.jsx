import React, { useState } from 'react';
import Encabezado from './Encabezado';
import TarjetaProducto from './TarjetaProducto';
import './App.css'; 

function App() {
  // Estado inicial en 1
  const [cantidad, setCantidad] = useState(1);

  // Función mejorada para manejar el cambio en el input
  const manejarCambio = (evento) => {
    const valor = evento.target.value;
    
    // Si el usuario borra el número, permitimos que el input quede vacío
    if (valor === '') {
      setCantidad('');
    } else {
      // Si hay un número, lo convertimos correctamente
      setCantidad(Number(valor));
    }
  };

  return (
    <div className="contenedor-principal">
      <Encabezado />

      <div className="contenedor-input">
        <label htmlFor="input-cantidad">Cantidad: </label>
        <input 
          id="input-cantidad"
          type="number" 
          min="0" 
          value={cantidad} 
          onChange={manejarCambio} 
          style={{ width: '60px', textAlign: 'center' }}
        />
      </div>

      {/* Si el input está vacío (''), le pasamos un 0 a la tarjeta para que el cálculo del total no se rompa */}
      <TarjetaProducto cantidad={cantidad === '' ? 0 : cantidad} />
    </div>
  );
}

export default App;