import { Document, Schema, model } from "mongoose";

export type IAlbumPhoto = {
    _id?: string;
    albumId: string;
    imageUrl: string;
    isFeatured: boolean;
    order: number;
    fileSizeMB: number;
}

const AlbumPhotoSchema = new Schema<IAlbumPhoto & Document>({
    albumId: { type: String, required: true },
    imageUrl: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    fileSizeMB: { type: Number },
}, { timestamps: true, versionKey: false });

export const AlbumPhoto = model<IAlbumPhoto>("AlbumPhoto", AlbumPhotoSchema);
export const Photo = model<IAlbumPhoto>("AlbumPhoto", AlbumPhotoSchema);
