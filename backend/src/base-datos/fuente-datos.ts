import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';
import { validarEntorno } from '../config/entorno';
import { opcionesBaseDatos } from './opciones';

// La usan los comandos bd:* de package.json, que corren por fuera de NestJS.
if (existsSync('.env')) process.loadEnvFile('.env');

export default new DataSource(
  opcionesBaseDatos(validarEntorno(process.env).DATABASE_URL),
);
