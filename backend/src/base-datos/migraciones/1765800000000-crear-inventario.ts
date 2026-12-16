import { MigrationInterface, QueryRunner } from 'typeorm';

export class CrearInventario1765800000000 implements MigrationInterface {
  name = 'CrearInventario1765800000000';

  async up(consulta: QueryRunner): Promise<void> {
    await consulta.query(`
      CREATE TABLE tipo_habitacion (
        id           integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        nombre       varchar(60) NOT NULL CONSTRAINT uq_tipo_nombre UNIQUE,
        descripcion  text        NOT NULL,
        capacidad    integer     NOT NULL CHECK (capacidad > 0),
        tarifa_noche integer     NOT NULL CHECK (tarifa_noche > 0),
        amenidades   text[]      NOT NULL DEFAULT '{}',
        imagenes     text[]      NOT NULL DEFAULT '{}'
      )
    `);

    await consulta.query(`
      CREATE TYPE estado_habitacion AS ENUM
        ('Disponible', 'Ocupada', 'En limpieza', 'En mantenimiento')
    `);
    await consulta.query(`
      CREATE TABLE habitacion (
        id      integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        numero  varchar(10) NOT NULL CONSTRAINT uq_habitacion_numero UNIQUE,
        piso    integer     NOT NULL,
        estado  estado_habitacion NOT NULL DEFAULT 'Disponible',
        tipo_id integer     NOT NULL
          CONSTRAINT fk_habitacion_tipo REFERENCES tipo_habitacion (id)
      )
    `);
    await consulta.query(
      `CREATE INDEX ix_habitacion_tipo ON habitacion (tipo_id)`,
    );

    // Lo mínimo para que el catálogo filtre por fechas. Los datos del huésped,
    // el código y el total llegan con RF-03, en otra migración.
    await consulta.query(`
      CREATE TYPE estado_reserva AS ENUM
        ('Pendiente', 'Confirmada', 'En curso', 'Finalizada', 'Cancelada')
    `);
    await consulta.query(`
      CREATE TABLE reserva (
        id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        habitacion_id integer NOT NULL
          CONSTRAINT fk_reserva_habitacion REFERENCES habitacion (id),
        entrada       date    NOT NULL,
        salida        date    NOT NULL,
        estado        estado_reserva NOT NULL DEFAULT 'Pendiente',
        CONSTRAINT ck_reserva_fechas CHECK (salida > entrada)
      )
    `);
    await consulta.query(
      `CREATE INDEX ix_reserva_habitacion_fechas ON reserva (habitacion_id, entrada, salida)`,
    );
  }

  async down(consulta: QueryRunner): Promise<void> {
    await consulta.query(`DROP TABLE reserva`);
    await consulta.query(`DROP TYPE estado_reserva`);
    await consulta.query(`DROP TABLE habitacion`);
    await consulta.query(`DROP TYPE estado_habitacion`);
    await consulta.query(`DROP TABLE tipo_habitacion`);
  }
}
