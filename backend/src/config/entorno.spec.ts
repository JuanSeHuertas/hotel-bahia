import { validarEntorno } from './entorno';

const DATABASE_URL = 'postgres://hotel@localhost:5433/hotel';

describe('validarEntorno', () => {
  it('usa el puerto 3000 y el frontend local cuando no se indican', () => {
    expect(validarEntorno({ DATABASE_URL })).toEqual({
      PORT: 3000,
      FRONTEND_ORIGIN: 'http://localhost:4200',
      DATABASE_URL,
    });
  });

  it('convierte el puerto de texto a número', () => {
    expect(validarEntorno({ DATABASE_URL, PORT: '8080' }).PORT).toBe(8080);
  });

  it.each(['abc', '3000.5', '0', '65536'])(
    'rechaza el puerto %s con un mensaje claro',
    (PORT) => {
      expect(() => validarEntorno({ DATABASE_URL, PORT })).toThrow(
        'PORT inválido',
      );
    },
  );

  it.each([undefined, '', 'mysql://localhost/hotel'])(
    'no arranca si DATABASE_URL es %s',
    (url) => {
      expect(() => validarEntorno({ DATABASE_URL: url })).toThrow(
        'DATABASE_URL inválida',
      );
    },
  );

  it('rechaza un origen del frontend que no es una URL', () => {
    expect(() =>
      validarEntorno({ DATABASE_URL, FRONTEND_ORIGIN: 'localhost' }),
    ).toThrow('FRONTEND_ORIGIN inválido');
  });
});
