import Link from "next/link";
import { FiCompass } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] grid place-items-center px-4 text-center">
      <div>
        <FiCompass className="mx-auto text-6xl text-primary" />
        <h1 className="mt-6 text-4xl font-bold">Page not found</h1>
        <p className="mt-3 opacity-75 max-w-md">
          The page you are looking for has moved or never existed. Let's get you
          back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">Go Home</Link>
          <Link href="/events" className="btn btn-outline">Browse Events</Link>
        </div>
      </div>
    </main>
  );
}