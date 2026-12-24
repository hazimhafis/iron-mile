"use client";

import { FormEvent, useMemo, useState } from "react";
import { requestIntents, type RequestIntent } from "@/lib/site";

type RequestFormProps = {
  defaultIntent?: RequestIntent;
  submitLabel: string;
};

type FormState = {
  name: string;
  contact: string;
  intent: RequestIntent;
  bike: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

function composeRequest(values: FormState) {
  const intentLabel =
    requestIntents.find((item) => item.value === values.intent)?.label ??
    values.intent;

  return [
    "Iron Mile request",
    `Name: ${values.name}`,
    `Contact: ${values.contact}`,
    `Intent: ${intentLabel}`,
    `Bike: ${values.bike || "Not given"}`,
    `Message: ${values.message}`,
  ].join("\n");
}

export function RequestForm({
  defaultIntent = "general",
  submitLabel,
}: RequestFormProps) {
  const [values, setValues] = useState<FormState>({
    name: "",
    contact: "",
    intent: defaultIntent,
    bike: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [composed, setComposed] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const resultId = useMemo(() => "request-result", []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function validate(next: FormState) {
    const nextErrors: FieldErrors = {};
    if (!next.name.trim()) nextErrors.name = "Enter the name for this request.";
    if (!next.contact.trim()) {
      nextErrors.contact = "Enter a phone number or email the shop can use.";
    }
    if (!next.message.trim()) {
      nextErrors.message = "Say what you need done, stored, or hauled.";
    }
    return nextErrors;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setCopied(false);
    setCopyError(null);
    if (Object.keys(nextErrors).length > 0) {
      setComposed(null);
      return;
    }
    setComposed(composeRequest(values));
  }

  async function copyRequest() {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      setCopyError(null);
      return;
    } catch {
      const field = document.createElement("textarea");
      field.value = composed;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      const copiedWithFallback = document.execCommand("copy");
      document.body.removeChild(field);
      if (copiedWithFallback) {
        setCopied(true);
        setCopyError(null);
        return;
      }
      const result = document.querySelector(".request-result pre");
      if (result) {
        const range = document.createRange();
        range.selectNodeContents(result);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopied(false);
      setCopyError("The request could not be copied. The text is selected so you can copy it yourself.");
    }
  }

  return (
    <div className="request-panel">
      <form className="request-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="request-name">Your name</label>
          <input
            id="request-name"
            name="name"
            autoComplete="name"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "request-name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          <p className="field-error" id="request-name-error">
            {errors.name ?? ""}
          </p>
        </div>
        <div className="field">
          <label htmlFor="request-contact">Phone or email</label>
          <input
            id="request-contact"
            name="contact"
            autoComplete="email"
            value={values.contact}
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? "request-contact-error" : undefined}
            onChange={(event) => update("contact", event.target.value)}
          />
          <p className="field-error" id="request-contact-error">
            {errors.contact ?? ""}
          </p>
        </div>
        <div className="field">
          <label htmlFor="request-intent">What you need</label>
          <select
            id="request-intent"
            name="intent"
            value={values.intent}
            onChange={(event) =>
              update("intent", event.target.value as RequestIntent)
            }
          >
            {requestIntents.map((intent) => (
              <option key={intent.value} value={intent.value}>
                {intent.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="request-bike">Bike notes</label>
          <input
            id="request-bike"
            name="bike"
            value={values.bike}
            onChange={(event) => update("bike", event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="request-message">Message</label>
          <textarea
            id="request-message"
            name="message"
            value={values.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "request-message-error" : undefined}
            onChange={(event) => update("message", event.target.value)}
          />
          <p className="field-error" id="request-message-error">
            {errors.message ?? ""}
          </p>
        </div>
        <button className="chip" type="submit">
          {submitLabel}
        </button>
      </form>

      {composed ? (
        <div className="request-result" id={resultId} role="status">
          <p>
            Iron Mile has not published a send-to address yet. Copy this request
            and keep it until phone or email is posted.
          </p>
          <pre>{composed}</pre>
          <div className="chip-row">
            <button className="chip" type="button" onClick={copyRequest}>
              {copied ? "Request copied" : "Copy request"}
            </button>
          </div>
          {copyError ? <p className="field-error">{copyError}</p> : null}
        </div>
      ) : null}
    </div>
  );
}
