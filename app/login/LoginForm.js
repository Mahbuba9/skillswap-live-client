"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FaGithub, FaHandsHelping } from "react-icons/fa";
import { FiMail, FiLock, FiEye, FiEyeOff, FiCheck } from "react-icons/fi";
import { signIn } from "@/lib/auth-client";

function validate(values) {
  const errors = {};
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.password) {
    errors.password = "Please enter your password.";
  }
  return errors;
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Only allow redirects inside our own site
  const rawRedirect = searchParams.get("redirect") || "/";
  const redirectTo =
    rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/";

  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);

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
    const { data, error } = await signIn.email({
      email: values.email.trim().toLowerCase(),
      password: values.password,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Invalid email or password.");
      return;
    }

    toast.success(`Welcome back, ${data?.user?.name || "friend"}!`);
    router.push(redirectTo);
  };

  const handleGithubLogin = async () => {
    setGithubLoading(true);
    try {
      // Lets the navbar show a welcome toast after GitHub sends us back
      sessionStorage.setItem("socialLogin", "true");
    } catch {}
    const { error } = await signIn.social({
      provider: "github",
      callbackURL: redirectTo,
    });
    if (error) {
      setGithubLoading(false);
      toast.error(error.message || "GitHub login failed. Please try again.");
    }
  };

  return (
    <section className="min-h-[80vh] grid place-items-center px-4 py-12">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-box overflow-hidden shadow-xl border border-base-300 bg-base-100">
        {/* Left: form */}
        <div className="p-8 sm:p-10">
          <h1 className="text-3xl font-bold">Welcome back</h1>
          <p className="mt-2 opacity-70">
            Log in to join events and manage the ones you host.
          </p>

          <button
            type="button"
            onClick={handleGithubLogin}
            disabled={githubLoading}
            className="btn btn-neutral w-full mt-8"
          >
            {githubLoading ? (
              <span className="loading loading-spinner loading-sm" />
            ) : (
              <FaGithub className="text-lg" />
            )}
            Continue with GitHub
          </button>

          <div className="divider my-6">or log in with email</div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
                  placeholder="Your password"
                  value={values.password}
                  onChange={handleChange}
                  autoComplete="current-password"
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
              {errors.password && (
                <p className="mt-1 text-sm text-error">{errors.password}</p>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading && <span className="loading loading-spinner loading-sm" />}
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center">
            New to SkillSwap Live?{" "}
            <Link href="/register" className="link link-primary font-semibold">
              Create an account
            </Link>
          </p>
        </div>

        {/* Right: welcome panel (desktop only) */}
        <div className="relative hidden lg:flex flex-col justify-between bg-secondary text-secondary-content p-10 overflow-hidden">
          <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 w-64 h-64 rounded-full bg-primary/40 blur-3xl" />

          <div className="relative">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-secondary-content/15 text-2xl">
              <FaHandsHelping />
            </span>
            <h2 className="mt-6 text-4xl font-bold leading-tight">
              Small acts, together, change a whole neighbourhood.
            </h2>
            <p className="mt-4 text-lg opacity-90">
              Pick up where you left off: your events and volunteers are
              waiting.
            </p>
          </div>

          <ul className="relative space-y-3">
            {[
              "See which upcoming events still have seats",
              "Track every event you joined",
              "Update or cancel events you host",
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
      </div>
    </section>
  );
}