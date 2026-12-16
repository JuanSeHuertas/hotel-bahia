import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposHabitacionModule } from '../tipos-habitacion/tipos-habitacion.module';
import { Habitacion } from './habitacion.entity';
import { HabitacionesController } from './habitaciones.controller';
import { HabitacionesService } from './habitaciones.service';

@Module({
  imports: [TypeOrmModule.forFeature([Habitacion]), TiposHabitacionModule],
  controllers: [HabitacionesController],
  providers: [HabitacionesService],
  exports: [HabitacionesService],
})
export class HabitacionesModule {}
