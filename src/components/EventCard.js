"use client";

import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";

const EventCard = ({ title, image, slug, location, date, time }) => {
  const imageSrc =
    typeof image === "string" && image.trim().length > 0 ? image.trim() : null;

  return (
    <Link
      href={`/event/${slug}`}
      id="event-card"
      onClick={() =>
        posthog.capture("event_card_clicked", {
          event_slug: slug,
          event_title: title,
          event_location: location,
        })
      }
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={title}
          width={410}
          height={300}
          className="poster"
        />
      ) : (
        <div className="poster bg-dark-100" aria-label={title} />
      )}

      <div className="flex flex-row gap-2 items-center">
        <Image
          src="/icons/pin.svg"
          alt="location"
          width={16}
          height={18}
          className="h-3.5 w-auto shrink-0"
        />

        <p>{location}</p>
      </div>

      <p className="title">{title}</p>

      <div className="datetime">
        <div className="items-center">
          <Image
            src="/icons/calendar.svg"
            alt="date"
            width={18}
            height={18}
            className="h-3.5 w-auto shrink-0"
          />

          <p>{date}</p>
        </div>
        <div className="items-center">
          <Image
            src="/icons/clock.svg"
            alt="time"
            width={16}
            height={16}
            className="h-3.5 w-auto shrink-0"
          />

          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
