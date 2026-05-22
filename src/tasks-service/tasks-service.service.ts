import { Injectable, NotFoundException } from '@nestjs/common';

import { TasksServiceRepository } from './repository/tasks-service.repository';
import { CreateTaskDto } from './dto/create-tasks-service.dto';
import { UpdateTaskDto } from './dto/update-tasks-service.dto';

@Injectable()
export class TasksServiceService {
  constructor(private readonly tasksRepository: TasksServiceRepository) {}

  async create(createTaskDto: CreateTaskDto) {
    return this.tasksRepository.create(createTaskDto);
  }

  async findAll() {
    return this.tasksRepository.findAll();
  }

  async findOne(id: string) {
    const task = await this.tasksRepository.findOne(id);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    const updatedTask = await this.tasksRepository.update(id, updateTaskDto);
    if (!updatedTask) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return updatedTask;
  }

  async remove(id: string) {
    const deletedTask = await this.tasksRepository.remove(id);
    if (!deletedTask) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
  }
}
