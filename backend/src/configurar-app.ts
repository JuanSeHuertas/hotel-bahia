import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpAdapterHost } from '@nestjs/core';
import { ErroresBdFilter } from './comun/errores-bd.filter';
import { Entorno } from './config/entorno';

/** Ajustes globales. Los usan main.ts y las pruebas e2e, para que prueben lo mismo. */
export function configurarApp(app: INestApplication): INestApplication {
  const config = app.get<ConfigService<Entorno, true>>(ConfigService);

  app.enableCors({ origin: config.get('FRONTEND_ORIGIN', { infer: true }) });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(
    new ErroresBdFilter(app.get(HttpAdapterHost).httpAdapter),
  );
  app.enableShutdownHooks();
  return app;
}
