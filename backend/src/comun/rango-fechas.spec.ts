import { crearRango, hoyEnColombia } from './rango-fechas';

const HOY = '2026-12-15';

describe('crearRango', () => {
  it('devuelve null cuando no se indican fechas', () => {
    expect(crearRango(undefined, undefined, HOY)).toBeNull();
  });

  it('acepta una entrada hoy con salida mañana', () => {
    expect(crearRango('2026-12-15', '2026-12-16', HOY)).toEqual({
      entrada: '2026-12-15',
      salida: '2026-12-16',
    });
  });

  it.each([
    ['2026-12-20', undefined],
    [undefined, '2026-12-20'],
  ])('pide las dos fechas cuando solo llega una', (entrada, salida) => {
    expect(() => crearRango(entrada, salida, HOY)).toThrow('Indique la fecha');
  });

  it('rechaza una entrada anterior a hoy', () => {
    expect(() => crearRango('2026-12-14', '2026-12-16', HOY)).toThrow(
      'ya pasó',
    );
  });

  it.each(['2026-12-20', '2026-12-19'])(
    'rechaza la salida %s para una entrada el 2026-12-20',
    (salida) => {
      expect(() => crearRango('2026-12-20', salida, HOY)).toThrow(
        'debe ser posterior',
      );
    },
  );
});

describe('hoyEnColombia', () => {
  it('usa la hora de Colombia aunque en UTC ya sea el día siguiente', () => {
    expect(hoyEnColombia(new Date('2026-12-16T03:00:00Z'))).toBe('2026-12-15');
  });
});
