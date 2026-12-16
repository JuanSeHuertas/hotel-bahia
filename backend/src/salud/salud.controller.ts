import {
  Controller,
  Get,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller('health')
export class SaludController {
  private readonly logger = new Logger(SaludController.name);

  constructor(private readonly fuente: DataSource) {}

  /** Responde 200 solo si la aplicación puede consultar su base de datos. */
  @Get()
  async revisar() {
    try {
      await this.fuente.query('SELECT 1');
    } catch (error) {
      this.logger.error('La base de datos no responde', error);
      throw new ServiceUnavailableException({
        estado: 'error',
        baseDatos: 'sin conexión',
      });
    }
    return { estado: 'ok', baseDatos: 'ok' };
  }
}
