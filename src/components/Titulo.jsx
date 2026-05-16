// Paso 3 & 4 - Marcado JSX, Estilos y Mostrar Datos
function Titulo() {
  // Paso 4: variable para mostrar datos en JSX con {}
  const nombre_usuario = "Cristian"

  return (
    // Paso 3: className en lugar de class (JSX más estricto que HTML)
    <h1 className="mi_titulo">
      Ejercicio de Clase {nombre_usuario}
    </h1>
  );
}

export default Titulo
