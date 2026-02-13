import { Schema, model } from "mongoose";

export interface IBooking {
  _id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  eventDate?: Date;
  message: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  isRead: boolean;
}

const BookingSchema = new Schema<IBooking>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  serviceType: { type: String, required: true },
  eventDate: { type: String },
  message: { type: String, required: true },
  status: { type: String, enum: ["PENDING", "APPROVED", "REJECTED"], default: "PENDING" },
  isRead: {type: Boolean, default: false}
}, { timestamps: true, versionKey: false });

export const Booking = model<IBooking>("Booking", BookingSchema);
