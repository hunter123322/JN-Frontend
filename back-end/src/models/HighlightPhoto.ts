import { Document, Schema, model } from "mongoose";

export interface IHighlightPhoto {
  _id: string;
  imageUrl: string;
  isActive: boolean;
  order: number;
  type: "master" | "normal";
  fileSizeMB: number;
  caption: string
}

const HighlightPhotoSchema = new Schema<IHighlightPhoto & Document>({
  imageUrl: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  type: {type: String, required: true},
  caption: {type: String},
  fileSizeMB: {type: Number}
}, {timestamps: true, versionKey: false});

export const HighlightPhoto = model<IHighlightPhoto>("HighlightPhoto", HighlightPhotoSchema);
