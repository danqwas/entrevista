import { IsNotEmpty, IsString } from 'class-validator';

const enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

const enum TaskPriority {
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
  status!: TaskStatus;
  @IsNotEmpty()
  priority!: TaskPriority;
  @IsNotEmpty()
  assignedTo!: string;
}
