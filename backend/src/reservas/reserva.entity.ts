import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Habitacion } from '../habitaciones/habitacion.entity';
import { EstadoReserva } from './estado-reserva';

/** Por ahora solo lo que necesita el filtro por fechas; RF-03 la completa. */
@Entity('reserva')
export class Reserva {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column({ name: 'habitacion_id', type: 'integer' })
  habitacionId: number;

  @ManyToOne(() => Habitacion)
  @JoinColumn({ name: 'habitacion_id' })
  habitacion: Habitacion;

  @Column({ type: 'date' })
  entrada: string;

  @Column({ type: 'date' })
  salida: string;

  @Column({
    type: 'enum',
    enum: EstadoReserva,
    enumName: 'estado_reserva',
    default: EstadoReserva.Pendiente,
  })
  estado: EstadoReserva;
}
