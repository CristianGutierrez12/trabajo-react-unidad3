// Paso 8 - useContext: componente que modifica el estado global sin ser hijo directo
import { usePerfil } from '../context/PerfilContext';

function BotonTamanoAleatorio() {
  // 1. Consumimos la función de actualización del estado global
  const { actualizarPerfil } = usePerfil();

  const cambiarTamanoAleatorio = () => {
    const min = 70;
    const max = 200;

    // 2. Generamos un número entero aleatorio inclusivo entre 70 y 200
    const nuevoTamano = Math.floor(Math.random() * (max - min + 1)) + min;

    // 3. Enviamos únicamente la propiedad 'imageSize' al contexto global
    // El operador spread en actualizarPerfil conserva las demás propiedades intactas
    actualizarPerfil({ imageSize: nuevoTamano });
  };

  return (
    <button onClick={cambiarTamanoAleatorio}>
      Tamaño Aleatorio (70px - 200px)
    </button>
  );
}

export default BotonTamanoAleatorio;
