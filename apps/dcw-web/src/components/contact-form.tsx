"use client";

import { useState, type FormEvent, type ReactNode } from "react";

type State = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [mailto, setMailto] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string; mailto?: string };
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error ?? "The message could not be sent.");
      }
      setMailto(payload.mailto ?? null);
      setState("success");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error && !(error instanceof TypeError || error instanceof SyntaxError)
          ? error.message
          : "We could not reach the server. Check your connection and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" aria-busy={state === "submitting"}>
      <div className="hidden" aria-hidden="true">
        <label>
          Company website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name"><input id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" /></Field>
        <Field label="Email"><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" /></Field>
      </div>
      <Field label="Subject"><input id="subject" name="subject" required minLength={3} maxLength={140} /></Field>
      <Field label="What do you want to build?" hint="At least 20 characters.">
        <textarea id="body" name="body" required minLength={20} maxLength={5000} rows={7} aria-describedby="body-hint" />
      </Field>
      <button type="submit" disabled={state === "submitting"} className="btn btn-gold min-w-44">
        {state === "submitting" ? "Sending…" : "Send message"}
      </button>
      <p className="muted text-base">We use these details only to reply to you.</p>
      <div role="status" aria-live="polite">
        {state === "success" ? (
          <p className="border-l-4 border-[color:var(--ok)] pl-4 text-lg font-semibold">
            {mailto ? (
              <>
                One more step: <a className="link" href={mailto}>open your email draft</a> and press send.
              </>
            ) : (
              "Message sent. Thank you for writing to us."
            )}
          </p>
        ) : null}
        {state === "error" ? (
          <p className="border-l-4 border-[color:var(--danger)] pl-4 text-lg font-semibold text-[color:var(--danger)]">
            {message} Your message is still in the form.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="field">
      <label>
        {label}
        {children}
      </label>
      {hint ? <small id="body-hint">{hint}</small> : null}
    </div>
  );
}
