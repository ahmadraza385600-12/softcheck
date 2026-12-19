"use client";

import { useState, type FormEvent } from "react";

type FieldName = "name" | "email" | "subject" | "message";

type FormValues = Record<FieldName, string>;

type FieldErrors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};
  const email = values.email.trim();
  const message = values.message.trim();

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email =
      "Please enter a valid email address, for example name@example.com.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }

  if (!message) {
    errors.message = "Please enter a message.";
  } else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Your message must be at least ${MIN_MESSAGE_LENGTH} characters. It is currently ${message.length}.`;
  }

  return errors;
}

const INPUT_BASE_CLASS =
  "w-full rounded-xl border bg-surface px-3 py-2.5 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2";

function fieldClass(hasError: boolean): string {
  return hasError
    ? `${INPUT_BASE_CLASS} border-red-600 focus:border-red-600 focus:ring-red-600/20`
    : `${INPUT_BASE_CLASS} border-border focus:border-primary focus:ring-primary/20`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={`${id}-error`}
      role="alert"
      className="text-sm font-medium text-red-600"
    >
      {message}
    </p>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const next = { ...current };
      delete next[name];
      return next;
    });
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // Demo only: there is no backend, so nothing is sent anywhere.
    setValues(EMPTY_VALUES);
    setErrors({});
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {submitted && (
        <div
          role="status"
          className="rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm leading-6 text-text"
        >
          <span className="font-semibold text-primary">Thanks! </span>
          This is a demo form, so no message was sent and nothing left your
          browser. Feel free to fill it in again.
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-sm font-medium text-text"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => handleChange("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your name"
            className={fieldClass(Boolean(errors.name))}
          />
          <FieldError id="contact-name" message={errors.name} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-sm font-medium text-text"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => handleChange("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="name@example.com"
            className={fieldClass(Boolean(errors.email))}
          />
          <FieldError id="contact-email" message={errors.email} />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="contact-subject"
            className="text-sm font-medium text-text"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={(event) => handleChange("subject", event.target.value)}
            aria-invalid={errors.subject ? true : undefined}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            placeholder="What is your message about?"
            className={fieldClass(Boolean(errors.subject))}
          />
          <FieldError id="contact-subject" message={errors.subject} />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="text-sm font-medium text-text"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            value={values.message}
            onChange={(event) => handleChange("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            placeholder="Write your message here (at least 10 characters)"
            className={fieldClass(Boolean(errors.message))}
          />
          <FieldError id="contact-message" message={errors.message} />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
          >
            Send message
          </button>
        </div>
      </div>
    </form>
  );
}
