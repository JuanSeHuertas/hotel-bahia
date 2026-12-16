import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { TipoHabitacion } from '../tipos-habitacion/tipo-habitacion.entity';
import { EstadoHabitacion } from './estado-habitacion';

@Entity('habitacion')
export class Habitacion {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column({ type: 'varchar', length: 10 })
  numero: string;

  @Column({ type: 'integer' })
  piso: number;

  @Column({
    type: 'enum',
    enum: EstadoHabitacion,
    enumName: 'estado_habitacion',
    default: EstadoHabitacion.Disponible,
  })
  estado: EstadoHabitacion;

  @Column({ name: 'tipo_id', type: 'integer' })
  tipoId: number;

  @ManyToOne(() => TipoHabitacion)
  @JoinColumn({ name: 'tipo_id' })
  tipo: TipoHabitacion;
}
