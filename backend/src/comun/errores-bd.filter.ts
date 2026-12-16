import { ArgumentsHost, Catch, ConflictException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { QueryFailedError } from 'typeorm';

/** Restricciones de la base de datos que una persona puede incumplir. */
const MENSAJES: Record<string, string> = {
  uq_tipo_nombre: 'Ya existe un tipo de habitación con ese nombre',
  uq_habitacion_numero: 'Ya existe una habitación con ese número',
  fk_habitacion_tipo:
    'El tipo tiene habitaciones asociadas: cámbielas de tipo o elimínelas antes',
  fk_reserva_habitacion:
    'La habitación tiene reservas: póngala en mantenimiento en lugar de eliminarla',
};

export function traducirErrorBd(error: QueryFailedError): Error {
  const { constraint } = error.driverError as { constraint?: string };
  const mensaje = constraint ? MENSAJES[constraint] : undefined;
  return mensaje ? new ConflictException(mensaje) : error;
}

/**
 * La base de datos es quien garantiza la unicidad y las relaciones. Este filtro
 * convierte esos rechazos en un 409 con un mensaje entendible; cualquier otro
 * error de base de datos sigue siendo un 500.
 */
@Catch(QueryFailedError)
export class ErroresBdFilter extends BaseExceptionFilter {
  catch(error: QueryFailedError, host: ArgumentsHost) {
    super.catch(traducirErrorBd(error), host);
  }
}
