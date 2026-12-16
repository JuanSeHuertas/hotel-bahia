import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RangoFechas } from '../comun/rango-fechas';
import { ESTADOS_QUE_OCUPAN } from '../reservas/estado-reserva';
import { Reserva } from '../reservas/reserva.entity';
import { TiposHabitacionService } from '../tipos-habitacion/tipos-habitacion.service';
import { ActualizarHabitacionDto } from './dto/actualizar-habitacion.dto';
import { CrearHabitacionDto } from './dto/crear-habitacion.dto';
import { FiltroHabitacionesDto } from './dto/filtro-habitaciones.dto';
import { EstadoHabitacion } from './estado-habitacion';
import { Habitacion } from './habitacion.entity';

@Injectable()
export class HabitacionesService {
  constructor(
    @InjectRepository(Habitacion)
    private readonly habitaciones: Repository<Habitacion>,
    private readonly tipos: TiposHabitacionService,
  ) {}

  listar({ tipoId, estado }: FiltroHabitacionesDto): Promise<Habitacion[]> {
    return this.habitaciones.find({
      // TypeORM no admite condiciones con undefined: solo van las indicadas.
      where: {
        ...(tipoId !== undefined && { tipoId }),
        ...(estado !== undefined && { estado }),
      },
      relations: { tipo: true },
      order: { piso: 'ASC', numero: 'ASC' },
    });
  }

  async obtener(id: number): Promise<Habitacion> {
    const habitacion = await this.habitaciones.findOne({
      where: { id },
      relations: { tipo: true },
    });
    if (!habitacion) {
      throw new NotFoundException(`No existe la habitación con id ${id}`);
    }
    return habitacion;
  }

  async crear(datos: CrearHabitacionDto): Promise<Habitacion> {
    const tipo = await this.tipos.obtener(datos.tipoId);
    return this.habitaciones.save(this.habitaciones.create({ ...datos, tipo }));
  }

  async actualizar(
    id: number,
    datos: ActualizarHabitacionDto,
  ): Promise<Habitacion> {
    const habitacion = await this.obtener(id);
    if (datos.tipoId !== undefined && datos.tipoId !== habitacion.tipoId) {
      habitacion.tipo = await this.tipos.obtener(datos.tipoId);
    }
    return this.habitaciones.save(this.habitaciones.merge(habitacion, datos));
  }

  async eliminar(id: number): Promise<void> {
    await this.habitaciones.remove(await this.obtener(id));
  }

  /**
   * Cuenta, por tipo, las habitaciones que se pueden reservar en esas fechas:
   * las que no están en mantenimiento ni tienen una reserva que se cruce.
   *
   * Dos estadías se cruzan si cada una empieza antes de que termine la otra.
   * Salir y entrar el mismo día no es un cruce.
   */
  async contarLibresPorTipo(rango: RangoFechas): Promise<Map<number, number>> {
    const filas = await this.habitaciones
      .createQueryBuilder('h')
      .select('h.tipoId', 'tipoId')
      .addSelect('COUNT(*)::int', 'libres')
      .where('h.estado <> :mantenimiento', {
        mantenimiento: EstadoHabitacion.Mantenimiento,
      })
      .andWhere((consulta) => {
        const cruce = consulta
          .subQuery()
          .select('1')
          .from(Reserva, 'r')
          .where('r.habitacionId = h.id')
          .andWhere('r.estado IN (:...ocupan)')
          .andWhere('r.entrada < :salida AND r.salida > :entrada')
          .getQuery();
        return `NOT EXISTS ${cruce}`;
      })
      .setParameters({ ocupan: ESTADOS_QUE_OCUPAN, ...rango })
      .groupBy('h.tipoId')
      .getRawMany<{ tipoId: number; libres: number }>();

    return new Map(filas.map(({ tipoId, libres }) => [tipoId, libres]));
  }
}
