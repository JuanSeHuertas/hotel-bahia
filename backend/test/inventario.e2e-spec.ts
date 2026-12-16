import { NestExpressApplication } from '@nestjs/platform-express';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { crearApp, reiniciarDatos } from './crear-app';

describe('Inventario (e2e)', () => {
  let app: NestExpressApplication;
  let fuente: DataSource;
  const api = () => request(app.getHttpServer());

  beforeAll(async () => {
    ({ app, fuente } = await crearApp());
  });
  beforeEach(() => reiniciarDatos(fuente));
  afterAll(() => app.close());

  const tipoNuevo = {
    nombre: 'Cabaña',
    descripcion: 'Cabaña independiente junto al muelle.',
    capacidad: 6,
    tarifaNoche: 700000,
    amenidades: ['Cocina'],
    imagenes: ['https://ejemplo.com/cabana.jpg'],
  };

  it('GET /health confirma que hay conexión con la base de datos', () =>
    api().get('/health').expect(200, { estado: 'ok', baseDatos: 'ok' }));

  it('la instalación inicial trae 3 tipos y 15 habitaciones', async () => {
    const tipos = await api().get('/tipos-habitacion').expect(200);
    const habitaciones = await api().get('/habitaciones').expect(200);

    expect(tipos.body).toHaveLength(3);
    expect(habitaciones.body).toHaveLength(15);
  });

  describe('tipos de habitación', () => {
    it('crea, consulta, edita y elimina un tipo', async () => {
      const creado = await api()
        .post('/tipos-habitacion')
        .send(tipoNuevo)
        .expect(201);
      const { id } = creado.body as { id: number };

      await api()
        .patch(`/tipos-habitacion/${id}`)
        .send({ tarifaNoche: 650000 })
        .expect(200);
      await api()
        .get(`/tipos-habitacion/${id}`)
        .expect(200, { ...tipoNuevo, id, tarifaNoche: 650000 });
      await api().delete(`/tipos-habitacion/${id}`).expect(204);
      await api().get(`/tipos-habitacion/${id}`).expect(404);
    });

    it('rechaza un nombre repetido', async () => {
      const respuesta = await api()
        .post('/tipos-habitacion')
        .send({ ...tipoNuevo, nombre: 'Suite Bahía' })
        .expect(409);

      expect(respuesta.body).toMatchObject({
        message: 'Ya existe un tipo de habitación con ese nombre',
      });
    });

    it('no elimina un tipo que tiene habitaciones', () =>
      api().delete('/tipos-habitacion/1').expect(409));

    it.each([
      ['capacidad cero', { capacidad: 0 }],
      ['tarifa negativa', { tarifaNoche: -1 }],
      ['nombre vacío', { nombre: '' }],
      ['una imagen con javascript:', { imagenes: ['javascript:alert(1)'] }],
      ['un campo que no existe', { descuento: 10 }],
    ])('rechaza %s', (_caso, cambio) =>
      api()
        .post('/tipos-habitacion')
        .send({ ...tipoNuevo, ...cambio })
        .expect(400),
    );
  });

  describe('habitaciones', () => {
    it('crea una habitación disponible e incluye su tipo', async () => {
      const respuesta = await api()
        .post('/habitaciones')
        .send({ numero: '306', piso: 3, tipoId: 3 })
        .expect(201);

      expect(respuesta.body).toMatchObject({
        numero: '306',
        estado: 'Disponible',
        tipo: { nombre: 'Suite Bahía' },
      });
    });

    it('cambiar el número conserva el estado operativo', async () => {
      await api()
        .patch('/habitaciones/1')
        .send({ estado: 'En mantenimiento' })
        .expect(200);

      const respuesta = await api()
        .patch('/habitaciones/1')
        .send({ numero: '101A' })
        .expect(200);

      expect(respuesta.body).toMatchObject({
        numero: '101A',
        estado: 'En mantenimiento',
      });
    });

    it('cambia el tipo de una habitación', async () => {
      await api().patch('/habitaciones/1').send({ tipoId: 2 }).expect(200);

      const respuesta = await api().get('/habitaciones/1').expect(200);
      expect(respuesta.body).toMatchObject({
        tipoId: 2,
        tipo: { nombre: 'Familiar Vista al Mar' },
      });
    });

    it('filtra por tipo y por estado', async () => {
      const respuesta = await api()
        .get('/habitaciones')
        .query({ tipoId: 1, estado: 'En mantenimiento' })
        .expect(200);

      expect(respuesta.body).toMatchObject([{ numero: '105' }]);
    });

    it('elimina una habitación sin reservas', async () => {
      await api().delete('/habitaciones/1').expect(204);
      await api().get('/habitaciones/1').expect(404);
    });

    it('no elimina una habitación con reservas', async () => {
      await fuente.query(
        `INSERT INTO reserva (habitacion_id, entrada, salida)
         VALUES (1, '2999-01-10', '2999-01-12')`,
      );
      await api().delete('/habitaciones/1').expect(409);
    });

    it('rechaza un número repetido', () =>
      api()
        .post('/habitaciones')
        .send({ numero: '101', piso: 1, tipoId: 1 })
        .expect(409));

    it.each(['Rota', null])('rechaza el estado %s', (estado) =>
      api().patch('/habitaciones/1').send({ estado }).expect(400),
    );

    it('responde 404 si el tipo no existe', () =>
      api()
        .post('/habitaciones')
        .send({ numero: '306', piso: 3, tipoId: 99 })
        .expect(404));
  });
});
