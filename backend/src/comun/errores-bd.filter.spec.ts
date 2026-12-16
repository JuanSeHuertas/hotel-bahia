import { ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { traducirErrorBd } from './errores-bd.filter';

const fallo = (constraint?: string) =>
  new QueryFailedError(
    'consulta',
    [],
    Object.assign(new Error('falla'), { constraint }),
  );

describe('traducirErrorBd', () => {
  it('convierte un número de habitación repetido en un conflicto', () => {
    const error = traducirErrorBd(fallo('uq_habitacion_numero'));

    expect(error).toBeInstanceOf(ConflictException);
    expect(error.message).toBe('Ya existe una habitación con ese número');
  });

  it.each([undefined, 'restriccion_desconocida'])(
    'no oculta un error que no reconoce (%s)',
    (constraint) => {
      const original = fallo(constraint);
      expect(traducirErrorBd(original)).toBe(original);
    },
  );
});
