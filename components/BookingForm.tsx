"use client";

import { useMemo, useState } from "react";
import { MS39_BRANCHES, PRIMARY_PHONE, telHref, whatsappHref } from "@/lib/site";
import { Phone, WhatsApp, Info, Check } from "./Icons";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "not_configured" }
  | { kind: "error"; message: string };

export default function BookingForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({ name: "", phone: "", branch: "", date: "", message: "", consent: false });
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const set = (k: string, v: string | boolean) => setValues((s) => ({ ...s, [k]: v }));

  function validate() {
    const e: Record<string, string> = {};
    if (values.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^[+\d][\d\s\-()]{6,19}$/.test(values.phone.trim())) e.phone = "Please enter a valid contact number, e.g. 0300 1234567.";
    if (!MS39_BRANCHES.some((b) => b.slug === values.branch)) e.branch = "Please choose Rawalpindi or Islamabad.";
    if (values.date && values.date < today) e.date = "Please choose today or a later date.";
    if (!values.consent) e.consent = "Please confirm that you agree to be contacted.";
    return e;
  }

  const summary = () => {
    const b = MS39_BRANCHES.find((x) => x.slug === values.branch);
    return [
      "Hello Amanat Eye Hospital, I would like to request an MS-39 Guided Femto LASIK consultation.",
      `Name: ${values.name}`,
      `Contact number: ${values.phone}`,
      `Preferred branch: ${b?.city ?? "—"}`,
      values.date ? `Preferred date: ${values.date}` : "",
      values.message ? `Message: ${values.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/appointment/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) setStatus({ kind: "sent" });
      else if (data.code === "not_configured") setStatus({ kind: "not_configured" });
      else setStatus({ kind: "error", message: data.message || "Something went wrong. Please call or WhatsApp us instead." });
    } catch {
      setStatus({ kind: "error", message: "We could not reach the server. Please call or WhatsApp us instead." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="form-result ok" role="status">
        <Check width={28} height={28} />
        <h2>Request received</h2>
        <p>
          Thank you. Your consultation request has been submitted to our team. <strong>This is not a confirmed appointment</strong> — a member of our team will contact you on the number you provided to arrange a time.
        </p>
      </div>
    );
  }

  if (status.kind === "not_configured") {
    return (
      <div className="form-result warn" role="status">
        <Info width={28} height={28} />
        <h2>Your request has not been sent yet</h2>
        <p>
          Online request submission is not connected at the moment, so nothing has been sent to the hospital and no appointment has been made. You can send the details you entered straight to our team on WhatsApp, or call us.
        </p>
        <div className="contact-actions">
          <a className="btn btn-primary" href={whatsappHref(summary())} target="_blank" rel="noopener noreferrer">
            <WhatsApp width={18} height={18} /> <span>Send these details on WhatsApp</span>
          </a>
          <a className="btn btn-ghost" href={telHref(PRIMARY_PHONE)}>
            <Phone width={18} height={18} /> <span>Call {PRIMARY_PHONE}</span>
          </a>
        </div>
        <button type="button" className="text-link as-button" onClick={() => setStatus({ kind: "idle" })}>
          Edit my details
        </button>
      </div>
    );
  }

  const field = (id: string) => ({
    id: `f-${id}`,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `e-${id}` : undefined,
  });
  const err = (id: string) =>
    errors[id] ? (
      <p className="field-error" id={`e-${id}`} role="alert">
        {errors[id]}
      </p>
    ) : null;

  return (
    <form className="booking-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="f-name">Patient name</label>
        <input {...field("name")} name="name" type="text" autoComplete="name" required value={values.name} onChange={(e) => set("name", e.target.value)} />
        {err("name")}
      </div>
      <div className="field">
        <label htmlFor="f-phone">Contact number</label>
        <input {...field("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" required value={values.phone} onChange={(e) => set("phone", e.target.value)} />
        {err("phone")}
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-branch">Preferred branch</label>
          <select {...field("branch")} name="branch" required value={values.branch} onChange={(e) => set("branch", e.target.value)}>
            <option value="">Select a branch</option>
            {MS39_BRANCHES.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.city}
              </option>
            ))}
          </select>
          <p className="field-hint">MS-39 Guided Femto LASIK is available at Rawalpindi and Islamabad only.</p>
          {err("branch")}
        </div>
        <div className="field">
          <label htmlFor="f-date">
            Preferred appointment date <span className="opt">(optional)</span>
          </label>
          <input {...field("date")} name="date" type="date" min={today} value={values.date} onChange={(e) => set("date", e.target.value)} />
          {err("date")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-message">
          Message <span className="opt">(optional)</span>
        </label>
        <textarea id="f-message" name="message" rows={4} maxLength={800} value={values.message} onChange={(e) => set("message", e.target.value)} />
      </div>
      <div className="field consent">
        <label className="check">
          <input {...field("consent")} type="checkbox" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} />
          <span>
            I agree that Amanat Eye Hospital may contact me by phone or WhatsApp about this request. I understand that my details will be used only to arrange my consultation and that submitting this form does not confirm an appointment.
          </span>
        </label>
        {err("consent")}
      </div>
      {status.kind === "error" && (
        <p className="field-error" role="alert">
          {status.message}
        </p>
      )}
      <button type="submit" className="btn btn-primary btn-block" disabled={status.kind === "sending"}>
        <span>{status.kind === "sending" ? "Sending request…" : "Request a Consultation"}</span>
      </button>
    </form>
  );
}
