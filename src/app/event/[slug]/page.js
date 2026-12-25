import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailItem = ({ icon, alt, label }) => {
  return (
    <div className="flex-row-gap-2 items-center">
      <Image src={icon} alt={alt} width={17} height={17} />
      <p>{label}</p>
    </div>
  );
};

const EventAgenda = ({ agendaItems }) => {
  return (

    <div className="agenda">

      <h2>Agenda</h2>
      <ul>

        {agendaItems.map((item) =>{

          <li key={item}>{item}</li>
        })}
        
      </ul>

    </div>
  )
};

const EventTags = ({tags}) =>{

  return (

    <div className="flex flex-row gap-1.5 flex-wrap">

      {tags.map((tag)=>{

        <div className="pill" key={tag}>{tag}</div>
      })}

    </div>
  )
}

const page = async ({ params }) => {
  const { slug } = await params;
  const request = await fetch(`${BASE_URL}/api/events/${slug}`, {
    cache: "no-store",
  });

  const { event } = await request.json();

  const {
    description,
    title,
    image,
    overview,
    date,
    time,
    location,
    mode,
    agenda,
    audience,
    tags,
    organizer
  } = event;

  if (!description) return notFound();

  return (
    <section id="event">
      <div className="header">
        <h1>Event Description</h1>
        <p className="text-center mt-10">{description}</p>
      </div>

      <div className="event-details">
        {/* Left side */}

        <div className="content">
          <Image
            src={image}
            alt="Event Banner"
            width={800}
            height={800}
            className="banner"
          />

          <section className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>
          </section>

          <section className="flex-col-gap-2">
            <h2>Event Details</h2>

            <EventDetailItem
              icon="/icons/calendar.svg"
              alt={"calendar"}
              label={date}
            />
            <EventDetailItem
              icon="/icons/clock.svg"
              alt={"clock"}
              label={time}
            />
            <EventDetailItem
              icon="/icons/pin.svg"
              alt={"pin"}
              label={location}
            />
            <EventDetailItem icon="/icons/mode.svg" alt={"mode"} label={mode} />
            <EventDetailItem
              icon="/icons/audience.svg"
              alt={"audience"}
              label={agenda}
            />
          </section>

          <EventAgenda agendaItems={JSON.parse(agenda[0])}/>

          <section className="flex-col-gap-2">

            <h2>About the organizer</h2>
            <p>{organizer}</p>



          </section>

          <EventTags tags={JSON.parse(tags[0])}/>
        </div>

        {/* Right side */}
      </div>
    </section>
  );
};

export default page;
