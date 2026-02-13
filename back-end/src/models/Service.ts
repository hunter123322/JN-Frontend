import { Schema, model } from "mongoose";

export interface IService {
  _id: string;
  name: string;
  description: string;
  price: number;
  createdAt: Date;
}

const ServiceSchema = new Schema<IService>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});

export const Service = model<IService>("Service", ServiceSchema);

export interface IAbout {
  _id: string;
  content: string;
  updatedAt: Date;
}

const AboutSchema = new Schema<IAbout>({
  content: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export const About = model<IAbout>("About", AboutSchema);
