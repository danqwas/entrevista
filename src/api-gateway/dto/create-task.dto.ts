import { IsNotEmpty, IsString } from 'class-validator';

const enum TaskStatusAPI {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

const enum TaskPriorityAPI {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}
export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  title!: string;
  @IsNotEmpty()
  @IsString()
  description!: string;
  @IsNotEmpty()
  status!: TaskStatusAPI;
  @IsNotEmpty()
  priority!: TaskPriorityAPI;
  @IsNotEmpty()
  assignedTo!: string;
}
