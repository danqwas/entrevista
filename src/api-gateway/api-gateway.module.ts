import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { ApiGatewayController } from './api-gateway.controller';
import { TasksServiceService } from '../tasks-service/tasks-service.service';
import { TasksServiceRepository } from '../tasks-service/repository/tasks-service.repository';

import { EnvVars } from '../config/env.validaton';
import { TaskSchema } from './entities/tasks.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    MongooseModule.forRoot(EnvVars.MONGO_URL),

    MongooseModule.forFeature([
      {
        name: 'Task',
        schema: TaskSchema,
      },
    ]),
  ],
  controllers: [ApiGatewayController],
  providers: [TasksServiceService, TasksServiceRepository],
})
export class ApiGatewayModule {}
