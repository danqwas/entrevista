import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ITasksServiceRepository } from './tasks-service-interface.repository';
import { Task } from '../entities/tasks-service.schema';
import { UpdateTaskDto } from '../dto/update-tasks-service.dto';
import { CreateTaskDto } from '../dto/create-tasks-service.dto';

@Injectable()
export class TasksServiceRepository implements ITasksServiceRepository {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<Task>,
  ) {}

  async findAll(): Promise<Task[]> {
    return await this.taskModel.find().exec();
  }

  async findOne(id: string): Promise<Task | null> {
    return await this.taskModel.findById(id).exec();
  }

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const newTask = new this.taskModel(createTaskDto);
    return await newTask.save();
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task | null> {
    return await this.taskModel
      .findByIdAndUpdate(id, updateTaskDto, { returnDocument: 'after' })
      .exec();
  }

  async remove(id: string): Promise<Task | null> {
    return await this.taskModel.findByIdAndDelete(id).exec();
  }
}
