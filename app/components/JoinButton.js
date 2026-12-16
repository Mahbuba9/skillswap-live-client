"use client";

import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiUserPlus } from "react-icons/fi";
import { useSession } from "@/lib/auth-client";

export default function JoinButton({ eventId, isFull }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const user = session?.user;

  const handleJoin = () => {
    if (!user) {
      toast.error("Please log in to join this event", { id: "join-login" });
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    // Real joining is connected in Step 28
    toast("Joining will be connected in Step 28", { icon: "🛠️" });
  };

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
      disabled={isPending}
      className="btn btn-primary btn-lg w-full"
    >
      {isPending ? (
        <span className="loading loading-spinner loading-sm" />
      ) : (
        <FiUserPlus />
      )}
      Join Event
    </button>
  );
}