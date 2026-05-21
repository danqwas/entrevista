import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title!: string;

  @Prop()
  description!: string;

  @Prop()
  status!: string;

  @Prop()
  priority!: number;

  @Prop()
  assignedTo!: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
