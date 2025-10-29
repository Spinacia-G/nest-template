import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TransformInterceptor } from './shared/transform.interceptor';
import { Logger, ValidationPipe } from '@nestjs/common';
import { SuccessInterceptor } from './shared/success.interceptor';
import { AllExceptionsFilter } from './shared/http-exception.filter';

async function bootstrap() {
  const logger = new Logger();
  const port = process.env.PORT ?? 13766;
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  app.useGlobalFilters(new AllExceptionsFilter());

  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalInterceptors(new SuccessInterceptor());

  await app.listen(port);
  logger.log(`Application listening on port ${port}`);
}
bootstrap();
