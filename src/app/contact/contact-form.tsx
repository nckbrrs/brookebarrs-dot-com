"use client";

import { useId, useState } from "react";

// Sends to Formspree, which emails Brooke (see README). The form ID is public: it's in every
// visitor's browser anyway.
const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

type Field = "firstName" | "lastName" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

// The old site's error look: white on red, with a circled "!".
function ErrorMessage({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <span id={id} className="mb-1 flex items-center gap-[10px] bg-[#ce2c30] px-[10px] py-[6px] text-[14px] leading-[21px] text-white">
      <svg width="15" height="15" viewBox="0 0 14 14" fill="white" aria-hidden className="shrink-0">
        <path fillRule="evenodd" d="M7 1.556a5.444 5.444 0 1 0 0 10.888A5.444 5.444 0 0 0 7 1.556ZM0 7a7 7 0 1 1 14 0A7 7 0 0 1 0 7Z" />
        <path d="M6.222 8.556V3.111h1.556v5.445H6.222ZM6.222 9.333h1.556v1.556H6.222z" />
      </svg>
      {children}
    </span>
  );
}

const input =
  "block w-full border border-black bg-[#fafafa] p-[10px] leading-[1.5em] text-black transition-[background-color] duration-150 ease-[cubic-bezier(0.33,1,0.68,1)] hover:bg-[#fafafa99] focus:outline-2 focus:outline-offset-2 focus:outline-black";
const required = <span className="opacity-70">(required)</span>;

export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string>();
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  // The form's height when it was sent, kept by the thank-you so the photo beside it doesn't shrink.
  const [sentHeight, setSentHeight] = useState<number>();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Same checks and wording as the old site's form.
    const found: Errors = {};
    if (!data.firstName.trim()) found.firstName = "First Name is required.";
    if (!data.lastName.trim()) found.lastName = "Last Name is required.";
    if (!data.email.trim()) found.email = "Email is required.";
    else if (!(form.elements.namedItem("email") as HTMLInputElement).validity.valid) found.email = "Email is not valid.";
    if (!data.message.trim()) found.message = "Message is required.";
    setErrors(found);
    const bad = [(found.firstName || found.lastName) && "Name", found.email && "Email", found.message && "Message"].filter((s): s is string => !!s);
    if (bad.length) {
      setFormError(`Form submission failed. Review the following information: ${new Intl.ListFormat("en").format(bad)}.`);
      (form.elements.namedItem(Object.keys(found)[0]) as HTMLElement).focus();
      return;
    }

    if (!formId) {
      console.error("Contact form: NEXT_PUBLIC_FORMSPREE_FORM_ID is not set, so nothing was sent.");
      setFormError("This form isn’t set up yet, so your message wasn’t sent.");
      return;
    }

    setStatus("sending");
    setFormError(undefined);
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: "New message from brookebarrs.com" }),
      });
      if (res.ok) {
        setSentHeight(form.offsetHeight);
        return setStatus("sent");
      }
      // Formspree explains what it rejected in { errors: [{ field, message }] }, e.g. "email should be an email".
      const body = await res.json().catch(() => null);
      const reasons = (body?.errors ?? []).map((e: { field?: string; message: string }) => [e.field, e.message].filter(Boolean).join(" ")).join("; ");
      console.error("Contact form: Formspree answered", res.status, body);
      setFormError(`There was an error submitting the form${reasons ? ` (${reasons})` : ""}.`);
    } catch (error) {
      console.error("Contact form:", error);
      setFormError("There was an error submitting the form. Please check your connection and try again.");
    }
    setStatus("idle");
  }

  // In place of the form, what the old site's thank-you page said, in its colors.
  if (status === "sent") {
    return (
      <div role="status" style={{ minHeight: sentHeight }} className="flex h-full flex-col items-center justify-center bg-periwinkle p-[6%] text-center text-bone">
        <h3 className="heading-[4.3] fluid-[4.3]">thank you</h3>
        <p className="mt-8">We’ll get back to you as soon as possible. Usually within 48 hours.</p>
        <p className="mt-4 h-[1.5em]" />
        <p className="mt-4">We look forward to working with you!</p>
      </div>
    );
  }

  const describe = (field: Field) => (errors[field] ? { "aria-invalid": true, "aria-describedby": `${id}-${field}-error` } : {});
  const fieldError = (field: Field) => errors[field] && <ErrorMessage id={`${id}-${field}-error`}>{errors[field]}</ErrorMessage>;

  return (
    <form noValidate onSubmit={submit}>
      {formError && (
        <div role="alert" className="pb-1">
          <ErrorMessage>{formError}</ErrorMessage>
        </div>
      )}

      <fieldset className="mb-5 min-w-0">
        <legend className="pb-1 leading-[1.5em]">Name</legend>
        <div className="grid grid-cols-2 gap-x-[10px]">
          {(
            [
              ["firstName", "First Name", "given-name"],
              ["lastName", "Last Name", "family-name"],
            ] as const
          ).map(([field, label, autoComplete]) => (
            <div key={field} className="min-w-0">
              <label htmlFor={`${id}-${field}`} className="block">
                <span className="fluid-[0.9] mt-1 flex flex-wrap items-baseline gap-x-[0.525em] pb-[2px] leading-[1.5em]">
                  {label}
                  <span className="leading-none opacity-70">(required)</span>
                </span>
                {fieldError(field)}
              </label>
              <input id={`${id}-${field}`} name={field} type="text" autoComplete={autoComplete} aria-required className={input} {...describe(field)} />
            </div>
          ))}
        </div>
      </fieldset>

      <div className="mb-5">
        <label htmlFor={`${id}-email`} className="block pb-1 leading-[1.5em]">
          <span className="inline-block">
            <span className="flex flex-wrap items-baseline gap-x-[0.525em]">
              Email<span className="fluid-[0.9] leading-[1.5em]">{required}</span>
            </span>
            {fieldError("email")}
          </span>
        </label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" aria-required className={input} {...describe("email")} />
      </div>

      <div className="mb-5">
        <label htmlFor={`${id}-message`} className="block pb-1 leading-[1.5em]">
          <span className="inline-block">
            <span className="flex flex-wrap items-baseline gap-x-[0.525em]">
              Message<span className="fluid-[0.9] leading-[1.5em]">{required}</span>
            </span>
            {fieldError("message")}
          </span>
        </label>
        <textarea id={`${id}-message`} name="message" aria-required className={`${input} h-[100px] min-h-[100px] resize-y`} {...describe("message")} />
      </div>

      {/* Formspree drops submissions that fill this in: only bots see it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {/* On hover the bone fill and coral border wipe up over the black. */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="fluid-[1.2] petal-button bg-black text-white [--petal-border:var(--color-coral)] before:bg-bone hover:text-coral disabled:opacity-50"
      >
        <span className="relative">Submit</span>
      </button>
    </form>
  );
}
