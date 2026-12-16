/** Estado operativo de una habitación (RF-04). */
export enum EstadoHabitacion {
  Disponible = 'Disponible',
  Ocupada = 'Ocupada',
  Limpieza = 'En limpieza',
  /** Único estado que impide reservar. */
  Mantenimiento = 'En mantenimiento',
}
