"use client";

import { useActionState } from "react";
import { registerEmail, type RegistrationState } from "./actions";

const initialState: RegistrationState = { status: "idle", email: "" };

export default function RegistrationForm() {
  const [state, formAction, pending] = useActionState(registerEmail, initialState);

  if (state.status === "success") {
    return <p role="status">Thanks! You’re on the waiting list.</p>;
  }

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label htmlFor="email" className="text-sm font-medium">Email address</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
        defaultValue={state.email}
        aria-invalid={state.status === "invalid"}
        aria-describedby={state.status === "invalid" ? "email-error" : undefined}
        className="h-12 w-full rounded-lg bg-white px-4 text-zinc-900"
      />
      {state.status === "invalid" && <p id="email-error" role="alert">Enter a valid email address.</p>}
      {state.status === "error" && <p role="alert">We couldn’t save your email. Please try again.</p>}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 h-12 rounded-full bg-white px-5 font-medium text-zinc-900 hover:bg-zinc-200 disabled:opacity-70"
      >
        {pending ? "Joining…" : "Join waiting list"}
      </button>
    </form>
  );
}
