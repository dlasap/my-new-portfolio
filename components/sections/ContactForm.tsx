"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot — hidden from humans, irresistible to bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-semibold">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={state.fieldErrors?.name ? "name-error" : undefined}
            className="field"
          />
          {state.fieldErrors?.name && (
            <p id="name-error" role="alert" className="mt-2 text-sm font-medium text-error">
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-semibold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
            className="field"
          />
          {state.fieldErrors?.email && (
            <p id="email-error" role="alert" className="mt-2 text-sm font-medium text-error">
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={state.fieldErrors?.message ? "message-error" : undefined}
          className="field"
        />
        {state.fieldErrors?.message && (
          <p id="message-error" role="alert" className="mt-2 text-sm font-medium text-error">
            {state.fieldErrors.message[0]}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </Button>
        {state.status === "success" && (
          <p role="status" className="font-semibold text-court">
            {state.message}
          </p>
        )}
        {state.status === "error" && state.message && (
          <p role="alert" className="font-medium text-error">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}