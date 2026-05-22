import { IsNotEmpty, IsString } from 'class-validator';
import { TaskStatus } from '../../common/status.enum';
import { TaskPriority } from '../../common/priority.enum';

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
