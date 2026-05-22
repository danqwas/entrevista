import { Module } from '@nestjs/common';

import { TasksServiceService } from './tasks-service.service';
import { TasksServiceRepository } from './repository/tasks-service.repository';

@Module({
  providers: [TasksServiceService, TasksServiceRepository],
  exports: [TasksServiceService],
})
export class TasksServiceModule {}
