import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import {
  FaHandsHelping,
  FaLeaf,
  FaHandHoldingHeart,
  FaBroom,
} from "react-icons/fa";

const chips = [
  { label: "Cleanup", icon: FaBroom },
  { label: "Plantation", icon: FaLeaf },
  { label: "Donation", icon: FaHandHoldingHeart },
];

export default function Banner() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-secondary/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-16 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Left: text */}
        <div>
          <span className="badge badge-soft badge-primary gap-2 font-medium">
            <FaHandsHelping /> Community service, made simple
          </span>

          <h1 className="mt-5 text-4xl sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.1]">
            Small hands, <span className="text-primary">big change</span> for
            your <span className="text-secondary">neighbourhood</span>.
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed opacity-80 max-w-lg">
            From winter clothes drives in Mirpur to tree plantations in
            Mohammadpur, find social service events near you, join in one
            click, or host your own.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/events" className="btn btn-primary sm:btn-lg">
              Explore Events <FiArrowRight />
            </Link>
            <Link href="/create-event" className="btn btn-outline sm:btn-lg">
              Host an Event
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium opacity-70">Popular:</span>
            {chips.map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="badge bg-base-200 border-base-300 gap-2"
              >
                <Icon className="text-primary" /> {label}
              </span>
            ))}
          </div>
        </div>

        {/* Right: photo collage */}
        <div className="relative w-full max-w-xl mx-auto lg:max-w-none">
          <div className="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4 h-[340px] sm:h-[420px] lg:h-[460px]">
            <div className="relative col-span-3 row-span-6 rounded-box overflow-hidden shadow-xl">
              <Image
                src="/images/banner-main.jpg"
                alt="Volunteers distributing donations to people in need"
                fill
                priority
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 row-span-3 rounded-box overflow-hidden shadow-lg">
              <Image
                src="/images/banner-small-1.jpg"
                alt="Volunteers planting young trees together"
                fill
                sizes="(max-width: 1024px) 40vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 row-span-3 rounded-box overflow-hidden shadow-lg">
              <Image
                src="/images/banner-small-2.jpg"
                alt="Community members cleaning up a public area"
                fill
                sizes="(max-width: 1024px) 40vw, 20vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute -bottom-5 left-3 sm:left-5 flex items-center gap-3 rounded-box bg-base-100 border border-base-300 shadow-xl p-3 max-w-[240px]">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-accent text-accent-content text-lg shrink-0">
              <FaHandHoldingHeart />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-secondary">
                Popular this winter
              </p>
              <p className="font-bold leading-snug text-sm">Winter Clothes Drive</p>
              <p className="text-xs opacity-70 flex items-center gap-1">
                <FiMapPin /> Mirpur 10, Dhaka
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}