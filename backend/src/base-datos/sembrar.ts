import { DataSource } from 'typeorm';
import { Habitacion } from '../habitaciones/habitacion.entity';
import { TipoHabitacion } from '../tipos-habitacion/tipo-habitacion.entity';
import { HABITACIONES_SEMILLA, TIPOS_SEMILLA } from './datos-semilla';

/**
 * Carga los datos iniciales solo si el inventario está vacío, así que se puede
 * repetir sin duplicar ni borrar nada. Devuelve true si cargó los datos.
 */
export function sembrar(fuente: DataSource): Promise<boolean> {
  return fuente.transaction(async (gestor) => {
    if ((await gestor.count(TipoHabitacion)) > 0) return false;

    const tipos = await gestor.save(
      TIPOS_SEMILLA.map((tipo) => gestor.create(TipoHabitacion, tipo)),
    );
    await gestor.save(
      HABITACIONES_SEMILLA.map(({ tipo, ...datos }) =>
        gestor.create(Habitacion, { ...datos, tipoId: tipos[tipo].id }),
      ),
    );
    return true;
  });
}
