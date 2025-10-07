import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const nodeEnv = configService.get<string>('NODE_ENV', 'development');
  const port = configService.get<number>('PORT', 3001);

  if (nodeEnv === 'production') {
    app.enableCors({
      origin: [
        'http://backend_example.io', 
        'https://backend_example.io', 
        'http://app.backend_example.io', 
        'https://app.backend_example.io',
        'http://api.backend_example.io', 
        'https://api.backend_example.io',
        'http://www.backend_example.io', 
        'https://www.backend_example.io',
      ],
      methods: 'GET,POST,PUT,PATCH,DELETE',
      allowedHeaders: 'Content-Type, Authorization',
      credentials: true,
    });
  } else {
    app.enableCors({
      origin: true,
      methods: 'GET,POST,PUT,PATCH,DELETE',
      allowedHeaders: 'Content-Type, Authorization',
      credentials: true,
    });
  }

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));

  app.setGlobalPrefix('api/v1');

  app.use(cookieParser());

  await app.listen(port, 'localhost');
  console.log(`Server started on http://localhost:${port} in ${nodeEnv} mode`);
}

bootstrap().catch(console.error);
