"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiCheckCircle, FiCalendar } from "react-icons/fi";
import EventCard from "../../components/EventCard";
import { authFetch } from "@/lib/api";

export default function JoinedEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authFetch("/my-joins")
      .then(setEvents)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8 flex items-start gap-4">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-success text-success-content text-2xl shrink-0">
          <FiCheckCircle />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Events you joined</h1>
          <p className="mt-2 opacity-75">
            {loading ? "Loading your events..." : `${events.length} events, sorted by date`}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton h-96 w-full rounded-box" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="max-w-md mx-auto text-center rounded-box border border-dashed border-base-300 p-10">
          <FiCalendar className="mx-auto text-4xl text-primary" />
          <p className="mt-4 text-lg font-semibold">You haven't joined any events yet</p>
          <p className="mt-1 opacity-70">Find one near you and lend a hand.</p>
          <Link href="/events" className="btn btn-primary mt-6">
            Browse Upcoming Events
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </main>
  );
}