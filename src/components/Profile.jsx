// Paso 8: importamos el hook personalizado para consumir el contexto
import { usePerfil } from "../context/PerfilContext";

export default function Profile() {
  // Paso 8: Extraemos la variable 'perfil' desde el estado global
  const { perfil } = usePerfil();

  return (
    // <> es un fragmento vacío - permite retornar múltiples elementos sin un div extra
    <>
      <h1>{perfil.name}</h1>
      <img
        className="avatar"
        src={perfil.imageUrl}
        alt={'Foto de ' + perfil.name}
        // Paso 4: style={{}} - objeto regular {} dentro de las llaves de JSX style={}
        // Se usa cuando los estilos dependen de variables de JavaScript
        style={{
          width: perfil.imageSize,
          height: perfil.imageSize
        }}
      />
      <br />
    </>
  );
}
