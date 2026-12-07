// VISTA DE RETOS (Unidad 2 · Ampliación)
// Orquesta estado local (filtro), estado global (completadas), EventBus y
// el store observable en un único flujo de datos coherente.
import { useEffect, useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import FiltroActividades from '../components/FiltroActividades.jsx';
import ListaActividades from '../components/ListaActividades.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import NotificacionActividad from '../components/NotificacionActividad.jsx';
import { actividades } from '../data/actividades.js';
import { useAppState } from '../context/AppStateContext.jsx';
import { emitirActividadCompletada, escucharActividadCompletada } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

export default function RetosPage() {
  const [filtro, setFiltro] = useState('Todas');            // estado local (lifting state)
  const { completadas, completarActividad } = useAppState(); // estado global

  // El MISMO evento actualiza el store observable (una vez por transición real).
  useEffect(() => escucharActividadCompletada(() => puntuacionStore.sumar()), []);

  const visibles = actividades.filter((a) => {
    const hecha = completadas.includes(a.id);
    if (filtro === 'Pendientes') return !hecha;
    if (filtro === 'Completadas') return hecha;
    return true;
  });

  const manejarCompletar = (actividad) => {
    if (completarActividad(actividad.id)) emitirActividadCompletada(actividad);
  };

  return (
    <PageFrame etiqueta="Ampliación · Retos" titulo="Seguimiento de actividades"
      resumen="Gestiona actividades académicas con estado local, global, eventos y un store observable."
      explicacion="El filtro vive en esta página (lifting state); lo completado vive en Context; el evento y el observable se disparan solo cuando una actividad pasa de pendiente a completada.">
      <DemoSection numero="R1" titulo="Filtro y resumen" objetivo="El filtro y el resumen reaccionan al mismo valor." archivos="src/pages/RetosPage.jsx">
        <FiltroActividades filtro={filtro} onCambiar={setFiltro} />
        <ResumenActividades total={actividades.length} completadas={completadas.length}
          visibles={visibles.length} filtro={filtro} />
      </DemoSection>
      <DemoSection numero="R2" titulo="Actividades" objetivo="Marca una actividad como completada." archivos="src/components/ActividadCard.jsx">
        <ListaActividades actividades={visibles} completadas={completadas} onCompletar={manejarCompletar} />
      </DemoSection>
      <DemoSection numero="R3" titulo="Notificaciones" objetivo="Muestra el último evento recibido." archivos="src/lib/eventBus.js">
        <NotificacionActividad />
      </DemoSection>
    </PageFrame>
  );
}
