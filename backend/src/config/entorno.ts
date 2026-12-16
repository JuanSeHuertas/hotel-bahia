export interface Entorno {
  PORT: number;
  FRONTEND_ORIGIN: string;
  DATABASE_URL: string;
}

/**
 * Revisa las variables de entorno al arrancar. Si algo está mal, la aplicación
 * no inicia y el mensaje dice qué corregir (fallar rápido, Tema 3).
 */
export function validarEntorno(valores: Record<string, unknown>): Entorno {
  const puerto = Number(valores.PORT ?? 3000);
  if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
    throw new Error('PORT inválido: use un número entero entre 1 y 65535');
  }

  const url = valores.DATABASE_URL;
  if (typeof url !== 'string' || !/^postgres(ql)?:\/\//.test(url)) {
    throw new Error(
      'DATABASE_URL inválida: copie backend/.env.example como backend/.env',
    );
  }

  const origen = valores.FRONTEND_ORIGIN ?? 'http://localhost:4200';
  if (typeof origen !== 'string' || !URL.canParse(origen)) {
    throw new Error('FRONTEND_ORIGIN inválido: use una URL completa');
  }

  return { PORT: puerto, FRONTEND_ORIGIN: origen, DATABASE_URL: url };
}
