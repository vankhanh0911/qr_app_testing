import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { env } from '@qr-generator/config';
import cookieParser from 'cookie-parser';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { NestExpressApplication } from '@nestjs/platform-express';
import bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const uploadDir = join(process.cwd(), 'uploads');
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true });
  }
  const allowedOrigins = [
    env.NEXTAUTH_URL,
    env.TRACKING_BASE_URL,
    ...(env.CORS_ALLOWED_ORIGINS?.split(',')
      .map((value) => value.trim())
      .filter(Boolean) ?? []),
  ];
  const allowedSet = new Set(allowedOrigins.filter(Boolean));
  app.useStaticAssets(uploadDir, {
    prefix: '/uploads/',
    setHeaders: (res) => {
      const origin = res.req?.headers?.origin;
      if (origin && (allowedSet.has(origin) || allowedSet.has('*'))) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Vary', 'Origin');
      }
    },
  });
  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedSet.has(origin) || allowedSet.has('*')) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`), false);
    },
    credentials: true,
  });
  app.use(cookieParser());
  app.setGlobalPrefix('api');
  app.use(bodyParser.json({ limit: '100mb' }));
  app.use(bodyParser.urlencoded({ limit: '100mb', extended: true }));
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: true,
    })
  );

  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  console.log(`🚀 API ready on http://localhost:${port} (env: ${env.NODE_ENV})`);
}

bootstrap();
