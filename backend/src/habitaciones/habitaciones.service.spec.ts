import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TiposHabitacionService } from '../tipos-habitacion/tipos-habitacion.service';
import { EstadoHabitacion } from './estado-habitacion';
import { Habitacion } from './habitacion.entity';
import { HabitacionesService } from './habitaciones.service';

describe('HabitacionesService', () => {
  const estandar = { id: 1, nombre: 'Estándar' };
  const suite = { id: 3, nombre: 'Suite' };
  const habitacion = {
    id: 7,
    numero: '101',
    piso: 1,
    tipoId: 1,
    tipo: estandar,
    estado: EstadoHabitacion.Disponible,
  };
  const repositorio = {
    findOne: jest.fn(),
    create: jest.fn((datos: object) => datos),
    merge: jest.fn((previa: object, datos: object) => ({
      ...previa,
      ...datos,
    })),
    save: jest.fn((datos: object) => Promise.resolve(datos)),
    remove: jest.fn(),
  };
  const tipos = { obtener: jest.fn() };
  let service: HabitacionesService;

  beforeEach(async () => {
    jest.clearAllMocks();
    repositorio.findOne.mockResolvedValue({ ...habitacion });
    const modulo = await Test.createTestingModule({
      providers: [
        HabitacionesService,
        { provide: getRepositoryToken(Habitacion), useValue: repositorio },
        { provide: TiposHabitacionService, useValue: tipos },
      ],
    }).compile();
    service = modulo.get(HabitacionesService);
  });

  it('crea la habitación con los datos de su tipo', async () => {
    tipos.obtener.mockResolvedValue(suite);

    const creada = await service.crear({ numero: '306', piso: 3, tipoId: 3 });

    expect(creada).toMatchObject({ numero: '306', tipo: suite });
  });

  it('no crea la habitación si el tipo no existe', async () => {
    tipos.obtener.mockRejectedValue(new NotFoundException());

    await expect(
      service.crear({ numero: '306', piso: 3, tipoId: 99 }),
    ).rejects.toThrow(NotFoundException);
    expect(repositorio.save).not.toHaveBeenCalled();
  });

  it('cambia solo el estado sin consultar el tipo', async () => {
    const actualizada = await service.actualizar(7, {
      estado: EstadoHabitacion.Mantenimiento,
    });

    expect(actualizada).toEqual({
      ...habitacion,
      estado: EstadoHabitacion.Mantenimiento,
    });
    expect(tipos.obtener).not.toHaveBeenCalled();
  });

  it('al cambiar de tipo trae los datos del tipo nuevo', async () => {
    tipos.obtener.mockResolvedValue(suite);

    const actualizada = await service.actualizar(7, { tipoId: 3 });

    expect(actualizada).toMatchObject({ tipoId: 3, tipo: suite });
  });

  it('avisa cuando la habitación no existe', async () => {
    repositorio.findOne.mockResolvedValue(null);

    await expect(service.eliminar(99)).rejects.toThrow(NotFoundException);
    expect(repositorio.remove).not.toHaveBeenCalled();
  });
});
