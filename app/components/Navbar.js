"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaHandsHelping } from "react-icons/fa";
import {
  FiMenu,
  FiPlusCircle,
  FiSettings,
  FiCheckCircle,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";
import { useSession, signOut } from "@/lib/auth-client";

const publicLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Upcoming Events" },
];

const privateLinks = [
  { href: "/create-event", label: "Create Event", icon: FiPlusCircle },
  { href: "/manage-events", label: "Manage Events", icon: FiSettings },
  { href: "/joined-events", label: "Joined Events", icon: FiCheckCircle },
  { href: "/profile", label: "My Profile", icon: FiUser },
];

const activeClass = "bg-primary/15 text-primary font-semibold";

// DaisyUI dropdowns stay open while focused, so remove focus after a click
function closeDropdown() {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = session?.user;

  // Welcome toast after returning from GitHub login
  useEffect(() => {
    if (!user) return;
    try {
      if (sessionStorage.getItem("socialLogin")) {
        sessionStorage.removeItem("socialLogin");
        toast.success(`Welcome, ${user.name}!`);
      }
    } catch {}
  }, [user]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
    closeDropdown();
    await signOut();
    toast.success("You have been logged out");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur border-b border-base-300">
      <nav className="navbar max-w-7xl mx-auto px-4">
        {/* Left: mobile menu + logo */}
        <div className="navbar-start gap-1">
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle text-xl"
              aria-label="Open menu"
            >
              <FiMenu />
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-56 p-2 shadow-lg border border-base-300"
            >
              {publicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeDropdown}
                    className={isActive(link.href) ? activeClass : ""}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/" className="flex items-center gap-2">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-primary text-primary-content text-xl">
              <FaHandsHelping />
            </span>
            <span className="font-display text-2xl font-bold tracking-tight">
              SkillSwap<span className="text-secondary"> Live</span>
            </span>
          </Link>
        </div>

        {/* Center: desktop links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 font-medium">
            {publicLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={isActive(link.href) ? activeClass : ""}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: theme toggle + login or profile */}
        <div className="navbar-end gap-2">
          <ThemeToggle />

          {isPending ? (
            <div className="skeleton w-10 h-10 rounded-full" />
          ) : user ? (
            <>
              <div className="dropdown dropdown-end">
                <div
                  className="tooltip tooltip-bottom tooltip-primary"
                  data-tip={user.name}
                >
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar"
                    aria-label="Open profile menu"
                  >
                    <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                      <img
                        src={
                          user.image ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(
                            user.name || "User"
                          )}&background=0F766E&color=fff`
                        }
                        alt={user.name}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content bg-base-100 rounded-box z-50 mt-3 w-60 p-2 shadow-lg border border-base-300"
                >
                  <li className="menu-title truncate">{user.name}</li>
                  {privateLinks.map(({ href, label, icon: Icon }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={closeDropdown}
                        className={isActive(href) ? activeClass : ""}
                      >
                        <Icon /> {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-outline btn-secondary btn-sm sm:btn-md"
              >
                <FiLogOut /> <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm sm:btn-md">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}