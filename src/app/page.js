import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";
import React from "react";



const page = () => {
  return (
    <section>
      <h1 className="text-center mt-20">
        The Collection of All the Events You Need.
      </h1>
      <p className="text-center mt-10">
        Events, Hackathons all you need is here
      </p>

      <ExploreBtn />

      <div className="mt-20">
        <h3>Featured Events</h3>

        <ul className="events list-none mt-7">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
