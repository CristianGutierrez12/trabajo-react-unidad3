// Paso 7: importamos useState desde React
import { useState } from "react";

// Paso 8: el componente recibe props (count, onClick) desde el padre App
// Nota: dentro del componente no deben existir propiedades con el mismo nombre de las props
function Boton({ count, onClick }) {

  return (
    // Paso 6: onClick={onClick} sin paréntesis - solo se pasa la referencia
    // React llamará al controlador cuando el usuario haga clic
    <button onClick={onClick}>
      Hiciste clic {count} veces
    </button>
  );
}

export default Boton
