import { model, Schema, Types } from 'mongoose';

export interface ITodo {
  title: string;
  description: string;
  completed: boolean;
  userId: Types.ObjectId;
  priority: 'low' | 'medium' | 'high';
}

const todoSchema = new Schema<ITodo>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    completed: { type: Boolean, default: false },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
  },
  { timestamps: true }
);

export const Todo = model<ITodo>('Todo', todoSchema);
