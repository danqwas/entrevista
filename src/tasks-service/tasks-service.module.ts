import { Module } from '@nestjs/common';
import { TasksServiceService } from './tasks-service.service';
import { TasksServiceRepository } from './repository/tasks-service.repository';

@Module({
  controllers: [],
  providers: [TasksServiceService, TasksServiceRepository],
  exports: [TasksServiceService, TasksServiceRepository],
})
export class TasksServiceModule {}
