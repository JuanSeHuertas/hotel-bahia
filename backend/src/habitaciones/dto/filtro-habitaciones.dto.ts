import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional } from 'class-validator';
import { EstadoHabitacion } from '../estado-habitacion';

export class FiltroHabitacionesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  tipoId?: number;

  @IsOptional()
  @IsEnum(EstadoHabitacion)
  estado?: EstadoHabitacion;
}
