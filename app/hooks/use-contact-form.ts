"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  toContactValues,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "../lib/validation";

type Status = "idle" | "submitting" | "success" | "error";

export function useContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  /** Clear a field's error as soon as the user edits it. */
  const clearError = (field: ContactField) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const values = toContactValues(Object.fromEntries(new FormData(form)));
    const found = validateContact(values);

    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.status === 422) {
        const data = (await response.json()) as { errors?: ContactErrors };
        setErrors(data.errors ?? {});
        setStatus("idle");
        return;
      }

      if (!response.ok) throw new Error("Request failed");

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return {
    errors,
    clearError,
    handleSubmit,
    isSubmitting: status === "submitting",
    isSuccess: status === "success",
    isError: status === "error",
  };
}
