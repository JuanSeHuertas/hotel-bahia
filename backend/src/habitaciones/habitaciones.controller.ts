import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ActualizarHabitacionDto } from './dto/actualizar-habitacion.dto';
import { CrearHabitacionDto } from './dto/crear-habitacion.dto';
import { FiltroHabitacionesDto } from './dto/filtro-habitaciones.dto';
import { HabitacionesService } from './habitaciones.service';

@Controller('habitaciones')
export class HabitacionesController {
  constructor(private readonly habitaciones: HabitacionesService) {}

  @Get()
  listar(@Query() filtro: FiltroHabitacionesDto) {
    return this.habitaciones.listar(filtro);
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.habitaciones.obtener(id);
  }

  @Post()
  crear(@Body() datos: CrearHabitacionDto) {
    return this.habitaciones.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarHabitacionDto,
  ) {
    return this.habitaciones.actualizar(id, datos);
  }

  @Delete(':id')
  @HttpCode(204)
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.habitaciones.eliminar(id);
  }
}
