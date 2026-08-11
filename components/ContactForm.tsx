"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const inputClasses =
  "w-full border border-ink-200 bg-paper-light px-4 py-3 text-sm text-ink-900 placeholder:text-ink-300 focus:border-sand-500 focus:outline-none";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      subject || "Enquiry via bsjgroupco.com"
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            Name *
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            E-mail address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
          Subject *
        </label>
        <input
          id="subject"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={inputClasses}
          placeholder="What is this regarding?"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
          Message *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClasses}
          placeholder="How can we help?"
        />
      </div>
      <div>
        <button
          type="submit"
          className="border border-ink-900 bg-ink-900 px-6 py-3 text-sm font-medium uppercase tracking-wide text-paper-light hover:bg-ink-700"
        >
          Send message
        </button>
        <p className="mt-2 text-xs text-ink-400">
          Sending this form opens your email application, addressed to {site.email}.
        </p>
      </div>
    </form>
  );
}
