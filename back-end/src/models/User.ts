import { Document, Schema, model } from "mongoose";

export interface IUser {
  _id: string;
  username: string;
  email: string;
  passwordHash: string;
  role: "ADMIN" | "DEVELOPER";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser & Document>({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["ADMIN", "DEVELOPER"], required: true },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const User = model<IUser>("User", UserSchema);
