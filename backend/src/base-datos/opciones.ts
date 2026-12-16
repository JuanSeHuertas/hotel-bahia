import { DataSourceOptions } from 'typeorm';
import { Habitacion } from '../habitaciones/habitacion.entity';
import { Reserva } from '../reservas/reserva.entity';
import { TipoHabitacion } from '../tipos-habitacion/tipo-habitacion.entity';
import { CrearInventario1765800000000 } from './migraciones/1765800000000-crear-inventario';

/**
 * Configuración única de la base de datos: la usan la aplicación, los comandos
 * de migración y las pruebas. El esquema solo cambia con migraciones.
 */
export function opcionesBaseDatos(url: string): DataSourceOptions {
  return {
    type: 'postgres',
    url,
    entities: [TipoHabitacion, Habitacion, Reserva],
    migrations: [CrearInventario1765800000000],
    synchronize: false,
  };
}
