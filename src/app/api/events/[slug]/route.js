import connectToDatabase from "@/lib/mongodb";
import Event from "@/database/event.model.js";
import { NextResponse } from "next/server";

const SLUG_PATTERN = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;

export async function GET(_request, context) {
  try {
    const params = await context?.params;
    const slug = params?.slug;

    if (typeof slug !== "string" || !slug.trim()) {
      return NextResponse.json(
        { message: "A slug is required." },
        { status: 400 },
      );
    }

    if (!SLUG_PATTERN.test(slug)) {
      return NextResponse.json(
        { message: "The provided slug is invalid." },
        { status: 400 },
      );
    }

    await connectToDatabase();

    const event = await Event.findOne({ slug }).lean();

    if (!event) {
      return NextResponse.json(
        { message: "Event not found." },
        { status: 404 },
      );
    }

    return NextResponse.json({ message: "Event fetched successfully.", event });
  } catch (error) {
    console.error("Failed to fetch event by slug:", error);

    return NextResponse.json(
      { message: "An unexpected error occurred while fetching the event." },
      { status: 500 },
    );
  }
}
