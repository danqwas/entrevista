import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { TaskStatus } from '../../common/status.enum';
import { TaskPriority } from '../../common/priority.enum';
@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title!: string;

  @Prop()
  description!: string;

  @Prop({
    type: String,
    enum: TaskStatus,
    default: TaskStatus.TODO,
    required: true,
  })
  status!: TaskStatus;

  @Prop({
    type: String,
    enum: TaskPriority,
    default: TaskPriority.MEDIUM,
    required: true,
  })
  priority!: TaskPriority;

  @Prop()
  assignedTo!: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
