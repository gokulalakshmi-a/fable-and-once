"use client";

import FormField from "./ui/form-field";
import { CONTACT_FIELDS } from "../data/contact";
import { useContactForm } from "../hooks/use-contact-form";

export default function Contact() {
  const { errors, clearError, handleSubmit, isSubmitting, isSuccess, isError } =
    useContactForm();

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-top">
          <span className="contact-eyebrow">03 — LET&apos;S CONNECT</span>
          <span className="contact-note">
            GOOD THINGS START WITH A CONVERSATION.
          </span>
        </div>

        <div className="contact-main">
          <h2>
            Have a story
            <br />
            <span>to tell?</span>
          </h2>

          <p className="contact-description">
            Have an idea or a project? We&apos;d love to hear from you.
            Let&apos;s make something meaningful together.
          </p>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {CONTACT_FIELDS.map((field) => (
              <FormField
                key={field.id}
                id={field.id}
                label={field.label}
                type={field.type === "textarea" ? undefined : field.type}
                multiline={field.type === "textarea"}
                rows={field.rows}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                error={errors[field.id]}
                onValueChange={() => clearError(field.id)}
              />
            ))}

            <button
              type="submit"
              className="contact-cta"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"} <span>↗</span>
            </button>

            {isSuccess && (
              <p className="contact-success" role="status">
                Thank you! Your message has been submitted successfully.
              </p>
            )}

            {isError && (
              <p className="contact-error" role="alert">
                Something went wrong. Please try again in a moment.
              </p>
            )}
          </form>
        </div>

        <div className="contact-footer">
          <span>FABLE &amp; ONCE © 2026</span>
          <span>MADE WITH MEANING.</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </div>
    </section>
  );
}
