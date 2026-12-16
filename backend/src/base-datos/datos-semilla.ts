import { EstadoHabitacion } from '../habitaciones/estado-habitacion';

export const TIPOS_SEMILLA = [
  {
    nombre: 'Estándar Jardín',
    descripcion:
      'Cama doble y ventana al jardín interior, lejos del ruido de la piscina.',
    capacidad: 2,
    tarifaNoche: 180000,
    amenidades: ['Aire acondicionado', 'Wifi', 'Televisor', 'Escritorio'],
    imagenes: [
      '/habitaciones/estandar-jardin.svg',
      '/habitaciones/estandar-jardin-plano.svg',
    ],
  },
  {
    nombre: 'Familiar Vista al Mar',
    descripcion:
      'Una cama doble y dos sencillas, con balcón cubierto frente a la playa.',
    capacidad: 4,
    tarifaNoche: 320000,
    amenidades: [
      'Balcón',
      'Aire acondicionado',
      'Wifi',
      'Nevera pequeña',
      'Cuna a pedido',
    ],
    imagenes: [
      '/habitaciones/familiar-mar.svg',
      '/habitaciones/familiar-mar-plano.svg',
    ],
  },
  {
    nombre: 'Suite Bahía',
    descripcion:
      'Alcoba y sala separadas, con terraza y hamaca sobre la bahía.',
    capacidad: 3,
    tarifaNoche: 540000,
    amenidades: [
      'Terraza',
      'Hamaca',
      'Sala',
      'Aire acondicionado',
      'Wifi',
      'Cafetera',
    ],
    imagenes: [
      '/habitaciones/suite-bahia.svg',
      '/habitaciones/suite-bahia-plano.svg',
    ],
  },
];

/** Quince habitaciones: cinco por piso. `tipo` es la posición en TIPOS_SEMILLA. */
export const HABITACIONES_SEMILLA = [
  { numero: '101', piso: 1, tipo: 0 },
  { numero: '102', piso: 1, tipo: 0 },
  { numero: '103', piso: 1, tipo: 0 },
  { numero: '104', piso: 1, tipo: 0 },
  { numero: '105', piso: 1, tipo: 0, estado: EstadoHabitacion.Mantenimiento },
  { numero: '201', piso: 2, tipo: 0 },
  { numero: '202', piso: 2, tipo: 0, estado: EstadoHabitacion.Limpieza },
  { numero: '203', piso: 2, tipo: 1 },
  { numero: '204', piso: 2, tipo: 1 },
  { numero: '205', piso: 2, tipo: 1 },
  { numero: '301', piso: 3, tipo: 1 },
  { numero: '302', piso: 3, tipo: 1 },
  { numero: '303', piso: 3, tipo: 2 },
  { numero: '304', piso: 3, tipo: 2 },
  { numero: '305', piso: 3, tipo: 2 },
];
