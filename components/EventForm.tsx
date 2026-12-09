"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type CreateEventResponse = {
  message?: string;
  error?: string;
};

const MAX_IMAGE_SIZE_BYTES = 4 * 1024 * 1024;

const fieldClassName =
  "w-full rounded-md border border-dark-200 bg-dark-100 px-4 py-3 text-white";

const EventForm = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const formData = new FormData(event.currentTarget);
    const image = formData.get("image");

    if (image instanceof File && image.size > MAX_IMAGE_SIZE_BYTES) {
      setErrorMessage("The PNG image must be 4 MB or smaller.");
      return;
    }

    const agenda = String(formData.get("agenda") ?? "")
      .split(/\r?\n/)
      .map((item) => item.trim())
      .filter(Boolean);
    const tags = String(formData.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    if (agenda.length === 0 || tags.length === 0) {
      setErrorMessage("Add at least one agenda item and one tag.");
      return;
    }

    formData.set("agenda", JSON.stringify(agenda));
    formData.set("tags", JSON.stringify(tags));
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as CreateEventResponse;

      if (!response.ok) {
        throw new Error(result.error ?? result.message ?? "Failed to create event.");
      }

      router.push("/");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to create event."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-2">
        <span>Event title</span>
        <input
          className={fieldClassName}
          name="title"
          required
          maxLength={100}
          placeholder="e.g. Developer Conference"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span>Description</span>
        <textarea
          className={fieldClassName}
          name="description"
          required
          maxLength={1000}
          rows={3}
          placeholder="A short introduction to your event"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span>Overview</span>
        <textarea
          className={fieldClassName}
          name="overview"
          required
          maxLength={500}
          rows={3}
          placeholder="What attendees can expect"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span>Event image</span>
        <input
          className={fieldClassName}
          type="file"
          name="image"
          accept="image/png,.png"
          aria-describedby="image-requirements"
          required
        />
        <span id="image-requirements" className="text-sm text-light-100">
          PNG only. Maximum file size: 4 MB.
        </span>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span>Venue</span>
          <input className={fieldClassName} name="venue" required />
        </label>
        <label className="flex flex-col gap-2">
          <span>Location</span>
          <input className={fieldClassName} name="location" required />
        </label>
        <label className="flex flex-col gap-2">
          <span>Date</span>
          <input className={fieldClassName} type="date" name="date" required />
        </label>
        <label className="flex flex-col gap-2">
          <span>Time</span>
          <input className={fieldClassName} type="time" name="time" required />
        </label>
        <label className="flex flex-col gap-2">
          <span>Event mode</span>
          <select className={fieldClassName} name="mode" required defaultValue="">
            <option value="" disabled>
              Select a mode
            </option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </label>
        <label className="flex flex-col gap-2">
          <span>Audience</span>
          <input className={fieldClassName} name="audience" required />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span>Organizer</span>
        <input className={fieldClassName} name="organizer" required />
      </label>

      <label className="flex flex-col gap-2">
        <span>Agenda</span>
        <textarea
          className={fieldClassName}
          name="agenda"
          required
          rows={4}
          placeholder="Enter one agenda item per line"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span>Tags</span>
        <input
          className={fieldClassName}
          name="tags"
          required
          placeholder="Separate tags with commas"
        />
      </label>

      {errorMessage && (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        className="w-full rounded-md bg-primary px-4 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-60"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Creating event..." : "Create Event"}
      </button>
    </form>
  );
};

export default EventForm;
