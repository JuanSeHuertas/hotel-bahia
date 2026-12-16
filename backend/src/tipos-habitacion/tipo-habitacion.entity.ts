import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tipo_habitacion')
export class TipoHabitacion {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column({ type: 'varchar', length: 60 })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  /** Número máximo de huéspedes. */
  @Column({ type: 'integer' })
  capacidad: number;

  /** Pesos colombianos por noche, sin decimales. */
  @Column({ name: 'tarifa_noche', type: 'integer' })
  tarifaNoche: number;

  @Column({ type: 'text', array: true })
  amenidades: string[];

  /** Direcciones de las imágenes; la primera es la principal. */
  @Column({ type: 'text', array: true })
  imagenes: string[];
}
