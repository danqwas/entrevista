import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TasksServiceService } from './tasks-service.service';
import { CreateTasksServiceDto } from './dto/create-tasks-service.dto';
import { UpdateTasksServiceDto } from './dto/update-tasks-service.dto';

@Controller('tasks-service')
export class TasksServiceController {
  constructor(private readonly tasksServiceService: TasksServiceService) {}

  @Post()
  create(@Body() createTasksServiceDto: CreateTasksServiceDto) {
    return this.tasksServiceService.create(createTasksServiceDto);
  }

  @Get()
  findAll() {
    return this.tasksServiceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksServiceService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTasksServiceDto: UpdateTasksServiceDto) {
    return this.tasksServiceService.update(+id, updateTasksServiceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksServiceService.remove(+id);
  }
}
