"use client";

import { useState, FormEvent } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjornbb";

const services = [
  "Men's Haircut — $30",
  "Men's Haircut W/ Beard — $40",
  "Kid's Haircut (Under 15) — $25",
  "Seniors Haircut (Over 55) — $23",
  "Beard Trim — $15",
  "Hot Towel Shave — $25",
];

const timeSlots = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-brand-card rounded-lg p-10 text-center flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-brand-gold/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-brand-gold">Request Sent!</h3>
        <p className="text-brand-cream/70 max-w-sm">
          We received your appointment request. We&apos;ll be in touch shortly to confirm your time.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm text-brand-gold hover:text-brand-gold-light underline underline-offset-4 transition-colors"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-brand-card rounded-lg p-6 sm:p-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs tracking-widest uppercase text-brand-cream/60">
            Full Name <span className="text-brand-gold">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="John Smith"
            className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream placeholder:text-brand-muted focus:outline-none focus:border-brand-gold transition-colors text-sm"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-xs tracking-widest uppercase text-brand-cream/60">
            Phone Number <span className="text-brand-gold">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(518) 000-0000"
            className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream placeholder:text-brand-muted focus:outline-none focus:border-brand-gold transition-colors text-sm"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-xs tracking-widest uppercase text-brand-cream/60">
          Email Address <span className="text-brand-gold">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="john@email.com"
          className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream placeholder:text-brand-muted focus:outline-none focus:border-brand-gold transition-colors text-sm"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="service" className="text-xs tracking-widest uppercase text-brand-cream/60">
          Service <span className="text-brand-gold">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors text-sm appearance-none cursor-pointer"
        >
          <option value="" disabled className="text-brand-muted">Select a service…</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="date" className="text-xs tracking-widest uppercase text-brand-cream/60">
            Preferred Date <span className="text-brand-gold">*</span>
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            min={new Date().toISOString().split("T")[0]}
            className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors text-sm cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="time" className="text-xs tracking-widest uppercase text-brand-cream/60">
            Preferred Time <span className="text-brand-gold">*</span>
          </label>
          <select
            id="time"
            name="time"
            required
            defaultValue=""
            className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream focus:outline-none focus:border-brand-gold transition-colors text-sm appearance-none cursor-pointer"
          >
            <option value="" disabled>Select a time…</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notes" className="text-xs tracking-widest uppercase text-brand-cream/60">
          Additional Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Anything you'd like us to know (style preferences, first visit, etc.)"
          className="bg-brand-dark border border-brand-cream/10 rounded px-4 py-3 text-brand-cream placeholder:text-brand-muted focus:outline-none focus:border-brand-gold transition-colors text-sm resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-red-400 text-sm text-center">
          Something went wrong. Please try again or call us at (518) 704-5520.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="bg-brand-gold text-brand-brown font-semibold tracking-widest uppercase py-3.5 rounded transition-all duration-200 hover:bg-brand-gold-light disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {status === "submitting" ? "Sending…" : "Request Appointment"}
      </button>

      <p className="text-xs text-brand-muted text-center">
        We&apos;ll confirm your appointment by phone or email within 24 hours.
      </p>
    </form>
  );
}
