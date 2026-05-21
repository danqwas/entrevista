export interface ITasksServiceRepository {
  findAll(): Promise<any[]>;
  findOne(id: number): Promise<any>;
  create(createTasksServiceDto: any): Promise<any>;
  update(id: number, updateTasksServiceDto: any): Promise<any>;
  remove(id: number): Promise<void>;
}
