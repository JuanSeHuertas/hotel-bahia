import { IsEnum, IsInt, Matches, Max, Min, ValidateIf } from 'class-validator';
import { EstadoHabitacion } from '../estado-habitacion';

export class CrearHabitacionDto {
  @Matches(/^[0-9A-Za-z-]{1,10}$/, {
    message: 'El número admite hasta 10 letras, dígitos o guiones',
  })
  numero: string;

  @IsInt({ message: 'El piso debe ser un número entero' })
  @Min(0, { message: 'El piso no puede ser negativo' })
  @Max(50, { message: 'El piso máximo es 50' })
  piso: number;

  @IsInt({ message: 'Escoja un tipo de habitación' })
  tipoId: number;

  /** Si no se indica, la habitación queda disponible. */
  @ValidateIf((_datos, valor) => valor !== undefined)
  @IsEnum(EstadoHabitacion, {
    message: `El estado debe ser uno de: ${Object.values(EstadoHabitacion).join(', ')}`,
  })
  estado?: EstadoHabitacion;
}
