import Image from "next/image";
import Link from "next/link";

const EventCard = ({ title, image, slug, location, date, time }) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />

      <div className="flex flex-row">
        <Image
          src="/icons/pin.svg"
          alt="location"
          width={14}
          height={14}
        ></Image>

        <p className="pl-2">{location}</p>
      </div>

      <p className="title">{title}</p>

      <div className="datetime">

        <div>
          <Image src={"icons/calendar.svg"} alt="date" width={14} height={14}></Image>

          <p>{date}</p>
        </div>
        <div>
          <Image src={"icons/clock.svg"} alt="time" width={14} height={14}></Image>

          <p>{time}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
