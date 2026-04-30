import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  app.enableCors({
    origin: 'http://localhost:3001', // 요청을 허용할 origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // 필요한 경우 쿠키 허용
  });
  await app.listen(process.env.PORT ?? 4000, '0.0.0.0');
}
bootstrap();
