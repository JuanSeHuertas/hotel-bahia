import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CrearTipoHabitacionDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(60, { message: 'El nombre admite máximo 60 caracteres' })
  nombre: string;

  @IsString()
  @IsNotEmpty({ message: 'La descripción es obligatoria' })
  @MaxLength(500, { message: 'La descripción admite máximo 500 caracteres' })
  descripcion: string;

  @IsInt({ message: 'La capacidad debe ser un número entero' })
  @Min(1, { message: 'La capacidad mínima es 1 huésped' })
  @Max(12, { message: 'La capacidad máxima es 12 huéspedes' })
  capacidad: number;

  @IsInt({ message: 'La tarifa debe ser un número entero de pesos' })
  @Min(1, { message: 'La tarifa debe ser mayor que cero' })
  @Max(100_000_000, { message: 'La tarifa es demasiado alta' })
  tarifaNoche: number;

  @IsArray()
  @ArrayMaxSize(20)
  @ArrayUnique({ message: 'Hay amenidades repetidas' })
  @IsString({ each: true })
  @IsNotEmpty({ each: true, message: 'Hay una amenidad vacía' })
  amenidades: string[];

  /** Una URL https o una ruta del propio sitio. Evita direcciones javascript:. */
  @IsArray()
  @ArrayMaxSize(10)
  @Matches(/^(https:\/\/|\/(?!\/))\S+$/, {
    each: true,
    message: 'Cada imagen debe ser una dirección https:// o una ruta /…',
  })
  imagenes: string[];
}
