// ESTADO COMPARTIDO CON CONTEXT API (Unidad 2.2.2)
// Context evita transportar las mismas props por muchos componentes intermedios.
// El proveedor se coloca alrededor de App en src/main.jsx.
import { createContext, useContext, useMemo, useState } from 'react';

// Valor inicial null: permite detectar si se consume el contexto sin Provider.
const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  // Estado global EN MEMORIA: sobrevive a cambios de ruta, pero no a una recarga.
  const [favoritos, setFavoritos] = useState([]);

  // Actualización inmutable: se genera un arreglo nuevo en lugar de modificar
  // el existente. La función recibe el estado más reciente ("actuales").
  const alternarFavorito = (nombre) => {
    setFavoritos((actuales) =>
      actuales.includes(nombre)
        ? actuales.filter((elemento) => elemento !== nombre) // Quitar
        : [...actuales, nombre] // Agregar
    );
  };

  // useMemo mantiene estable el objeto de contexto entre renders mientras
  // favoritos no cambie. No es obligatorio aquí, pero muestra una buena práctica.
  const value = useMemo(() => ({ favoritos, alternarFavorito }), [favoritos]);

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

// Hook personalizado: se usa igual en EstadoPage y App (menú lateral).
export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState requiere AppStateProvider');
  return context;
}
