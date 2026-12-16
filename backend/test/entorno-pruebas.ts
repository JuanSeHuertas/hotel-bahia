// Las pruebas e2e borran los datos: usan siempre su propia base de datos.
process.env.DATABASE_URL =
  process.env.DATABASE_URL_PRUEBAS ??
  'postgres://hotel@localhost:5433/hotel_test';
