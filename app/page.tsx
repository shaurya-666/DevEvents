import { Suspense } from "react";
import { cacheLife, io } from "next/cache";
import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import connectDB from "@/lib/mongodb";
import Event from "@/database/event.model";

async function FeaturedEvents() {
  await io();
  await connectDB();
  const events = await Event.find().sort({ createdAt: -1 });

  if (events.length === 0) {
    return <p>No events available yet.</p>;
  }

  return (
    <ul className="events">
      {events.map((event) => (
        <li key={event.slug}>
          <EventCard
            title={event.title}
            image={event.image}
            slug={event.slug}
            location={event.location}
            date={event.date}
            time={event.time}
          />
        </li>
      ))}
    </ul>
  );
}

const Page = async () => {
  'use cache';
  cacheLife("hours");
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every <br />
        Dev Event You Can&apos;t Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place
      </p>

      <ExploreBtn />

      <div id="events" className="mt-20 space-y-7 scroll-mt-24">
        <h3>Featured Events</h3>
        <Suspense fallback={<p>Loading events...</p>}>
          <FeaturedEvents />
        </Suspense>
      </div>
    </section>
  );
};

export default Page;
