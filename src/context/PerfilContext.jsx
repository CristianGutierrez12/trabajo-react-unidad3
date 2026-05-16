// Paso 8 - useContext
// El Contexto permite compartir información entre componentes distantes
// sin necesidad de pasar props manualmente por cada nivel
import React, { createContext, useState, useContext } from 'react';

// 1. Crear el contexto con un valor inicial nulo
const PerfilContext = createContext(null);

// 2. Crear el componente Proveedor (Provider)
// children representa todos los componentes que estarán dentro del proveedor
export function PerfilProvider({ children }) {
  // Estado inicial del objeto perfil
  const [perfil, setPerfil] = useState({
    name: 'Rick Sanchez',
    imageUrl: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    imageSize: 90   // Tamaño expresado en píxeles (px)
  });

  // Función para actualizar propiedades individuales o todo el objeto
  const actualizarPerfil = (nuevosDatos) => {
    // Se pasa función a setPerfil porque el nuevo estado depende del anterior
    // Esto evita errores de sincronización con múltiples cambios rápidos
    setPerfil((prevPerfil) => ({
      // ...prevPerfil: copia todas las propiedades actuales (inmutabilidad de estado)
      ...prevPerfil,
      // ...nuevosDatos: sobreescribe solo las propiedades que se envíen
      // Si nuevosDatos = { imageSize: 150 }, solo cambia imageSize, el resto se conserva
      ...nuevosDatos
    }));
    // Los paréntesis externos ({ }) indican retorno implícito del objeto en arrow function
  };

  return (
    // Provider envuelve los componentes hijos y les da acceso al contexto
    <PerfilContext.Provider value={{ perfil, actualizarPerfil }}>
      {children}
    </PerfilContext.Provider>
  );
}

// 3. Crear un hook personalizado para consumir el contexto de forma segura
export function usePerfil() {
  const context = useContext(PerfilContext);
  if (!context) {
    throw new Error('usePerfil debe ser utilizado dentro de un PerfilProvider');
  }
  return context;
}
