import mongoose, { Schema, Types, type Model } from "mongoose"
import { Event } from "./event.model"

export interface BookingDocument {
  eventId: Types.ObjectId
  email: string
  createdAt?: Date
  updatedAt?: Date
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const bookingSchema = new Schema<BookingDocument>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (email: string) => emailPattern.test(email),
        message: "Email must be a valid email address",
      },
    },
  },
  { timestamps: true }
)

bookingSchema.index({ eventId: 1 })

bookingSchema.pre("save", async function () {
  // Check the referenced event before persisting a booking.
  const eventExists = await Event.exists({ _id: this.eventId })
  if (!eventExists) {
    throw new Error("Cannot create a booking for an event that does not exist")
  }
})

const existingBookingModel = mongoose.models.Booking as
  | Model<BookingDocument>
  | undefined

export const Booking =
  existingBookingModel ?? mongoose.model<BookingDocument>("Booking", bookingSchema)
