import { BadRequestException } from '@nestjs/common';

/** Fechas en formato AAAA-MM-DD. La noche de la salida no se ocupa. */
export interface RangoFechas {
  entrada: string;
  salida: string;
}

/** Fecha de hoy en Colombia, sin depender de la zona horaria del servidor. */
export function hoyEnColombia(ahora: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota',
  }).format(ahora);
}

/**
 * Valida las fechas de una estadía. Devuelve null si no se indicó ninguna.
 * El formato AAAA-MM-DD permite comparar las fechas como texto.
 */
export function crearRango(
  entrada: string | undefined,
  salida: string | undefined,
  hoy: string = hoyEnColombia(),
): RangoFechas | null {
  if (!entrada && !salida) return null;
  if (!entrada || !salida) {
    throw new BadRequestException(
      'Indique la fecha de entrada y la de salida, o ninguna de las dos',
    );
  }
  if (entrada < hoy) {
    throw new BadRequestException('La fecha de entrada ya pasó');
  }
  if (salida <= entrada) {
    throw new BadRequestException(
      'La fecha de salida debe ser posterior a la de entrada',
    );
  }
  return { entrada, salida };
}
