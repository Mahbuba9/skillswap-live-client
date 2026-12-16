"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FiSearch, FiX, FiCalendar } from "react-icons/fi";
import EventCard from "./EventCard";
import { EVENT_TYPES } from "@/lib/eventTypes";

export default function EventsBrowser({ events }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      const matchesType = type === "All" || event.eventType === type;
      const matchesQuery =
        !q ||
        event.title?.toLowerCase().includes(q) ||
        event.location?.toLowerCase().includes(q);
      return matchesType && matchesQuery;
    });
  }, [events, query, type]);

  const typeOptions = ["All", ...EVENT_TYPES.map((t) => t.value)];

  return (
    <>
      {/* Search + filter bar */}
      <div className="rounded-box bg-base-100 border border-base-300 p-4 sm:p-5 shadow-sm">
        <label className="input input-lg w-full">
          <FiSearch className="opacity-60" />
          <input
            type="search"
            placeholder="Search by title or location, e.g. Mirpur"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="opacity-60 hover:opacity-100"
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          {typeOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setType(option)}
              className={`btn btn-sm rounded-full ${
                type === option ? "btn-primary" : "btn-ghost bg-base-200"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <p className="mt-6 mb-4 text-sm opacity-70">
        Showing {filtered.length} of {events.length} upcoming events
      </p>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="max-w-md mx-auto text-center rounded-box border border-dashed border-base-300 p-10">
          <FiCalendar className="mx-auto text-4xl text-primary" />
          <p className="mt-4 text-lg font-semibold">No events match your search</p>
          <p className="mt-1 opacity-70">Try another word or event type.</p>
          {events.length === 0 ? (
            <Link href="/create-event" className="btn btn-primary mt-6">
              Create an Event
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setType("All");
              }}
              className="btn btn-outline mt-6"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </>
  );
}