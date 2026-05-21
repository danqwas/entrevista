import { CreateTaskDto } from 'src/api-gateway/dto/create-task.dto';
import { ITasksServiceRepository } from './tasks-service-interface.repository';

export class TasksServiceRepository implements ITasksServiceRepository {
  findAll(): Promise<any[]> {
    throw new Error('Method not implemented.');
  }
  findOne(id: number): Promise<any> {
    throw new Error('Method not implemented.');
  }
  create(createTasksServiceDto: CreateTaskDto): Promise<any> {
    throw new Error('Method not implemented.');
  }
  update(id: number, updateTasksServiceDto: any): Promise<any> {
    throw new Error('Method not implemented.');
  }
  remove(id: number): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
