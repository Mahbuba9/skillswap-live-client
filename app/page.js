import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      <ThemeToggle />
      <h1 className="text-5xl font-bold text-primary">SkillSwap Live</h1>
      <p className="text-lg max-w-md text-center">
        Join hands with your neighbours and make a real difference.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-accent">Accent</button>
      </div>
    </main>
  );
}