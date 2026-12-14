import Link from "next/link";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import SectionHeading from "../SectionHeading";
import EventCard from "../EventCard";

async function getUpcomingEvents() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events?limit=6`, {
      cache: "no-store", // always show the latest events
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return []; // server offline: show the empty state instead of crashing
  }
}

export default async function UpcomingEvents() {
  const events = await getUpcomingEvents();

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          eyebrow="Happening soon"
          title="Upcoming events near you"
          subtitle="The next six community events, sorted by date. Pick one and lend a hand."
        />

        {events.length === 0 ? (
          <div className="max-w-md mx-auto text-center rounded-box border border-dashed border-base-300 p-10">
            <FiCalendar className="mx-auto text-4xl text-primary" />
            <p className="mt-4 text-lg font-semibold">No upcoming events yet</p>
            <p className="mt-1 opacity-70">Be the first to host one in your area.</p>
            <Link href="/create-event" className="btn btn-primary mt-6">
              Create an Event
            </Link>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/events" className="btn btn-secondary btn-lg">
                See All Upcoming Events <FiArrowRight />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}