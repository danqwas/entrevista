import { NestFactory } from '@nestjs/core';
import { ApiGatewayModule } from './api-gateway/api-gateway.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');

  const app = await NestFactory.create(ApiGatewayModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  logger.log('Starting API Gateway...');
  logger.log(`Listening on DATABASE ${process.env.MONGO_URL}`);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
