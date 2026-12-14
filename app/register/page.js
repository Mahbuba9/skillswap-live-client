"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaHandsHelping } from "react-icons/fa";
import {
  FiUser,
  FiMail,
  FiImage,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheck,
  FiX,
} from "react-icons/fi";
import { signUp } from "@/lib/auth-client";

const passwordRules = [
  { test: (p) => /[A-Z]/.test(p), label: "One uppercase letter" },
  { test: (p) => /[a-z]/.test(p), label: "One lowercase letter" },
  { test: (p) => p.length >= 6, label: "At least 6 characters" },
];

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  // Photo URL is optional, but if filled in it must be a real link
  if (values.photoURL.trim()) {
    try {
      const url = new URL(values.photoURL.trim());
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      errors.photoURL = "Please enter a valid image link starting with https://";
    }
  }

  const failed = passwordRules.filter((rule) => !rule.test(values.password));
  if (failed.length > 0) {
    errors.password = `Password needs: ${failed
      .map((rule) => rule.label.toLowerCase())
      .join(", ")}.`;
  }

  return errors;
}

export default function RegisterPage() {
  const router = useRouter();
  const [values, setValues] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formErrors = validate(values);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      toast.error(Object.values(formErrors)[0]);
      return;
    }

    setLoading(true);
    const { error } = await signUp.email({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      password: values.password,
      image: values.photoURL.trim() || undefined,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Registration failed. Please try again.");
      return;
    }

    toast.success(`Welcome to SkillSwap Live, ${values.name.trim()}!`);
    router.push("/");
  };

  return (
    <section className="min-h-[80vh] grid place-items-center px-4 py-12">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-box overflow-hidden shadow-xl border border-base-300 bg-base-100">
        {/* Left: welcome panel (desktop only) */}
        <div className="relative hidden lg:flex flex-col justify-between bg-primary text-primary-content p-10 overflow-hidden">
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-secondary/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-accent/30 blur-3xl" />

          <div className="relative">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-primary-content/15 text-2xl">
              <FaHandsHelping />
            </span>
            <h2 className="mt-6 text-4xl font-bold leading-tight">
              Your neighbourhood needs you.
            </h2>
            <p className="mt-4 text-lg opacity-90">
              Create an account to host events, join volunteers near you, and
              track the difference you make.
            </p>
          </div>

          <ul className="relative space-y-3">
            {[
              "Host cleanups, plantations, and donation drives",
              "Join events with a single click",
              "Keep every event you joined in one place",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 grid place-items-center w-5 h-5 rounded-full bg-accent text-accent-content text-xs shrink-0">
                  <FiCheck />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: form */}
        <div className="p-8 sm:p-10">
          <h1 className="text-3xl font-bold">Create your account</h1>
          <p className="mt-2 opacity-70">
            It takes less than a minute to get started.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block mb-2 font-medium">
                Full name
              </label>
              <label className={`input w-full ${errors.name ? "input-error" : ""}`}>
                <FiUser className="opacity-60" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Mahbuba Ahmed"
                  value={values.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </label>
              {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block mb-2 font-medium">
                Email
              </label>
              <label className={`input w-full ${errors.email ? "input-error" : ""}`}>
                <FiMail className="opacity-60" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </label>
              {errors.email && <p className="mt-1 text-sm text-error">{errors.email}</p>}
            </div>

            {/* Photo URL (optional) */}
            <div>
              <label htmlFor="photoURL" className="block mb-2 font-medium">
                Photo URL <span className="font-normal opacity-60">(optional)</span>
              </label>
              <label className={`input w-full ${errors.photoURL ? "input-error" : ""}`}>
                <FiImage className="opacity-60" />
                <input
                  id="photoURL"
                  name="photoURL"
                  type="url"
                  placeholder="https://example.com/your-photo.jpg"
                  value={values.photoURL}
                  onChange={handleChange}
                />
              </label>
              {errors.photoURL ? (
                <p className="mt-1 text-sm text-error">{errors.photoURL}</p>
              ) : (
                <p className="mt-1 text-sm opacity-60">
                  Leave empty to use your initials as your profile picture.
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block mb-2 font-medium">
                Password
              </label>
              <label className={`input w-full ${errors.password ? "input-error" : ""}`}>
                <FiLock className="opacity-60" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={values.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="opacity-60 hover:opacity-100"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </label>

              {/* Live password checklist */}
              <ul className="mt-3 grid gap-1 text-sm">
                {passwordRules.map((rule) => {
                  const passed = rule.test(values.password);
                  return (
                    <li
                      key={rule.label}
                      className={`flex items-center gap-2 ${
                        passed ? "text-success" : "opacity-60"
                      }`}
                    >
                      {passed ? <FiCheck /> : <FiX />} {rule.label}
                    </li>
                  );
                })}
              </ul>
              {errors.password && (
                <p className="mt-2 text-sm text-error">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
            >
              {loading && <span className="loading loading-spinner loading-sm" />}
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <p className="mt-6 text-center">
            Already have an account?{" "}
            <Link href="/login" className="link link-primary font-semibold">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}