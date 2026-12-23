"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/contact/actions";
import { site } from "@/content/site";

const initialState: ContactState = {
  ok: false,
  fields: { name: "", email: "", storeUrl: "", budget: "", message: "" },
  errors: {},
};

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px]"
      />

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          defaultValue={state.fields.name}
          className="h-14 w-full rounded-xl border border-line bg-surface px-4 outline-none transition-colors focus:border-mint"
          aria-describedby={state.errors.name ? "name-error" : undefined}
        />
        {state.errors.name && (
          <p id="name-error" className="mt-2 text-sm text-[#ff9f9f]">{state.errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state.fields.email}
          className="h-14 w-full rounded-xl border border-line bg-surface px-4 outline-none transition-colors focus:border-mint"
          aria-describedby={state.errors.email ? "email-error" : undefined}
        />
        {state.errors.email && (
          <p id="email-error" className="mt-2 text-sm text-[#ff9f9f]">{state.errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="storeUrl" className="mb-2 block text-sm font-medium">
          Current store URL <span className="text-mist">(optional)</span>
        </label>
        <input
          id="storeUrl"
          name="storeUrl"
          type="url"
          defaultValue={state.fields.storeUrl}
          placeholder="https://"
          className="h-14 w-full rounded-xl border border-line bg-surface px-4 outline-none transition-colors placeholder:text-mist focus:border-mint"
          aria-describedby={state.errors.storeUrl ? "storeUrl-error" : undefined}
        />
        {state.errors.storeUrl && (
          <p id="storeUrl-error" className="mt-2 text-sm text-[#ff9f9f]">{state.errors.storeUrl}</p>
        )}
      </div>

      <div>
        <label htmlFor="budget" className="mb-2 block text-sm font-medium">Budget</label>
        <select
          id="budget"
          name="budget"
          defaultValue={state.fields.budget}
          className="h-14 w-full rounded-xl border border-line bg-surface px-4 outline-none transition-colors focus:border-mint"
          aria-describedby={state.errors.budget ? "budget-error" : undefined}
        >
          <option value="">Select a budget</option>
          <option value="Under $5k">Under $5k</option>
          <option value="$5k-$10k">$5k-$10k</option>
          <option value="$10k-$25k">$10k-$25k</option>
          <option value="$25k-$50k">$25k-$50k</option>
          <option value="$50k+">$50k+</option>
        </select>
        {state.errors.budget && (
          <p id="budget-error" className="mt-2 text-sm text-[#ff9f9f]">{state.errors.budget}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          defaultValue={state.fields.message}
          className="w-full resize-y rounded-xl border border-line bg-surface px-4 py-4 outline-none transition-colors focus:border-mint"
          aria-describedby={state.errors.message ? "message-error" : undefined}
        />
        {state.errors.message && (
          <p id="message-error" className="mt-2 text-sm text-[#ff9f9f]">{state.errors.message}</p>
        )}
      </div>

      {state.message && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-4 text-sm ${
            state.ok
              ? "border-mint/40 bg-mint/10 text-mint"
              : "border-[#ff9f9f]/40 bg-[#ff9f9f]/10 text-[#ff9f9f]"
          }`}
        >
          {state.message}
          {!state.ok && (
            <>
              {" "}
              Email us at{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
              .
            </>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-14 w-full rounded-xl bg-brand px-6 text-sm font-medium text-paper transition-colors hover:bg-violet disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
