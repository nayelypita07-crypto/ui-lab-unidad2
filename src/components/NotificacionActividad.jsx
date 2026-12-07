// LISTENER DE EVENTO (Unidad 2.2.3)
// Se suscribe al bus de eventos de completitud y muestra la última notificación.
// La función de limpieza se devuelve directamente a useEffect para evitar fugas.
import { useEffect, useState } from 'react';
import { escucharActividadCompletada } from '../lib/eventBus.js';

export default function NotificacionActividad() {
  const [ultima, setUltima] = useState(null);
  useEffect(() => escucharActividadCompletada(({ titulo }) => setUltima(`Se completó: ${titulo}`)), []);
  return (
    <div className="console-panel" aria-live="polite">
      <strong>Última notificación</strong>
      <p>{ultima ?? 'Sin notificaciones todavía.'}</p>
    </div>
  );
}
