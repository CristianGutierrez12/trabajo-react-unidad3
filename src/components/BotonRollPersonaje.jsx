// Paso 9 - Peticiones HTTP con la API pública de Rick y Morty
import { useState } from 'react';
import { usePerfil } from '../context/PerfilContext';

function BotonRollPersonaje() {
  // 1. Consumimos la función para actualizar el estado global del perfil
  const { actualizarPerfil } = usePerfil();

  // Estado local para deshabilitar el botón mientras se realiza la descarga
  const [cargando, setCargando] = useState(false);

  const buscarPersonajeAleatorio = async () => {
    setCargando(true);

    // La API de Rick y Morty cuenta con 826 personajes en total
    const totalPersonajes = 826;
    const idAleatorio = Math.floor(Math.random() * totalPersonajes) + 1;

    try {
      // 2. Petición HTTP a la API externa con fetch + async/await
      const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${idAleatorio}`);

      if (!respuesta.ok) {
        throw new Error('Error al conectar con la API');
      }

      const datosPersonaje = await respuesta.json();

      // 3. Mapeamos los datos de la API a la estructura de nuestro contexto global
      // imageSize se conserva intacto gracias al operador spread del contexto
      actualizarPerfil({
        name: datosPersonaje.name,
        imageUrl: datosPersonaje.image
      });

    } catch (error) {
      console.error("Error obteniendo el personaje:", error);
      alert("No se pudo obtener el personaje. Inténtalo de nuevo.");
    } finally {
      // finally siempre se ejecuta, tanto si hubo error como si no
      setCargando(false);
    }
  };

  return (
    <button
      onClick={buscarPersonajeAleatorio}
      disabled={cargando}
    >
      {/* Operador ternario dentro de JSX para renderizado condicional */}
      {cargando ? 'Buscando...' : 'Roll Personaje'}
    </button>
  );
}

export default BotonRollPersonaje;
