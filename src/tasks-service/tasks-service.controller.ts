import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { TasksServiceService } from './tasks-service.service';
import { CreateTaskDto } from './dto/create-tasks-service.dto';
import { UpdateTaskDto } from './dto/update-tasks-service.dto';

@Controller('tasks-service')
export class TasksServiceController {
  constructor(private readonly tasksServiceService: TasksServiceService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksServiceService.create(createTaskDto);
  }

  @Get()
  findAll() {
    return this.tasksServiceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksServiceService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksServiceService.update(id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksServiceService.remove(id);
  }
}
