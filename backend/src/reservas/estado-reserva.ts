export enum EstadoReserva {
  Pendiente = 'Pendiente',
  Confirmada = 'Confirmada',
  EnCurso = 'En curso',
  Finalizada = 'Finalizada',
  Cancelada = 'Cancelada',
}

/** Estados en los que la habitación queda apartada para esas fechas. */
export const ESTADOS_QUE_OCUPAN = [
  EstadoReserva.Pendiente,
  EstadoReserva.Confirmada,
  EstadoReserva.EnCurso,
];
