import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTask } from './dto/update-api-gateway.dto';
import { TasksServiceService } from 'src/tasks-service/tasks-service.service';

@Controller('api-gateway')
export class ApiGatewayController {
  constructor(private readonly tasksService: TasksServiceService) {}

  @Post('tasks')
  createTask(@Body() CreateTaskDto: CreateTaskDto) {
    return this.tasksService.create(CreateTaskDto);
  }

  @Get('tasks')
  findAllTasks() {
    return this.tasksService.findAll();
  }

  @Get('tasks/:id')
  findOneTask(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  }

  @Patch('tasks/:id')
  updateTask(@Param('id') id: string, @Body() UpdateTask: UpdateTask) {
    return this.tasksService.update(+id, UpdateTask);
  }

  @Delete('tasks/:id')
  removeTask(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}
