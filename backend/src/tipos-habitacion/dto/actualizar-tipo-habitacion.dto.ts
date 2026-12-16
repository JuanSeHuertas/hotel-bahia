import { PartialType } from '@nestjs/mapped-types';
import { CrearTipoHabitacionDto } from './crear-tipo-habitacion.dto';

export class ActualizarTipoHabitacionDto extends PartialType(
  CrearTipoHabitacionDto,
  { skipNullProperties: false },
) {}
