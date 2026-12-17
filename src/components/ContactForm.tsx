"use client";

import { useState } from "react";
import { contactServices } from "@/lib/content";
import { recordEnquiry } from "@/lib/enquiries";

const fieldClass =
  "w-full rounded-2xl border border-forest-800/12 bg-white px-4 py-3.5 text-sm text-ink transition-colors placeholder:text-forest-800/35 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

const labelClass = "mb-2 block text-sm font-semibold text-ink";

type State = "idle" | "sending" | "sent" | "error";

/**
 * The contact form. Posts to the Chagika CMS when `NEXT_PUBLIC_CMS_URL` is set;
 * without it there is nowhere to send the message, so the form says so plainly
 * rather than pretending to have sent it.
 */
export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;

    const form = new FormData(event.currentTarget);
    setState("sending");

    const result = await recordEnquiry({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      service: String(form.get("service") ?? ""),
      message: String(form.get("message") ?? ""),
      source: "contact-form",
    });

    if (result.status === "recorded") {
      setState("sent");
      return;
    }

    setState("error");
    setError(
      result.status === "skipped"
        ? "This form is not connected yet — please call or email us instead."
        : "We could not send that just now. Please call or email us instead.",
    );
  }

  if (state === "sent") {
    return (
      <div className="mt-9 rounded-card bg-mint-200 p-8 text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-forest-800 text-lime-accent">
          <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden>
            <path
              d="m5 12 5 5L19 7"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <p className="mt-5 text-lg font-bold text-ink">Message received</p>
        <p className="mt-2 text-sm leading-relaxed text-forest-800/70">
          Thank you — one of our engineers will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-9 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Wanjiru"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          Service Required
        </label>
        <select id="service" name="service" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {contactServices.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Roof type, current monthly KPLC bill, and what you want the system to do."
          className={`${fieldClass} resize-y`}
        />
      </div>

      {/* Honeypot: hidden from people, irresistible to form bots. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state === "error" && (
        <p
          role="alert"
          className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="group inline-flex items-center gap-3 rounded-full bg-brand-500 py-1.5 pl-6 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send Message"}
        <span className="grid size-8 place-items-center rounded-full bg-white text-brand-600 transition-transform duration-300 group-hover:rotate-45">
          <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden>
            <path
              d="M7 17 17 7M8 7h9v9"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
    </form>
  );
}
