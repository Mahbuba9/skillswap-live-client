export default function Loading() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="skeleton h-8 w-48" />
      <div className="skeleton h-12 w-3/4 max-w-xl mt-4" />
      <div className="skeleton h-28 w-full mt-8 rounded-box" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="rounded-box border border-base-300 overflow-hidden">
            <div className="skeleton h-52 w-full rounded-none" />
            <div className="p-6 space-y-3">
              <div className="skeleton h-4 w-1/2" />
              <div className="skeleton h-6 w-3/4" />
              <div className="skeleton h-4 w-2/3" />
              <div className="skeleton h-10 w-full mt-4" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}