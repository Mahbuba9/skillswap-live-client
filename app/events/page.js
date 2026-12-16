import EventsBrowser from "../components/EventsBrowser";

export const metadata = {
  title: "Upcoming Events | SkillSwap Live",
};

async function getAllUpcomingEvents() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      cache: "no-store", // always show the latest events
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return []; // server offline: show the empty state instead of crashing
  }
}

export default async function UpcomingEventsPage() {
  const events = await getAllUpcomingEvents();

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <span className="badge badge-soft badge-secondary badge-lg font-medium">
          All upcoming events
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-bold">
          Find a way to help this week
        </h1>
        <p className="mt-3 text-lg opacity-75 max-w-2xl">
          Every event below is still ahead of us. Past events are hidden
          automatically.
        </p>
      </div>

      <EventsBrowser events={events} />
    </main>
  );
}