"use client";

import { useState, type FormEvent } from "react";

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function validateContactForm(values: ContactFormState): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim() || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormState>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-testid="contact-form"
      className="space-y-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8"
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3 text-xs text-[var(--color-text-muted)]">
        <strong>Demonstration Form:</strong> Email delivery is not connected in this static
        deployment. Submitting validates your input and displays a demonstration confirmation.
      </div>

      {submitted && (
        <div
          role="status"
          data-testid="contact-success"
          className="rounded-[var(--radius-md)] border border-[var(--color-primary)] bg-[var(--color-primary)]/10 p-4 text-sm text-[var(--color-text)]"
        >
          <strong>Demo Submission Validated:</strong> Thank you, {formData.name}. Your enquiry
          passed validation (no live email was sent).
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
          Full Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)]"
          placeholder="Alex Rivera"
        />
        {errors.name && (
          <p role="alert" className="mt-1 text-xs text-red-500">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)]"
            placeholder="alex@example.com"
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-red-500">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)]"
            placeholder="+1 555 234 5678"
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs text-red-500">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          aria-invalid={Boolean(errors.subject)}
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)]"
          placeholder="Membership enquiry or studio tour"
        />
        {errors.subject && (
          <p role="alert" className="mt-1 text-xs text-red-500">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)]"
          placeholder="Tell us about your fitness goals or preferred studio..."
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs text-red-500">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
      >
        Submit Enquiry (Demo)
      </button>
    </form>
  );
}
