import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { opcionesBaseDatos } from './base-datos/opciones';
import { Entorno, validarEntorno } from './config/entorno';
import { HabitacionesModule } from './habitaciones/habitaciones.module';
import { SaludModule } from './salud/salud.module';
import { TiposHabitacionModule } from './tipos-habitacion/tipos-habitacion.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validarEntorno }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Entorno, true>) =>
        opcionesBaseDatos(config.get('DATABASE_URL', { infer: true })),
    }),
    SaludModule,
    TiposHabitacionModule,
    HabitacionesModule,
  ],
})
export class AppModule {}
