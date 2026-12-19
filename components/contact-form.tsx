"use client";

import { useState, type FormEvent } from "react";

type SubmissionState = "idle" | "sending" | "success" | "error";
const API_URL = process.env.NEXT_PUBLIC_CONTACT_API_URL?.replace(/\/$/, "");

export default function ContactForm() {
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!API_URL) {
      setState("error");
      setMessage("The contact service is not configured yet. Please try again later.");
      return;
    }

    const values = new FormData(form);
    const payload = {
      name: String(values.get("name") ?? "").trim(),
      work_email: String(values.get("work_email") ?? "").trim(),
      phone: String(values.get("phone") ?? "").trim(),
      company: String(values.get("company") ?? "").trim(),
      service: String(values.get("service") ?? "").trim(),
      project_description: String(values.get("project_description") ?? "").trim(),
    };

    setState("sending");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/api/contact-leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || "We could not submit your enquiry. Please try again.");
      }

      form.reset();
      setState("success");
      setMessage("Thank you. Your enquiry has been submitted successfully.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit} aria-busy={state === "sending"}>
        <div className="form-row">
          <label>Your name<input name="name" required maxLength={120} placeholder="Full name" disabled={state === "sending"} /></label>
          <label>Work email<input name="work_email" required type="email" maxLength={254} placeholder="you@company.com" disabled={state === "sending"} /></label>
        </div>
        <div className="form-row">
          <label>Phone / WhatsApp<input name="phone" maxLength={40} placeholder="Country code + number" disabled={state === "sending"} /></label>
          <label>Company<input name="company" maxLength={160} placeholder="Company name (optional)" disabled={state === "sending"} /></label>
        </div>
        <label>What do you need help with?
          <select name="service" defaultValue="" required disabled={state === "sending"}>
            <option value="" disabled>Select a service</option>
            <option>Web development</option>
            <option>Android app development</option>
            <option>Custom software</option>
            <option>Dedicated developers</option>
            <option>Other</option>
          </select>
        </label>
        <label>Project details<textarea name="project_description" rows={5} maxLength={5000} placeholder="Tell us about your goals, timeline and requirements..." disabled={state === "sending"} /></label>
        <button className="button button-dark contact-submit" type="submit" disabled={state === "sending"}>
          {state === "sending" && <span className="contact-spinner" aria-hidden="true" />}
          {state === "sending" ? "Submitting..." : "Submit enquiry"}
        </button>
      </form>
      {message && (
        <p className={`contact-feedback contact-feedback-${state}`} role="status" aria-live="polite">
          {message}
        </p>
      )}
    </>
  );
}
