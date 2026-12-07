import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ActividadCard from '../components/ActividadCard.jsx';
import RetosPage from '../pages/RetosPage.jsx';
import { AppStateProvider } from '../context/AppStateContext.jsx';
import { puntuacionStore } from '../lib/observableStore.js';

afterEach(() => { cleanup(); puntuacionStore.reiniciar(); });

const montar = () => render(<AppStateProvider><RetosPage /></AppStateProvider>);

describe('Seguimiento de actividades', () => {
  it('ActividadCard muestra props y children', () => {
    render(
      <ActividadCard titulo="Informe" descripcion="Redactar" dificultad="Media" completada={false}>
        <button>Acción extra</button>
      </ActividadCard>
    );
    expect(screen.getByRole('heading', { name: 'Informe' })).toBeInTheDocument();
    expect(screen.getByText('Media')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Acción extra' })).toBeInTheDocument();
  });

  it('completa con teclado, notifica y filtra con aria-pressed', async () => {
    const user = userEvent.setup();
    montar();
    screen.getByRole('button', { name: /^marcar como completada: resumen/i }).focus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('button', { name: /^completada: resumen/i })).toBeDisabled();
    expect(screen.getByText('Se completó: Resumen de la Unidad 2')).toBeInTheDocument();
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);

    await user.click(screen.getByRole('button', { name: 'Pendientes' }));
    expect(screen.getByRole('button', { name: 'Pendientes' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('heading', { name: 'Resumen de la Unidad 2' })).not.toBeInTheDocument();
  });

  // Reto de profundización: antidobles eventos
  it('completar dos veces no duplica la puntuación', async () => {
    const user = userEvent.setup();
    montar();
    await user.click(screen.getByRole('button', { name: /^marcar como completada: resumen/i }));
    await user.click(screen.getByRole('button', { name: /^completada: resumen/i }));
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);
  });
});
