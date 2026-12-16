export default function Loading() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <div className="skeleton h-8 w-40 mb-6" />
      <div className="skeleton h-64 sm:h-80 lg:h-[420px] w-full rounded-box" />
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <div className="skeleton h-10 w-3/4" />
          <div className="skeleton h-6 w-1/2" />
          <div className="skeleton h-32 w-full" />
        </div>
        <div className="skeleton h-64 w-full rounded-box" />
      </div>
    </main>
  );
}