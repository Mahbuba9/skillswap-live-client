"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiArrowLeft, FiEdit2 } from "react-icons/fi";
import EventForm, { toLocalInputValue } from "../../../../components/EventForm";
import { authFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function EditEventPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setEvent)
      .catch(() => setEvent(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleUpdate = async (eventData) => {
    setSaving(true);
    try {
      await authFetch(`/events/${id}`, {
        method: "PATCH",
        body: JSON.stringify(eventData),
      });
      toast.success("Event updated successfully");
      router.push("/manage-events");
    } catch (error) {
      toast.error(error.message);
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="skeleton h-10 w-64" />
        <div className="skeleton h-[500px] w-full mt-8 rounded-box" />
      </main>
    );
  }

  const isOwner = event && session?.user?.email === event.creatorEmail;

  if (!event || !isOwner) {
    return (
      <main className="max-w-md mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">You can't edit this event</h1>
        <p className="mt-2 opacity-70">It doesn't exist, or it belongs to someone else.</p>
        <Link href="/manage-events" className="btn btn-primary mt-6">
          Back to my events
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/manage-events" className="btn btn-ghost btn-sm gap-2 mb-6">
        <FiArrowLeft /> Back to my events
      </Link>

      <div className="mb-8 flex items-start gap-4">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-secondary text-secondary-content text-2xl shrink-0">
          <FiEdit2 />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Edit event</h1>
          <p className="mt-2 opacity-75">Update the details and save your changes.</p>
        </div>
      </div>

      <div className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8 shadow-lg">
        <EventForm
          initialValues={{
            title: event.title,
            description: event.description || "",
            eventType: event.eventType,
            thumbnail: event.thumbnail || "",
            location: event.location,
            eventDate: toLocalInputValue(event.eventDate),
            seatLimit: String(event.seatLimit || 20),
          }}
          onSubmit={handleUpdate}
          submitLabel="Save Changes"
          loading={saving}
        />
      </div>
    </main>
  );
}