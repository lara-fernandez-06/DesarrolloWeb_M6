import { describe, expect, it } from 'vitest';
import { ESTADO_INICIAL, formatearReloj, segundosDeFase, siguienteFase } from '@/lib/pomodoro';

describe('siguienteFase', () => {
  it('tras el primer trabajo toca descanso corto', () => {
    expect(siguienteFase(ESTADO_INICIAL)).toEqual({ fase: 'descansoCorto', completados: 1 });
  });

  it('tras un descanso vuelve el trabajo sin sumar pomodoros', () => {
    expect(siguienteFase({ fase: 'descansoCorto', completados: 1 })).toEqual({ fase: 'trabajo', completados: 1 });
    expect(siguienteFase({ fase: 'descansoLargo', completados: 4 })).toEqual({ fase: 'trabajo', completados: 4 });
  });

  it('el 4.º pomodoro da descanso largo', () => {
    expect(siguienteFase({ fase: 'trabajo', completados: 3 })).toEqual({ fase: 'descansoLargo', completados: 4 });
  });

  it('un ciclo completo sigue el patrón corto, corto, corto, largo', () => {
    let estado = ESTADO_INICIAL;
    const descansos = [];
    for (let i = 0; i < 8; i += 1) {
      estado = siguienteFase(estado);
      descansos.push(estado.fase);
      estado = siguienteFase(estado);
    }
    expect(descansos).toEqual([
      'descansoCorto', 'descansoCorto', 'descansoCorto', 'descansoLargo',
      'descansoCorto', 'descansoCorto', 'descansoCorto', 'descansoLargo',
    ]);
    expect(estado).toEqual({ fase: 'trabajo', completados: 8 });
  });
});

describe('duraciones y reloj', () => {
  it('trabajo 25 min, descanso corto 5 y largo 15', () => {
    expect(segundosDeFase('trabajo')).toBe(1500);
    expect(segundosDeFase('descansoCorto')).toBe(300);
    expect(segundosDeFase('descansoLargo')).toBe(900);
  });

  it('formatea el reloj como MM:SS', () => {
    expect(formatearReloj(1500)).toBe('25:00');
    expect(formatearReloj(59.2)).toBe('01:00');
    expect(formatearReloj(9)).toBe('00:09');
    expect(formatearReloj(-3)).toBe('00:00');
  });
});
