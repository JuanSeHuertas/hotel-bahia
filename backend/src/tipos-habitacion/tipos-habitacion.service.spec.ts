import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TipoHabitacion } from './tipo-habitacion.entity';
import { TiposHabitacionService } from './tipos-habitacion.service';

describe('TiposHabitacionService', () => {
  const suite = { id: 3, nombre: 'Suite', tarifaNoche: 540000 };
  const repositorio = {
    findOneBy: jest.fn(),
    merge: jest.fn((tipo: object, datos: object) => ({ ...tipo, ...datos })),
    save: jest.fn((tipo: object) => Promise.resolve(tipo)),
    remove: jest.fn(),
  };
  let service: TiposHabitacionService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const modulo = await Test.createTestingModule({
      providers: [
        TiposHabitacionService,
        { provide: getRepositoryToken(TipoHabitacion), useValue: repositorio },
      ],
    }).compile();
    service = modulo.get(TiposHabitacionService);
  });

  it('devuelve el tipo pedido', async () => {
    repositorio.findOneBy.mockResolvedValue(suite);

    await expect(service.obtener(3)).resolves.toBe(suite);
  });

  it('avisa cuando el tipo no existe', async () => {
    repositorio.findOneBy.mockResolvedValue(null);

    await expect(service.obtener(99)).rejects.toThrow(NotFoundException);
  });

  it('al actualizar conserva lo que no se envió', async () => {
    repositorio.findOneBy.mockResolvedValue(suite);

    await expect(
      service.actualizar(3, { tarifaNoche: 600000 }),
    ).resolves.toEqual({ ...suite, tarifaNoche: 600000 });
  });

  it('no intenta eliminar un tipo que no existe', async () => {
    repositorio.findOneBy.mockResolvedValue(null);

    await expect(service.eliminar(99)).rejects.toThrow(NotFoundException);
    expect(repositorio.remove).not.toHaveBeenCalled();
  });
});
