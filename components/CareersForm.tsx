"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/site";

const inputClasses =
  "w-full border border-ink-200 bg-paper-light px-4 py-3 text-sm text-ink-900 placeholder:text-ink-300 focus:border-sand-500 focus:outline-none";

export function CareersForm() {
  const [jobTitle, setJobTitle] = useState("");
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = [
      `Position of interest: ${jobTitle || "Not specified"}`,
      `Name: ${firstName} ${surname}`,
      `E-mail: ${email}`,
      `Telephone: ${phone}`,
      `Address: ${address}`,
      "",
      "Please attach your CV (PDF, DOC or TXT) to this email before sending.",
    ].join("\n");
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      `CV Submission — ${jobTitle || "General Application"}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="jobTitle" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
          Job Title
        </label>
        <input
          id="jobTitle"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          className={inputClasses}
          placeholder="Position you are applying for"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            First Name *
          </label>
          <input
            id="firstName"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="surname" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            Surname *
          </label>
          <input
            id="surname"
            required
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            className={inputClasses}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="careersEmail" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            E-mail address *
          </label>
          <input
            id="careersEmail"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
            Telephone No. *
          </label>
          <input
            id="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClasses}
          />
        </div>
      </div>
      <div>
        <label htmlFor="address" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-ink-500">
          Address *
        </label>
        <textarea
          id="address"
          required
          rows={3}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className={inputClasses}
        />
      </div>
      <div>
        <button
          type="submit"
          className="border border-ink-900 bg-ink-900 px-6 py-3 text-sm font-medium uppercase tracking-wide text-paper-light hover:bg-ink-700"
        >
          Continue to email
        </button>
        <p className="mt-2 text-xs text-ink-400">
          This opens your email application addressed to {site.email} — please attach your CV
          (PDF, DOC or TXT) before sending.
        </p>
      </div>
    </form>
  );
}
