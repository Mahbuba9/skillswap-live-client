import Link from "next/link";
import { FaHandsHelping } from "react-icons/fa";
import {
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { FiMapPin, FiMail, FiPhone, FiArrowRight } from "react-icons/fi";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Upcoming Events" },
  { href: "/create-event", label: "Create Event" },
  { href: "/joined-events", label: "Joined Events" },
];

const eventTypes = [
  "Cleanup Drives",
  "Tree Plantation",
  "Donation Camps",
  "Skill Workshops",
];

const socials = [
  { href: "https://x.com", label: "X", icon: FaXTwitter },
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebookF },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedinIn },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20">
      {/* Call-to-action strip */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-box bg-primary text-primary-content px-6 py-10 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 translate-y-1/2 shadow-xl">
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-secondary/40 blur-2xl" />
          <div className="absolute -left-10 -bottom-16 w-48 h-48 rounded-full bg-accent/30 blur-2xl" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold">
              Have an idea for your neighbourhood?
            </h2>
            <p className="mt-2 opacity-90">
              Start an event in minutes and let volunteers find you.
            </p>
          </div>
          <Link
            href="/create-event"
            className="relative btn btn-accent btn-lg shrink-0"
          >
            Start an Event <FiArrowRight />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-base-200 border-t border-base-300 pt-32 md:pt-28">
        <div className="max-w-7xl mx-auto px-4 pb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-primary text-primary-content text-xl">
                <FaHandsHelping />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">
                SkillSwap<span className="text-secondary"> Live</span>
              </span>
            </Link>
            <p className="mt-4 leading-relaxed opacity-80">
              A community platform where neighbours create, join, and track
              social service events, from winter clothes drives to tree
              plantations.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="btn btn-circle btn-sm btn-ghost bg-base-100 hover:bg-primary hover:text-primary-content"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="opacity-80 hover:opacity-100 hover:text-primary transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Event types */}
          <div>
            <h3 className="text-lg font-bold mb-4">Ways to Help</h3>
            <ul className="space-y-2">
              {eventTypes.map((type) => (
                <li key={type} className="opacity-80">
                  {type}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 opacity-80">
                <FiMapPin className="mt-1 shrink-0 text-primary" />
                Mirpur 10, Dhaka 1216, Bangladesh
              </li>
              <li className="flex items-center gap-3 opacity-80">
                <FiMail className="shrink-0 text-primary" />
                hello@skillswaplive.com
              </li>
              <li className="flex items-center gap-3 opacity-80">
                <FiPhone className="shrink-0 text-primary" />
                +880 1700-000000
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-base-300">
          <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm opacity-70">
            <p>© {year} SkillSwap Live. All rights reserved.</p>
            <p>Built with care for our communities.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}