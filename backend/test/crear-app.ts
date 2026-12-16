import { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { sembrar } from '../src/base-datos/sembrar';
import { configurarApp } from '../src/configurar-app';

/** Levanta la API completa en memoria, con PostgreSQL real. */
export async function crearApp() {
  const modulo = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();
  const app = modulo.createNestApplication<NestExpressApplication>();
  configurarApp(app);
  await app.init();

  const fuente = app.get(DataSource);
  await fuente.runMigrations();
  return { app, fuente };
}

/** Deja la base de pruebas como recién instalada: 3 tipos y 15 habitaciones. */
export async function reiniciarDatos(fuente: DataSource) {
  const [{ base }] = await fuente.query<{ base: string }[]>(
    'SELECT current_database() AS base',
  );
  if (!base.endsWith('_test')) {
    throw new Error(`Las pruebas no pueden borrar la base de datos "${base}"`);
  }
  await fuente.query(
    'TRUNCATE reserva, habitacion, tipo_habitacion RESTART IDENTITY',
  );
  await sembrar(fuente);
}
