export default function MisDatos() {

  const datos = [
    'Cristian Gutierrez',
    'Ingeniería de Sistemas',
    'React',
    'Programación Web'
  ]

  return (
    <div>

      <h2>Mis Datos</h2>

      <ul>
        {datos.map((dato, index) => (
          <li key={index}>
            {dato}
          </li>
        ))}
      </ul>

    </div>
  )
}