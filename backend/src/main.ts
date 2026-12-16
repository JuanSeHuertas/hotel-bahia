import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Entorno } from './config/entorno';
import { configurarApp } from './configurar-app';

async function bootstrap() {
  const app = configurarApp(await NestFactory.create(AppModule));
  const config = app.get<ConfigService<Entorno, true>>(ConfigService);
  await app.listen(config.get('PORT', { infer: true }));
}
void bootstrap();
