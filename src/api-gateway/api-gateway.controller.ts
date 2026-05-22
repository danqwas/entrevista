import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { TasksServiceService } from '../tasks-service/tasks-service.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('api-gateway')
export class ApiGatewayController {
  constructor(private readonly tasksService: TasksServiceService) {}

  @Post('tasks')
  createTask(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Get('tasks')
  findAllTasks() {
    return this.tasksService.findAll();
  }

  @Get('tasks/:id')
  findOneTask(@Param('id') id: string) {
    return this.tasksService.findOne(id);
  }

  @Patch('tasks/:id')
  updateTask(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(id, updateTaskDto);
  }

  @Delete('tasks/:id')
  removeTask(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }
}
