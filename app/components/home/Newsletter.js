"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FiMail, FiSend, FiCheck } from "react-icons/fi";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thanks for subscribing! Watch your inbox for new events.");
    setEmail("");
  };

  return (
    <section className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-xl px-6 py-12 sm:px-12">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-secondary/20 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-primary text-primary-content text-2xl">
                <FiMail />
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold leading-tight">
                Never miss a chance to help
              </h2>
              <p className="mt-3 text-lg opacity-75">
                Get a short weekly email with new events happening near you.
              </p>
              <ul className="mt-5 space-y-2 text-sm opacity-80">
                <li className="flex items-center gap-2">
                  <FiCheck className="text-success" /> One email a week, no spam
                </li>
                <li className="flex items-center gap-2">
                  <FiCheck className="text-success" /> Unsubscribe any time
                </li>
              </ul>
            </div>

            <form onSubmit={handleSubmit} noValidate className="w-full">
              <label htmlFor="newsletter-email" className="block mb-2 font-medium">
                Your email address
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <label className="input input-lg w-full">
                  <FiMail className="opacity-60" />
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <button type="submit" className="btn btn-primary btn-lg">
                  Subscribe <FiSend />
                </button>
              </div>
              <p className="mt-3 text-sm opacity-60">
                Join neighbours who already get our weekly event list.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}