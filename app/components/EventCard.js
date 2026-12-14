import Link from "next/link";
import { FiMapPin, FiCalendar, FiUsers, FiArrowRight } from "react-icons/fi";
import { getTypeIcon } from "@/lib/eventTypes";
import { formatEventDate, formatEventTime } from "@/lib/format";

export default function EventCard({ event }) {
  const TypeIcon = getTypeIcon(event.eventType);
  const seatsLeft =
    event.seatLimit > 0 ? event.seatLimit - (event.joinedCount || 0) : null;

  return (
    <article className="group h-full flex flex-col rounded-box overflow-hidden bg-base-100 border border-base-300 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Thumbnail */}
      <div className="relative h-52 overflow-hidden bg-base-200">
        {event.thumbnail ? (
          <img
            src={event.thumbnail}
            alt={event.title}
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full grid place-items-center bg-gradient-to-br from-primary to-secondary text-primary-content text-5xl">
            <TypeIcon />
          </div>
        )}
        <span className="absolute top-3 left-3 badge badge-lg bg-base-100/90 border-0 gap-2 font-medium">
          <TypeIcon className="text-primary" /> {event.eventType}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-secondary">
          <FiCalendar /> {formatEventDate(event.eventDate)} ·{" "}
          {formatEventTime(event.eventDate)}
        </p>
        <h3 className="mt-2 text-xl font-bold leading-snug line-clamp-2">
          {event.title}
        </h3>
        <p className="mt-2 flex items-center gap-2 opacity-75">
          <FiMapPin className="shrink-0" />
          <span className="truncate">{event.location}</span>
        </p>

        {seatsLeft !== null && (
          <p className="mt-2 flex items-center gap-2 text-sm opacity-75">
            <FiUsers className="shrink-0" />
            {seatsLeft > 0 ? `${seatsLeft} of ${event.seatLimit} seats left` : "Event is full"}
          </p>
        )}

        <div className="mt-auto pt-6">
          <Link
            href={`/events/${event._id}`}
            className="btn btn-primary btn-outline w-full"
          >
            View Event <FiArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}