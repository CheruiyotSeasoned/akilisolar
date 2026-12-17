"use client";

import { useEffect, useRef, useState } from "react";
import { company, surveyOptions } from "@/lib/content";
import { recordEnquiry } from "@/lib/enquiries";

export const OPEN_SURVEY_EVENT = "chagika:open-survey";

/** Fire from anywhere on the client to open the survey dialog. */
export function openSurveyDialog() {
  window.dispatchEvent(new Event(OPEN_SURVEY_EVENT));
}

const field =
  "w-full rounded-2xl border border-forest-800/12 bg-white px-4 py-3 text-sm text-ink transition-colors placeholder:text-forest-800/35 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

const label = "mb-1.5 block text-sm font-semibold text-ink";

/** WhatsApp uses *asterisks* for bold. Blank lines separate the block. */
function buildMessage(data: {
  name: string;
  phone: string;
  location: string;
  interest: string;
  notes: string;
}) {
  const lines = [
    "*New Home Survey Request*",
    "",
    `*Name:* ${data.name}`,
    `*Phone:* ${data.phone}`,
    `*Location:* ${data.location}`,
    `*System Interest:* ${data.interest}`,
  ];

  if (data.notes.trim()) {
    lines.push("", "*Additional Notes:*", data.notes.trim());
  }

  lines.push("", `_Sent from the ${company.name} website_`);
  return lines.join("\n");
}

export default function SurveyDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setSent(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_SURVEY_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SURVEY_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    const details = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      location: String(form.get("location") ?? ""),
      interest: String(form.get("interest") ?? ""),
      notes: String(form.get("notes") ?? ""),
    };

    // Log it in the CMS so the team has a record even if the visitor never
    // presses send in WhatsApp. Deliberately not awaited: the WhatsApp hand-off
    // below must happen inside the click, or the browser blocks the popup.
    void recordEnquiry({
      name: details.name,
      phone: details.phone,
      location: details.location,
      service: details.interest,
      message: details.notes,
      source: "survey-dialog",
    });

    const to = company.phoneHref.replace(/\D/g, "");
    window.open(
      `https://wa.me/${to}?text=${encodeURIComponent(buildMessage(details))}`,
      "_blank",
      "noopener,noreferrer",
    );

    setSent(true);
  }

  return (
    <dialog
      ref={ref}
      onClose={() => setOpen(false)}
      onClick={(e) => {
        // Clicking the backdrop (the dialog element itself) closes it.
        if (e.target === ref.current) setOpen(false);
      }}
      aria-labelledby="survey-title"
      className="w-[min(34rem,calc(100vw-1.5rem))] rounded-card bg-cream p-0 backdrop:bg-forest-900/70 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[85vh] overflow-y-auto p-7 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand-600">
              <span className="inline-block size-1.5 rounded-full bg-current" />
              Engineering Request
            </span>
            <h2
              id="survey-title"
              className="display mt-3 text-3xl text-ink sm:text-4xl"
            >
              Request Home Survey
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-forest-800/10 transition-colors hover:bg-mint-100"
          >
            <svg viewBox="0 0 24 24" fill="none" className="size-4">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {sent ? (
          <div className="mt-8 rounded-card bg-mint-200 p-7 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-forest-800 text-lime-accent">
              <svg viewBox="0 0 24 24" fill="none" className="size-6">
                <path
                  d="m5 12 5 5L19 7"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <p className="mt-5 text-lg font-bold text-ink">
              WhatsApp is opening
            </p>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/70">
              Your request is pre-filled in a chat with us. Press send in
              WhatsApp to reach our engineers. If nothing opened, call{" "}
              <a
                href={`tel:${company.phoneHref}`}
                className="font-semibold text-brand-700 underline underline-offset-2"
              >
                {company.phone}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 rounded-full bg-forest-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-900"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="survey-name" className={label}>
                Full Name
              </label>
              <input
                id="survey-name"
                name="name"
                required
                autoComplete="name"
                placeholder="John Doe"
                className={field}
              />
            </div>

            <div>
              <label htmlFor="survey-phone" className={label}>
                Phone Number
              </label>
              <input
                id="survey-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+254..."
                className={field}
              />
            </div>

            <div>
              <label htmlFor="survey-location" className={label}>
                Location / Area
              </label>
              <input
                id="survey-location"
                name="location"
                required
                placeholder="e.g., Gikambura, Kikuyu"
                className={field}
              />
            </div>

            <div>
              <label htmlFor="survey-interest" className={label}>
                System Interest
              </label>
              <select
                id="survey-interest"
                name="interest"
                required
                defaultValue={surveyOptions[0]}
                className={field}
              >
                {surveyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="survey-notes" className={label}>
                Additional Notes
              </label>
              <textarea
                id="survey-notes"
                name="notes"
                rows={3}
                placeholder="Roof type, rough monthly KPLC bill, what you want the system to run."
                className={`${field} resize-y`}
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-brand-500 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="size-5">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.73 2.64 4.19 3.7.58.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
              </svg>
              Send via WhatsApp
            </button>

            <p className="text-center text-xs leading-relaxed text-forest-800/50">
              Opens WhatsApp with your details pre-filled. Nothing is sent until
              you press send there.
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
