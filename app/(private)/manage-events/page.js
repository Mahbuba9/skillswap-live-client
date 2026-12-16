"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  FiEdit2,
  FiTrash2,
  FiCalendar,
  FiMapPin,
  FiUsers,
  FiPlusCircle,
  FiSettings,
  FiEye,
} from "react-icons/fi";
import { authFetch } from "@/lib/api";
import { formatEventDate, formatEventTime } from "@/lib/format";

export default function ManageEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    authFetch("/my-events")
      .then(setEvents)
      .catch((error) => toast.error(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await authFetch(`/events/${deleteTarget._id}`, { method: "DELETE" });
      setEvents((prev) => prev.filter((e) => e._id !== deleteTarget._id));
      toast.success(`"${deleteTarget.title}" was deleted`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="grid place-items-center w-14 h-14 rounded-2xl bg-primary text-primary-content text-2xl shrink-0">
            <FiSettings />
          </span>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">Manage your events</h1>
            <p className="mt-2 opacity-75">Edit or delete the events you are hosting.</p>
          </div>
        </div>
        <Link href="/create-event" className="btn btn-primary">
          <FiPlusCircle /> Create Event
        </Link>
      </div>

      {loading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton h-32 w-full rounded-box" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="max-w-md mx-auto text-center rounded-box border border-dashed border-base-300 p-10">
          <FiCalendar className="mx-auto text-4xl text-primary" />
          <p className="mt-4 text-lg font-semibold">You are not hosting any events yet</p>
          <p className="mt-1 opacity-70">Create one and volunteers can start joining.</p>
          <Link href="/create-event" className="btn btn-primary mt-6">
            Create an Event
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {events.map((event) => {
            const isPast = new Date(event.eventDate) < new Date();
            return (
              <article
                key={event._id}
                className="flex flex-col sm:flex-row gap-5 rounded-box border border-base-300 bg-base-100 p-4 shadow-sm"
              >
                <div className="w-full sm:w-48 h-40 sm:h-32 shrink-0 rounded-box overflow-hidden bg-base-200">
                  {event.thumbnail && (
                    <img src={event.thumbnail} alt={event.title} className="w-full h-full object-cover" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge badge-soft badge-primary">{event.eventType}</span>
                    {isPast && <span className="badge badge-ghost">Past event</span>}
                  </div>
                  <h2 className="mt-2 text-xl font-bold truncate">{event.title}</h2>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm opacity-75">
                    <span className="flex items-center gap-1">
                      <FiCalendar /> {formatEventDate(event.eventDate)} · {formatEventTime(event.eventDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiMapPin /> {event.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiUsers /> {event.joinedCount || 0}
                      {event.seatLimit > 0 ? ` / ${event.seatLimit}` : ""} joined
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 sm:justify-center">
                  <Link href={`/events/${event._id}`} className="btn btn-sm btn-ghost flex-1">
                    <FiEye /> View
                  </Link>
                  <Link
                    href={`/manage-events/${event._id}/edit`}
                    className="btn btn-sm btn-outline btn-primary flex-1"
                  >
                    <FiEdit2 /> Edit
                  </Link>
                  <button
                    onClick={() => setDeleteTarget(event)}
                    className="btn btn-sm btn-outline btn-error flex-1"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Delete confirmation (no browser alert) */}
      {deleteTarget && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-xl font-bold">Delete this event?</h3>
            <p className="mt-3 opacity-80">
              <strong>{deleteTarget.title}</strong> and everyone who joined it will be
              removed. This cannot be undone.
            </p>
            <div className="modal-action">
              <button onClick={() => setDeleteTarget(null)} className="btn" disabled={deleting}>
                Cancel
              </button>
              <button onClick={handleDelete} className="btn btn-error" disabled={deleting}>
                {deleting && <span className="loading loading-spinner loading-sm" />}
                Yes, delete
              </button>
            </div>
          </div>
          <div className="modal-backdrop" onClick={() => !deleting && setDeleteTarget(null)} />
        </dialog>
      )}
    </main>
  );
}