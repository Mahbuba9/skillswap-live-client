"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import {
  FiType,
  FiAlignLeft,
  FiImage,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiTag,
} from "react-icons/fi";
import { EVENT_TYPES } from "@/lib/eventTypes";

// Turns a date into the "YYYY-MM-DDTHH:MM" format a datetime input needs
export function toLocalInputValue(date) {
  const d = new Date(date);
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 16);
}

const emptyValues = {
  title: "",
  description: "",
  eventType: "",
  thumbnail: "",
  location: "",
  eventDate: "",
  seatLimit: "20",
};

function validate(values) {
  const errors = {};

  if (values.title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters.";
  }
  if (values.description.trim().length < 20) {
    errors.description = "Description must be at least 20 characters.";
  }
  if (!values.eventType) {
    errors.eventType = "Please choose an event type.";
  }
  try {
    const url = new URL(values.thumbnail.trim());
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
  } catch {
    errors.thumbnail = "Please enter a valid image link starting with https://";
  }
  if (values.location.trim().length < 3) {
    errors.location = "Please enter the event location.";
  }
  if (!values.eventDate) {
    errors.eventDate = "Please choose a date and time.";
  } else if (new Date(values.eventDate) <= new Date()) {
    errors.eventDate = "The event date must be in the future.";
  }
  const seats = Number(values.seatLimit);
  if (!Number.isInteger(seats) || seats < 1 || seats > 1000) {
    errors.seatLimit = "Seats must be a whole number between 1 and 1000.";
  }

  return errors;
}

export default function EventForm({ initialValues, onSubmit, submitLabel, loading }) {
  const [values, setValues] = useState({ ...emptyValues, ...initialValues });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validate(values);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      toast.error(Object.values(formErrors)[0]);
      return;
    }
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      eventType: values.eventType,
      thumbnail: values.thumbnail.trim(),
      location: values.location.trim(),
      eventDate: new Date(values.eventDate).toISOString(),
      seatLimit: Number(values.seatLimit),
    });
  };

  const fieldError = (name) =>
    errors[name] && <p className="mt-1 text-sm text-error">{errors[name]}</p>;

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 md:grid-cols-2">
      {/* Title */}
      <div className="md:col-span-2">
        <label htmlFor="title" className="block mb-2 font-medium">Event title</label>
        <label className={`input w-full ${errors.title ? "input-error" : ""}`}>
          <FiType className="opacity-60" />
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Winter Clothes Distribution"
            value={values.title}
            onChange={handleChange}
          />
        </label>
        {fieldError("title")}
      </div>

      {/* Description */}
      <div className="md:col-span-2">
        <label htmlFor="description" className="block mb-2 font-medium flex items-center gap-2">
          <FiAlignLeft className="opacity-60" /> Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          placeholder="What will volunteers do? What should they bring?"
          value={values.description}
          onChange={handleChange}
          className={`textarea w-full ${errors.description ? "textarea-error" : ""}`}
        />
        <p className="mt-1 text-xs opacity-60">{values.description.trim().length} characters (minimum 20)</p>
        {fieldError("description")}
      </div>

      {/* Event type */}
      <div>
        <label htmlFor="eventType" className="block mb-2 font-medium flex items-center gap-2">
          <FiTag className="opacity-60" /> Event type
        </label>
        <select
          id="eventType"
          name="eventType"
          value={values.eventType}
          onChange={handleChange}
          className={`select w-full ${errors.eventType ? "select-error" : ""}`}
        >
          <option value="" disabled>Choose a type</option>
          {EVENT_TYPES.map((type) => (
            <option key={type.value} value={type.value}>{type.value}</option>
          ))}
        </select>
        {fieldError("eventType")}
      </div>

      {/* Seat limit */}
      <div>
        <label htmlFor="seatLimit" className="block mb-2 font-medium">Volunteer seats</label>
        <label className={`input w-full ${errors.seatLimit ? "input-error" : ""}`}>
          <FiUsers className="opacity-60" />
          <input
            id="seatLimit"
            name="seatLimit"
            type="number"
            min="1"
            max="1000"
            value={values.seatLimit}
            onChange={handleChange}
          />
        </label>
        {fieldError("seatLimit")}
      </div>

      {/* Location */}
      <div>
        <label htmlFor="location" className="block mb-2 font-medium">Location</label>
        <label className={`input w-full ${errors.location ? "input-error" : ""}`}>
          <FiMapPin className="opacity-60" />
          <input
            id="location"
            name="location"
            type="text"
            placeholder="Mirpur 10, Dhaka"
            value={values.location}
            onChange={handleChange}
          />
        </label>
        {fieldError("location")}
      </div>

      {/* Date */}
      <div>
        <label htmlFor="eventDate" className="block mb-2 font-medium">Date and time</label>
        <label className={`input w-full ${errors.eventDate ? "input-error" : ""}`}>
          <FiCalendar className="opacity-60" />
          <input
            id="eventDate"
            name="eventDate"
            type="datetime-local"
            min={toLocalInputValue(new Date())}
            value={values.eventDate}
            onChange={handleChange}
            suppressHydrationWarning
          />
        </label>
        {fieldError("eventDate")}
      </div>

      {/* Thumbnail */}
      <div className="md:col-span-2">
        <label htmlFor="thumbnail" className="block mb-2 font-medium">Thumbnail image URL</label>
        <label className={`input w-full ${errors.thumbnail ? "input-error" : ""}`}>
          <FiImage className="opacity-60" />
          <input
            id="thumbnail"
            name="thumbnail"
            type="url"
            placeholder="https://images.pexels.com/photos/..."
            value={values.thumbnail}
            onChange={handleChange}
          />
        </label>
        {fieldError("thumbnail")}

        {values.thumbnail.startsWith("http") && (
          <div className="mt-4 h-48 sm:h-56 rounded-box overflow-hidden bg-base-200 border border-base-300">
            <img
              src={values.thumbnail}
              alt="Thumbnail preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="md:col-span-2">
        <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-sm" />}
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}