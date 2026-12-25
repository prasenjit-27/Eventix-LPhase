import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { cacheLife } from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const Page = async () => {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${BASE_URL}/api/events`);
  const { events } = await response.json();

  return (
    <section>
      <h1 className="text-center mt-20">
        The Collection of All the Events You Need.
      </h1>
      <p className="text-center mt-10">
        Events, Hackathons all you need is here
      </p>

      <ExploreBtn />

      <div id="events" className="mt-20">
        <h3>Featured Events</h3>

        <ul className="events list-none mt-7">
          {events &&
            events.length > 0 &&
            events.map((event) => (
              <li key={event.title}>
                <EventCard {...event} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
