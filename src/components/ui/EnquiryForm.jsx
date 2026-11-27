"use client";

import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { useId, useState } from "react";
import { membershipPlans } from "@/data/membershipPlans";
import { submitEnquiry } from "@/lib/submitEnquiry";

const PHONE_RE = /^[+]?[0-9\s-]{7,16}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!PHONE_RE.test(v.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim()))
    errors.email = "Enter a valid email address.";
  return errors;
}

const fieldCls =
  "w-full border bg-black/60 px-4 py-3 text-white placeholder:text-muted transition-colors duration-200 focus:border-gold focus:outline-none";

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-xs font-semibold uppercase tracking-widest text-silver"
      >
        {label}
        {required ? (
          <span className="text-gold" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="normal-case tracking-normal text-muted">
            {" "}
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-gold-light">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm({ initialPlan = "", onDone }) {
  const uid = useId();
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    plan: initialPlan,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("loading");
    try {
      const { mode } = await submitEnquiry(values);
      setFeedback(
        mode === "whatsapp"
          ? "WhatsApp opened with your enquiry. Press send there to complete it."
          : "Thank you. Your enquiry has been sent and we will be in touch.",
      );
      setStatus("success");
      onDone?.();
    } catch (err) {
      setFeedback(err.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const id = (n) => `${uid}-${n}`;
  const border = (k) => (errors[k] ? "border-gold-light" : "border-line");

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 py-10 text-center"
      >
        <CheckCircle2 className="size-12 text-gold" aria-hidden="true" />
        <p className="max-w-sm text-soft">{feedback}</p>
        <button
          type="button"
          onClick={() => {
            setValues({
              name: "",
              phone: "",
              email: "",
              plan: "",
              message: "",
            });
            setStatus("idle");
          }}
          className="text-sm uppercase tracking-widest text-gold hover:text-gold-light"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id={id("name")} label="Full Name" required error={errors.name}>
        <input
          id={id("name")}
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={set("name")}
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${id("name")}-error` : undefined}
          className={`${fieldCls} ${border("name")}`}
          placeholder="Your name"
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={id("phone")}
          label="Phone Number"
          required
          error={errors.phone}
        >
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set("phone")}
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id("phone")}-error` : undefined}
            className={`${fieldCls} ${border("phone")}`}
            placeholder="Your phone number"
          />
        </Field>
        <Field id={id("email")} label="Email Address" error={errors.email}>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id("email")}-error` : undefined}
            className={`${fieldCls} ${border("email")}`}
            placeholder="you@example.com"
          />
        </Field>
      </div>
      <Field id={id("plan")} label="Interested Membership">
        <select
          id={id("plan")}
          name="plan"
          value={values.plan}
          onChange={set("plan")}
          className={`${fieldCls} border-line`}
        >
          <option value="">Not sure yet</option>
          {membershipPlans.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name} Membership
            </option>
          ))}
        </select>
      </Field>
      <Field id={id("message")} label="Message">
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          value={values.message}
          onChange={set("message")}
          className={`${fieldCls} border-line resize-none`}
          placeholder="Tell us about your goals"
        />
      </Field>

      {status === "error" && (
        <p
          role="alert"
          className="flex items-start gap-2 border border-gold-dark/50 bg-gold/5 p-3 text-sm text-gold-light"
        >
          <TriangleAlert
            className="mt-0.5 size-4 shrink-0"
            aria-hidden="true"
          />
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-gold px-7 py-3 font-display text-lg tracking-widest text-black transition-colors duration-200 hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
            SENDING...
          </>
        ) : (
          "START YOUR JOURNEY"
        )}
      </button>
    </form>
  );
}
