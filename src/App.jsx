// App.jsx - Componente principal que integra todos los pasos del TC3
import './App.css'

// Paso 2: importar componentes creados
import Titulo from './components/Titulo'
import Boton from './components/Boton'
import Profile from './components/Profile'
import MisDatos from './components/MisDatos'

// Paso 8: importar contexto y componentes que usan contexto
import { PerfilProvider } from './context/PerfilContext'
import BotonTamanoAleatorio from './components/BotonTamanoAleatorio'
import BotonRollPersonaje from './components/BotonRollPersonaje'

// Paso 7: importar useState
import { useState } from 'react'

function App() {

  // Paso 5: Condición para renderizado condicional
  const logeado = true

  // Paso 8: estado compartido
  const [count, setCount] = useState(0);

  // Eventos compartidos
  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      <PerfilProvider>

        <div className="container">

          <Titulo />

          <Profile />

          <Boton count={count} onClick={handleClick} />
          <Boton count={count} onClick={handleClick} />

          <br />

          <BotonTamanoAleatorio />

          <br />

          <BotonRollPersonaje />

          <div>
            {logeado && <MisDatos />}
          </div>

        </div>

      </PerfilProvider>
    </>
  )
}

export default App