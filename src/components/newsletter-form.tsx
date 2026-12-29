"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

type State = {
  message?: string;
  error?: string;
};

async function subscribe(_previousState: State, formData: FormData): Promise<State> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const email = String(formData.get("email") ?? "");

  if (!email.endsWith(".edu.pk")) {
    return { error: "Please use your university email (.edu.pk)." };
  }

  return { message: `Subscribed ${email} to weekly deals!` };
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="primary-button">
      {pending ? "Subscribing…" : "Subscribe"}
    </button>
  );
}

export function NewsletterForm() {
  const [state, formAction] = useActionState(subscribe, {});

  return (
    <form action={formAction} className="newsletter-form">
      <label className="field">
        University email
        <input
          name="email"
          type="email"
          required
          placeholder="you@umt.edu.pk"
        />
      </label>
      <SubmitButton />
      {state.error && <p className="error-message" role="alert">{state.error}</p>}
      {state.message && <p className="success-message">{state.message}</p>}
    </form>
  );
}
