import { CreateTaskDto } from '../dto/create-tasks-service.dto';
import { UpdateTaskDto } from '../dto/update-tasks-service.dto';
import { Task } from '../entities/tasks-service.schema';

export interface ITasksServiceRepository {
  findAll(): Promise<Task[]>;
  findOne(id: string): Promise<Task | null>;
  create(createTaskDto: CreateTaskDto): Promise<Task>;
  update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task | null>;
  remove(id: string): Promise<Task | null>;
}
