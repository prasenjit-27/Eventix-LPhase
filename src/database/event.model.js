import "server-only";
import mongoose from "mongoose";

function slugify(value) {
  if (typeof value !== "string") {
    return "";
  }

  // Decompose accents and replace runs of punctuation with URL-safe separators.
  return value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function normalizeDate(value) {
  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Event date must be a valid date.");
  }

  const isoDate = /^(\d{4})-(\d{2})-(\d{2})(?:$|T)/.exec(value);
  if (isoDate) {
    const [, year, month, day] = isoDate;
    const parsedDate = new Date(
      Date.UTC(Number(year), Number(month) - 1, Number(day)),
    );
    if (
      parsedDate.getUTCFullYear() !== Number(year) ||
      parsedDate.getUTCMonth() !== Number(month) - 1 ||
      parsedDate.getUTCDate() !== Number(day)
    ) {
      throw new Error("Event date must be a valid date.");
    }

    return `${year}-${month}-${day}`;
  }

  // Use local calendar components for natural-language dates to avoid UTC day shifts.
  return [
    parsedDate.getFullYear(),
    String(parsedDate.getMonth() + 1).padStart(2, "0"),
    String(parsedDate.getDate()).padStart(2, "0"),
  ].join("-");
}

function normalizeClockTime(value) {
  const match = value.match(/^(\d{1,2})(?::([0-5]\d))?\s*(AM|PM)?$/i);
  if (!match) {
    throw new Error(
      "Event time must be a clock time such as 9:00 AM or 14:00.",
    );
  }

  let hour = Number(match[1]);
  const minute = match[2] ?? "00";
  const meridiem = match[3]?.toUpperCase();

  if (meridiem) {
    if (hour < 1 || hour > 12) {
      throw new Error("12-hour event times must use an hour from 1 to 12.");
    }
    hour = (hour % 12) + (meridiem === "PM" ? 12 : 0);
  } else if (hour > 23) {
    throw new Error("24-hour event times must use an hour from 0 to 23.");
  }

  return `${String(hour).padStart(2, "0")}:${minute}`;
}

function normalizeTime(value) {
  const times = value.split(/\s*(?:-|–|to)\s*/i);
  if (times.length < 1 || times.length > 2 || times.some((time) => !time)) {
    throw new Error(
      "Event time must contain one clock time or a start-end range.",
    );
  }

  // Store times in 24-hour HH:mm format, with ranges separated by a hyphen.
  return times.map(normalizeClockTime).join("-");
}

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      default: function () {
        return slugify(this.title);
      },
    },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    mode: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      enum: ["online", "offline", "hybrid"],
    },
    audience: { type: String, required: true, trim: true },
    agenda: {
      type: [{ type: String, trim: true }],
      required: true,
      default: undefined,
      validate: {
        validator: (items) =>
          Array.isArray(items) && items.length > 0 && items.every(Boolean),
        message: "Agenda must contain at least one non-empty item.",
      },
    },
    organizer: { type: String, required: true, trim: true },
    tags: {
      type: [{ type: String, trim: true }],
      required: true,
      default: undefined,
      validate: {
        validator: (items) =>
          Array.isArray(items) && items.length > 0 && items.every(Boolean),
        message: "Tags must contain at least one non-empty item.",
      },
    },
  },
  { timestamps: true },
);

eventSchema.pre("save", function () {
  if (this.isModified("title")) {
    // Keep existing slugs stable unless the title itself changes.
    const slug = slugify(this.title);
    if (!slug) {
      throw new Error(
        "Event title must contain letters or numbers to generate a slug.",
      );
    }
    this.slug = slug;
  }

  if (this.isModified("date")) {
    this.date = normalizeDate(this.date);
  }

  if (this.isModified("time")) {
    this.time = normalizeTime(this.time);
  }
});

const Event = mongoose.models.Event || mongoose.model("Event", eventSchema);

export default Event;
