// PATRÓN EMITTER / LISTENER (Unidad 2.2.3)
// Una parte publica notificaciones sin conocer qué componentes las escuchan.
// EventTarget pertenece a la plataforma web; no requiere una librería extra.
const bus = new EventTarget();

export function emitirNotificacion(texto) {
  // detail transporta la carga útil del CustomEvent al suscriptor.
  bus.dispatchEvent(new CustomEvent('notificacion', { detail: { texto } }));
}

export function escucharNotificaciones(callback) {
  // Adaptamos el evento completo a una función que recibe solo el texto.
  const handler = (event) => callback(event.detail.texto);
  bus.addEventListener('notificacion', handler);

  // IMPORTANTE: devolvemos una función de limpieza. Si no la llamamos
  // al desmontar la vista, el listener puede permanecer activo innecesariamente.
  return () => bus.removeEventListener('notificacion', handler);
}

// Evento propio de completitud. Es distinto de 'notificacion' para que los
// mensajes manuales de la vista 04 no sumen puntos por error.
export function emitirActividadCompletada(actividad) {
  bus.dispatchEvent(new CustomEvent('actividad-completada', {
    detail: { id: actividad.id, titulo: actividad.titulo },
  }));
}

export function escucharActividadCompletada(callback) {
  const handler = (event) => callback(event.detail);
  bus.addEventListener('actividad-completada', handler);
  return () => bus.removeEventListener('actividad-completada', handler);
}
