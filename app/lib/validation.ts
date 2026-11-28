/**
 * Shared by the client form (instant feedback) and the API route
 * (server-side check), so the rules live in exactly one place.
 */
export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = "Please enter your name.";

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (message.length < 10) {
    errors.message = "Tell us a little more (at least 10 characters).";
  }

  return errors;
}

/** Safely turn unknown input (e.g. a request body) into ContactValues. */
export function toContactValues(input: unknown): ContactValues {
  const source = (input ?? {}) as Record<string, unknown>;
  const read = (key: ContactField) =>
    typeof source[key] === "string" ? (source[key] as string) : "";

  return { name: read("name"), email: read("email"), message: read("message") };
}
