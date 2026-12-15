import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Testing Library espera con setTimeout después de cada acción y, si detecta
// temporizadores falsos, los avanza llamando a `jest.advanceTimersByTime`.
// Con Vitest ese objeto no existe: se le da uno que delega en `vi`.
globalThis.jest = { advanceTimersByTime: (ms) => vi.advanceTimersByTime(ms) };

afterEach(() => {
  cleanup();
});
