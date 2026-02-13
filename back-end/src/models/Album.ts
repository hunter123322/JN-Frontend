import mongoose, { Document, Schema, model, Model } from "mongoose";

export interface IAlbum {
  _id: string;
  title: string;
  clientName: string;
  category: "Wedding" | "Event" | "Portrait" | "SchoolID" | "Custom";
  coverUrl: string;
  accessCode: string;
  isGold: boolean;
  externalUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

const AlbumSchema = new Schema<IAlbum & Document>({
  title: { type: String, required: true },
  clientName: { type: String, required: true },
  category: { type: String, enum: ["Wedding", "Event", "Portrait", "SchoolID", "Custom"], required: true },
  coverUrl: { type: String },
  accessCode: { type: String },
  isGold: { type: Boolean, default: false },
  externalUrl: { type: String },
}, { timestamps: true, versionKey: false });

export const Album: Model<IAlbum> =
  mongoose.models.Album || mongoose.model<IAlbum>("Album", AlbumSchema);
