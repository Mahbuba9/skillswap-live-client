"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiUserPlus, FiCheckCircle, FiSettings } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";
import { authFetch } from "@/lib/api";

export default function JoinButton({ eventId, isFull, creatorEmail }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const user = session?.user;

  const [joined, setJoined] = useState(false);
  const [checking, setChecking] = useState(false);
  const [joining, setJoining] = useState(false);

  const isHost = user && user.email === creatorEmail;

  // Check whether this user already joined
  useEffect(() => {
    if (!user || isHost) return;
    setChecking(true);
    authFetch(`/events/${eventId}/join-status`)
      .then((data) => setJoined(data.joined))
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [user, isHost, eventId]);

  const handleJoin = async () => {
    if (!user) {
      toast.error("Please log in to join this event", { id: "join-login" });
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    setJoining(true);
    try {
      await authFetch(`/events/${eventId}/join`, { method: "POST" });
      setJoined(true);
      toast.success("You have joined this event! See you there.");
      router.refresh(); // updates the seat count on the page
    } catch (error) {
      toast.error(error.message);
    } finally {
      setJoining(false);
    }
  };

  if (isPending || checking) {
    return <div className="skeleton h-12 w-full rounded-field" />;
  }

  if (isHost) {
    return (
      <Link href="/manage-events" className="btn btn-outline btn-lg w-full">
        <FiSettings /> You are hosting this event
      </Link>
    );
  }

  if (joined) {
    return (
      <div className="space-y-2">
        <button className="btn btn-success btn-lg w-full no-animation" disabled>
          <FiCheckCircle /> You have joined
        </button>
        <Link href="/joined-events" className="btn btn-ghost btn-sm w-full">
          See all my joined events
        </Link>
      </div>
    );
  }

  if (isFull) {
    return (
      <button className="btn btn-lg w-full" disabled>
        Event is full
      </button>
    );
  }

  return (
    <button
      onClick={handleJoin}
      disabled={joining}
      className="btn btn-primary btn-lg w-full"
    >
      {joining ? <span className="loading loading-spinner loading-sm" /> : <FiUserPlus />}
      {joining ? "Joining..." : "Join Event"}
    </button>
  );
}