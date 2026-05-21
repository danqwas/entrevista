import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-tasks-service.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
