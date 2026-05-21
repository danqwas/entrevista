import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-tasks-service.dto';
import { UpdateTaskDto } from './dto/update-tasks-service.dto';
import { TasksServiceRepository } from './repository/tasks-service.repository';

@Injectable()
export class TasksServiceService {
  constructor(private readonly tasksRepository: TasksServiceRepository) {}
  create(createTaskDto: CreateTaskDto) {
    return this.tasksRepository.create(createTaskDto);
  }

  findAll() {
    return this.tasksRepository.findAll();
  }

  findOne(id: number) {
    return this.tasksRepository.findOne(id);
  }

  update(id: number, updateTaskDto: UpdateTaskDto) {
    return this.tasksRepository.update(id, updateTaskDto);
  }

  remove(id: number) {
    return this.tasksRepository.remove(id);
  }
}
