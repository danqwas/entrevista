import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { EnvVars } from './config/env.validaton';
import { TasksServiceService } from 'src/tasks-service/tasks-service.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TasksServiceRepository } from 'src/tasks-service/repository/tasks-service.repository';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URL'),
      }),
    }),
    MongooseModule.forFeature([]),
  ],
  controllers: [ApiGatewayController],
  providers: [TasksServiceService, TasksServiceRepository],
})
export class ApiGatewayModule {
  constructor() {
    console.log('API Gateway Module initialized');
    console.log(`Connected to MongoDB at ${EnvVars.mongoUrl}`);
  }
}
