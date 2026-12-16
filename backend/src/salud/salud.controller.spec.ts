import { Logger, ServiceUnavailableException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { SaludController } from './salud.controller';

async function crear(query: () => Promise<unknown>) {
  const modulo = await Test.createTestingModule({
    controllers: [SaludController],
    providers: [{ provide: DataSource, useValue: { query } }],
  }).compile();
  return modulo.get(SaludController);
}

describe('SaludController', () => {
  it('responde ok cuando la base de datos contesta', async () => {
    const controller = await crear(() => Promise.resolve([]));

    await expect(controller.revisar()).resolves.toEqual({
      estado: 'ok',
      baseDatos: 'ok',
    });
  });

  it('responde 503 cuando la base de datos no contesta', async () => {
    jest.spyOn(Logger.prototype, 'error').mockImplementation();
    const controller = await crear(() => Promise.reject(new Error('caída')));

    await expect(controller.revisar()).rejects.toThrow(
      ServiceUnavailableException,
    );
  });
});
