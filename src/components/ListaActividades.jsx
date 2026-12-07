// COMPONENTE DE COMPOSICIÓN (Unidad 2.2.1)
// Itera el arreglo de actividades y construye una ActividadCard por cada una.
// onCompletar se eleva desde RetosPage (lifting state).
import ActividadCard from './ActividadCard.jsx';

export default function ListaActividades({ actividades, completadas, onCompletar }) {
  if (!actividades.length) return <p className="hint">No hay actividades para este filtro.</p>;
  return (
    <div className="two-col">
      {actividades.map((a) => {
        const hecha = completadas.includes(a.id);
        return (
          <ActividadCard key={a.id} titulo={a.titulo} descripcion={a.descripcion}
            dificultad={a.dificultad} completada={hecha}>
            <button type="button" className="small" disabled={hecha}
              aria-label={hecha ? `Completada: ${a.titulo}` : `Marcar como completada: ${a.titulo}`}
              onClick={() => onCompletar(a)}>
              {hecha ? 'Completada ✓' : 'Marcar completada'}
            </button>
          </ActividadCard>
        );
      })}
    </div>
  );
}
