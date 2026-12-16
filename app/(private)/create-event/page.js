"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiPlusCircle } from "react-icons/fi";
import EventForm from "../../components/EventForm";
import { authFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function CreateEventPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  const handleCreate = async (eventData) => {
    setLoading(true);
    try {
      await authFetch("/events", {
        method: "POST",
        body: JSON.stringify({
          ...eventData,
          creatorEmail: session?.user?.email,
          creatorName: session?.user?.name,
        }),
      });
      toast.success("Your event has been created!");
      router.push("/events");
    } catch (error) {
      toast.error(error.message);
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8 flex items-start gap-4">
        <span className="grid place-items-center w-14 h-14 rounded-2xl bg-primary text-primary-content text-2xl shrink-0">
          <FiPlusCircle />
        </span>
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Create an event</h1>
          <p className="mt-2 opacity-75">
            Share the details and volunteers near you will be able to join.
          </p>
        </div>
      </div>

      <div className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8 shadow-lg">
        <EventForm
          onSubmit={handleCreate}
          submitLabel="Create Event"
          loading={loading}
        />
      </div>
    </main>
  );
}