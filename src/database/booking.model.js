import "server-only";
import mongoose from "mongoose";
import Event from "./event.model.js";

const bookingSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: "Enter a valid email address.",
      },
    },
  },
  { timestamps: true },
);

bookingSchema.index({ eventId: 1 });
bookingSchema.index({ eventId: 1, createdAt: -1 });
bookingSchema.index({ email: 1 });
bookingSchema.index(
  { eventId: 1, email: 1 },
  { unique: true, name: "uniq_event_email" },
);

bookingSchema.pre("save", async function () {
  // Reject bookings that reference an event not present in the database.
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error("Cannot create booking: the referenced event does not exist.");
  }
});

const Booking =
  mongoose.models.Booking || mongoose.model("Booking", bookingSchema);

export default Booking;
