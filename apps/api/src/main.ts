import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
  const configService = app.get(ConfigService);
  const origin = configService.get<string>('CORS_ORIGIN', 'http://localhost:3000');

  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(cors, { origin, credentials: true });
  await app.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute'
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true
    })
  );

  app.setGlobalPrefix('api');

  const swaggerConfig = new DocumentBuilder()
    .setTitle('IA-PEDAGO API')
    .setDescription('API multi-tenant pour la plateforme IA-PEDAGO')
    .setVersion('0.1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('/api/docs', app, document);

  const port = configService.get<number>('PORT', 3001);
  await app.listen({ port, host: '0.0.0.0' });
}

bootstrap();
