import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActualizarTipoHabitacionDto } from './dto/actualizar-tipo-habitacion.dto';
import { CrearTipoHabitacionDto } from './dto/crear-tipo-habitacion.dto';
import { TipoHabitacion } from './tipo-habitacion.entity';

@Injectable()
export class TiposHabitacionService {
  constructor(
    @InjectRepository(TipoHabitacion)
    private readonly tipos: Repository<TipoHabitacion>,
  ) {}

  listar(): Promise<TipoHabitacion[]> {
    return this.tipos.find({ order: { tarifaNoche: 'ASC', id: 'ASC' } });
  }

  async obtener(id: number): Promise<TipoHabitacion> {
    const tipo = await this.tipos.findOneBy({ id });
    if (!tipo) {
      throw new NotFoundException(`No existe el tipo de habitación ${id}`);
    }
    return tipo;
  }

  crear(datos: CrearTipoHabitacionDto): Promise<TipoHabitacion> {
    return this.tipos.save(this.tipos.create(datos));
  }

  async actualizar(
    id: number,
    datos: ActualizarTipoHabitacionDto,
  ): Promise<TipoHabitacion> {
    const tipo = await this.obtener(id);
    return this.tipos.save(this.tipos.merge(tipo, datos));
  }

  async eliminar(id: number): Promise<void> {
    await this.tipos.remove(await this.obtener(id));
  }
}
