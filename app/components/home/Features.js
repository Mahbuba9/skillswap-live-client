import {
  FiMapPin,
  FiCheckCircle,
  FiPlusCircle,
  FiUsers,
  FiAward,
  FiShield,
} from "react-icons/fi";
import SectionHeading from "../SectionHeading";

const features = [
  {
    icon: FiMapPin,
    title: "Find events near you",
    text: "Browse upcoming cleanups, plantations, and donation drives in your area, all in one place.",
    color: "bg-primary text-primary-content",
  },
  {
    icon: FiCheckCircle,
    title: "Join in one click",
    text: "Open an event, tap Join, and your spot is saved. No forms to fill and no phone calls.",
    color: "bg-secondary text-secondary-content",
  },
  {
    icon: FiPlusCircle,
    title: "Host your own event",
    text: "Create an event with a date, location, and photo in under two minutes, and let volunteers find you.",
    color: "bg-accent text-accent-content",
  },
  {
    icon: FiUsers,
    title: "Live seat tracking",
    text: "Every event shows how many volunteers have joined and how many seats are still open.",
    color: "bg-primary text-primary-content",
  },
  {
    icon: FiAward,
    title: "Track your impact",
    text: "Your Joined Events page keeps every event you signed up for, sorted by date.",
    color: "bg-secondary text-secondary-content",
  },
  {
    icon: FiShield,
    title: "Safe and secure",
    text: "Secure login protects your account, and only you can edit or delete the events you host.",
    color: "bg-accent text-accent-content",
  },
];

export default function Features() {
  return (
    <section className="bg-base-200 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          eyebrow="Why SkillSwap Live"
          title="Everything you need to make a difference"
          subtitle="Simple tools for neighbours who want to help, and for the people who bring them together."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text, color }) => (
            <div
              key={title}
              className="h-full rounded-box bg-base-100 border border-base-300 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/40"
            >
              <span
                className={`grid place-items-center w-14 h-14 rounded-2xl text-2xl ${color}`}
              >
                <Icon />
              </span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed opacity-75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}