import { model, Schema } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  password: string;
  avatar?: string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    avatar: { type: String, trim: true },
  },
  { timestamps: true }
);

export const User = model<IUser>('User', userSchema);
