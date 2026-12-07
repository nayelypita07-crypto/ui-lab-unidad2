// HIJO 2 DEL LIFTING STATE + OBSERVABLE (Unidad 2.2.2 y 2.2.3)
// Lee props elevadas desde RetosPage y se suscribe al store observable
// con useSyncExternalStore, el hook recomendado para stores externos.
import { useSyncExternalStore } from 'react';
import { puntuacionStore } from '../lib/observableStore.js';

export default function ResumenActividades({ total, completadas, visibles, filtro }) {
  const { puntos } = useSyncExternalStore(puntuacionStore.subscribe, puntuacionStore.getSnapshot);
  return (
    <div aria-live="polite">
      <div className="stat">Mostrando <strong>{visibles}</strong> de {total} (filtro: {filtro})</div>
      <div className="stat">Completadas: <strong>{completadas}</strong> · Pendientes: <strong>{total - completadas}</strong></div>
      <div className="stat">Puntuación observada: <strong>{puntos}</strong></div>
    </div>
  );
}
