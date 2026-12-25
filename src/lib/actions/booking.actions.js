"use server";

import Booking from "@/database/booking.model";
import connectToDatabase from "@/lib/mongodb";

export const createBooking = async ({ eventId, slug, email }) => {
  try {
    await connectToDatabase();

    await Booking.create({ eventId, slug, email });

    return { success: true };
  } catch (e) {
    console.error("create booking failed", e);
    return { success: false };
  }
};
