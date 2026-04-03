import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const PORT = process.env.PORT || 3000;
const CORS_ALLOWED_ORIGINS = process.env.CORS_ALLOWED_ORIGINS || [
  'https://dasimaginare.netlify.app',
  'dasimaginare.netlify.app',
];

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: CORS_ALLOWED_ORIGINS,
    credentials: true,
  });
  await app.listen(PORT);
}
bootstrap();
