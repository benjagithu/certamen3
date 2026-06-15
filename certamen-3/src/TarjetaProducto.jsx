import React from 'react';

import fotoZapatilla from './zapatillas.png'; 

function TarjetaProducto({ cantidad }) {

  const nombreProducto = "Travis Scott x Air Jordan 1 Low OG Olive";
  const precio = 1400000; 

  const total = precio * cantidad;

  return (
    <div className="tarjeta">
      {}
      <img src={fotoZapatilla} alt={nombreProducto} className="imagen-producto" />
      
      <h2>{nombreProducto}</h2>
      <div className="detalles">
        <p><strong>Precio:</strong> ${precio.toLocaleString('es-CL')}</p>
        <p><strong>Cantidad:</strong> {cantidad}</p>
      </div>
      <h3 className="total">Total a pagar: ${total.toLocaleString('es-CL')}</h3>
    </div>
  );
}

export default TarjetaProducto;