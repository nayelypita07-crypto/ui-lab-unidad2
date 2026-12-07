// HIJO 1 DEL LIFTING STATE (Unidad 2.2.2)
// Recibe el filtro activo y la función para cambiarlo.
// No gestiona estado: es completamente controlado por RetosPage.
const opciones = ['Todas', 'Pendientes', 'Completadas'];

export default function FiltroActividades({ filtro, onCambiar }) {
  return (
    <div className="button-row" role="group" aria-label="Filtrar actividades">
      {opciones.map((o) => (
        <button key={o} type="button" className={filtro === o ? '' : 'secondary'}
          aria-pressed={filtro === o} onClick={() => onCambiar(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}
