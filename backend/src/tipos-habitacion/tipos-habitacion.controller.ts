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
} from '@nestjs/common';
import { ActualizarTipoHabitacionDto } from './dto/actualizar-tipo-habitacion.dto';
import { CrearTipoHabitacionDto } from './dto/crear-tipo-habitacion.dto';
import { TiposHabitacionService } from './tipos-habitacion.service';

@Controller('tipos-habitacion')
export class TiposHabitacionController {
  constructor(private readonly tipos: TiposHabitacionService) {}

  @Get()
  listar() {
    return this.tipos.listar();
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.tipos.obtener(id);
  }

  @Post()
  crear(@Body() datos: CrearTipoHabitacionDto) {
    return this.tipos.crear(datos);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: ActualizarTipoHabitacionDto,
  ) {
    return this.tipos.actualizar(id, datos);
  }

  @Delete(':id')
  @HttpCode(204)
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.tipos.eliminar(id);
  }
}
