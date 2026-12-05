"use client";

import { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  // Read the current theme once the page loads in the browser
  useEffect(() => {
    setTheme(
      document.documentElement.getAttribute("data-theme") || "skillswap-light"
    );
  }, []);

  const toggleTheme = () => {
    const next =
      theme === "skillswap-dark" ? "skillswap-light" : "skillswap-dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (error) {
      // Storage can be blocked in private mode; the theme still changes
    }
    setTheme(next);
  };

  // Empty placeholder until we know the theme (keeps the layout stable)
  if (!theme) {
    return <span className="btn btn-ghost btn-circle" aria-hidden="true" />;
  }

  const isDark = theme === "skillswap-dark";

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-circle text-xl"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <FiSun /> : <FiMoon />}
    </button>
  );
}