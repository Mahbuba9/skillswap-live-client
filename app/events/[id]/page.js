import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUsers,
  FiUser,
} from "react-icons/fi";
import JoinButton from "../../components/JoinButton";
import { getTypeIcon } from "@/lib/eventTypes";
import { formatEventDate, formatEventTime } from "@/lib/format";

async function getEvent(id) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const event = await getEvent(id);
  return {
    title: event ? `${event.title} | SkillSwap Live` : "Event not found | SkillSwap Live",
  };
}

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const event = await getEvent(id);

  if (!event) notFound();

  const TypeIcon = getTypeIcon(event.eventType);
  const joined = event.joinedCount || 0;
  const hasLimit = event.seatLimit > 0;
  const seatsLeft = hasLimit ? event.seatLimit - joined : null;
  const isFull = hasLimit && seatsLeft <= 0;
  const percent = hasLimit ? Math.min(100, Math.round((joined / event.seatLimit) * 100)) : 0;

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <Link href="/events" className="btn btn-ghost btn-sm gap-2 mb-6">
        <FiArrowLeft /> Back to all events
      </Link>

      {/* Cover image */}
      <div className="relative h-64 sm:h-80 lg:h-[420px] rounded-box overflow-hidden bg-base-200">
        {event.thumbnail ? (
          <img
            src={event.thumbnail}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full grid place-items-center bg-gradient-to-br from-primary to-secondary text-primary-content text-7xl">
            <TypeIcon />
          </div>
        )}
        <span className="absolute top-4 left-4 badge badge-lg bg-base-100/90 border-0 gap-2 font-medium">
          <TypeIcon className="text-primary" /> {event.eventType}
        </span>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        {/* Left: details */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
            {event.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-3">
            <span className="badge badge-lg bg-base-200 border-base-300 gap-2">
              <FiCalendar className="text-primary" /> {formatEventDate(event.eventDate)}
            </span>
            <span className="badge badge-lg bg-base-200 border-base-300 gap-2">
              <FiClock className="text-primary" /> {formatEventTime(event.eventDate)}
            </span>
            <span className="badge badge-lg bg-base-200 border-base-300 gap-2">
              <FiMapPin className="text-primary" /> {event.location}
            </span>
          </div>

          <h2 className="mt-10 text-2xl font-bold">About this event</h2>
          <p className="mt-3 text-lg leading-relaxed opacity-80 whitespace-pre-line">
            {event.description}
          </p>

          <div className="mt-10 flex items-center gap-4 rounded-box bg-base-200 p-5">
            <span className="grid place-items-center w-12 h-12 rounded-full bg-primary text-primary-content text-xl">
              <FiUser />
            </span>
            <div>
              <p className="text-sm opacity-70">Hosted by</p>
              <p className="font-bold">{event.creatorName || "A SkillSwap Live member"}</p>
            </div>
          </div>
        </div>

        {/* Right: join card */}
        <aside>
          <div className="lg:sticky lg:top-24 rounded-box border border-base-300 bg-base-100 p-6 shadow-lg">
            <p className="text-sm font-semibold uppercase tracking-wide text-secondary">
              Volunteers
            </p>

            {hasLimit ? (
              <>
                <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
                  <FiUsers className="text-primary" /> {joined} / {event.seatLimit} joined
                </p>
                <progress
                  className="progress progress-primary w-full mt-4"
                  value={percent}
                  max="100"
                />
                <p className="mt-2 text-sm opacity-70">
                  {isFull ? "No seats left" : `${seatsLeft} seats left`}
                </p>
              </>
            ) : (
              <p className="mt-2 flex items-center gap-2 text-2xl font-bold">
                <FiUsers className="text-primary" /> {joined} joined
              </p>
            )}

            <div className="mt-6">
                            <JoinButton
                eventId={event._id}
                isFull={isFull}
                creatorEmail={event.creatorEmail}
                />
            </div>
            <p className="mt-3 text-center text-sm opacity-60">
              You need to be logged in to join.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}