"use client";

import { useId, useMemo, useState } from "react";
import { site } from "@/config/site";

type QuickState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

type QuickErrors = Partial<Record<keyof QuickState, string>>;

type Status = "idle" | "submitting" | "sent" | "error";

type SummaryRow = [label: string, value: string];

/** Same FormSubmit alias (for andy@powerbrandsny.com) as the full quote form. */
const FORM_ENDPOINT = "https://formsubmit.co/af3580968efec29d4fdfbdbad881c54a";
const submitTimeoutMs = 150_000;

const emptyQuick: QuickState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  message: "",
};

function newReference() {
  const stamp = Date.now().toString(36).slice(-6).toUpperCase();
  return `PB-${stamp}`;
}

/**
 * Low-friction "Quick question" form for visitors who aren't ready for a full
 * run spec yet. Rendered by QuoteBuilder inside the shared form card.
 */
export function QuickInquiry({
  tabId,
  panelId,
  onSwitchToFull,
  onBusyChange,
  onSentChange,
}: {
  tabId: string;
  panelId: string;
  onSwitchToFull: () => void;
  onBusyChange?: (busy: boolean) => void;
  onSentChange?: (sent: boolean) => void;
}) {
  const baseId = useId();
  const [form, setForm] = useState<QuickState>(emptyQuick);
  const [errors, setErrors] = useState<QuickErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [sentSummary, setSentSummary] = useState<SummaryRow[]>([]);
  const [sentMessage, setSentMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const submitting = status === "submitting";

  const briefText = useMemo(() => {
    const lines = [
      `Powerbrands quick inquiry${reference ? ` ${reference}` : ""}`,
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || "—"}`,
      `How can we help?: ${form.message.trim()}`,
    ];
    return lines.join("\n");
  }, [form, reference]);

  function update<K extends keyof QuickState>(key: K, value: QuickState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(): QuickErrors {
    const next: QuickErrors = {};
    if (!form.name.trim()) next.name = "Add your name.";
    if (!form.company.trim()) next.company = "Add a company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Add a valid email.";
    }
    if (!form.message.trim()) next.message = "Tell us how we can help.";
    return next;
  }

  function buildPayload(ref: string) {
    const data = new FormData();
    const email = form.email.trim();
    const company = form.company.trim();
    data.append("_subject", `Powerbrands Quick Inquiry — ${company} (${ref})`);
    data.append("_replyto", email);
    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("_honey", honeypot);
    data.append("Reference ID", ref);
    data.append("Inquiry type", "Quick question");
    data.append("Name", form.name.trim());
    data.append("Company", company);
    data.append("Email", email);
    data.append("Phone", form.phone.trim() || "—");
    data.append("How can we help?", form.message.trim());
    data.append("Submitted from", "https://powerbrandsprocessing.com/quote/?mode=quick");
    return data;
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(`${baseId}-${first}`)?.focus();
      return;
    }
    const ref = newReference();
    setReference(ref);
    setStatus("submitting");
    onBusyChange?.(true);
    setCopied(false);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), submitTimeoutMs);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json, text/html" },
        body: buildPayload(ref),
        signal: controller.signal,
      });
      const text = await response.text();
      const delivered =
        response.ok &&
        (/submitted successfully/i.test(text) || /"success"\s*:\s*"?true"?/i.test(text));
      if (!delivered) throw new Error(`Form endpoint responded ${response.status}`);

      setSentSummary([
        ["Reference ID", ref],
        ["Name", form.name.trim()],
        ["Company", form.company.trim()],
        ["Email", form.email.trim()],
        ["Phone", form.phone.trim() || "—"],
      ]);
      setSentMessage(form.message.trim());
      setStatus("sent");
      onSentChange?.(true);
      try {
        window.gtag?.("event", "quote_submitted", { form_mode: "quick" });
      } catch {
        // Analytics must never block the confirmation.
      }
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
      onBusyChange?.(false);
      window.setTimeout(
        () => document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" }),
        0,
      );
    }
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function sendAnother() {
    setForm(emptyQuick);
    setErrors({});
    setReference(null);
    setSentSummary([]);
    setSentMessage("");
    setStatus("idle");
    setCopied(false);
    setHoneypot("");
    onSentChange?.(false);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Powerbrands Quick Inquiry — ${form.company.trim()}${reference ? ` (${reference})` : ""}`,
  )}&body=${encodeURIComponent(briefText)}`;

  if (status === "sent" && reference) {
    return (
      <div className="border border-forest bg-paper p-6 sm:p-8" role="status">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
          Message sent · {reference}
        </p>
        <h3 className="mt-3 font-serif text-4xl text-forest">Message sent.</h3>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          Thank you. Your question was delivered to {site.email}. We&apos;ll reply to{" "}
          {form.email.trim()} soon. Keep reference {reference} for your records.
        </p>
        <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
          {sentSummary.map(([label, value]) => (
            <div key={label} className="bg-paper px-4 py-3">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                {label}
              </dt>
              <dd className="mt-1 break-words text-sm leading-6 text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        {sentMessage ? (
          <div className="mt-4 border border-line px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
              How can we help?
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-ink">{sentMessage}</p>
          </div>
        ) : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={sendAnother}
            className="inline-flex items-center justify-center bg-forest px-5 py-3 text-sm font-medium text-cream"
          >
            Send another message
          </button>
          <button
            type="button"
            onClick={onSwitchToFull}
            className="inline-flex items-center justify-center border border-forest px-5 py-3 text-sm font-medium text-forest"
          >
            Switch to full quote
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      onSubmit={onSubmit}
      noValidate
      className="relative border border-stone bg-paper"
    >
      {status === "error" ? (
        <div role="alert" className="border-b border-forest bg-cream px-5 py-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
            Not sent{reference ? ` · ${reference}` : ""}
          </p>
          <p className="mt-2 text-sm leading-6 text-forest">
            We couldn&apos;t send your message just now. Your answers are still here, so you can
            try again, or email us directly so nothing is lost.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={mailto}
              className="inline-flex items-center justify-center bg-forest px-5 py-3 text-sm font-medium text-cream"
            >
              Email {site.email} directly
            </a>
            <button
              type="button"
              onClick={copyBrief}
              className="inline-flex items-center justify-center border border-forest px-5 py-3 text-sm font-medium text-forest"
            >
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        </div>
      ) : null}
      {Object.keys(errors).length > 0 ? (
        <p role="alert" className="border-b border-stone px-5 py-3 text-sm text-forest">
          Complete the fields marked below. Your message is not sent until those are filled.
        </p>
      ) : null}

      {/* Honeypot: hidden from people, filled only by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </label>
      </div>

      <fieldset disabled={submitting} className="contents">
        <div className="border-b border-line px-5 py-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
            Quick question
          </p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            Not ready for a full spec yet? Send a short note and we&apos;ll get back to you.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block" htmlFor={`${baseId}-name`}>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                Name
              </span>
              <input
                id={`${baseId}-name`}
                className="field mt-3"
                autoComplete="name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
              />
              {errors.name ? (
                <span className="mt-2 block text-sm text-forest">{errors.name}</span>
              ) : null}
            </label>
            <label className="block" htmlFor={`${baseId}-company`}>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                Company
              </span>
              <input
                id={`${baseId}-company`}
                className="field mt-3"
                autoComplete="organization"
                value={form.company}
                onChange={(event) => update("company", event.target.value)}
              />
              {errors.company ? (
                <span className="mt-2 block text-sm text-forest">{errors.company}</span>
              ) : null}
            </label>
            <label className="block" htmlFor={`${baseId}-email`}>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                Email
              </span>
              <input
                id={`${baseId}-email`}
                type="email"
                className="field mt-3"
                autoComplete="email"
                value={form.email}
                onChange={(event) => update("email", event.target.value)}
              />
              {errors.email ? (
                <span className="mt-2 block text-sm text-forest">{errors.email}</span>
              ) : null}
            </label>
            <label className="block" htmlFor={`${baseId}-phone`}>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                Phone <span className="tracking-normal text-muted">(optional)</span>
              </span>
              <input
                id={`${baseId}-phone`}
                type="tel"
                className="field mt-3"
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
              />
            </label>
            <label className="block sm:col-span-2" htmlFor={`${baseId}-message`}>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                How can we help?
              </span>
              <textarea
                id={`${baseId}-message`}
                className="field mt-3"
                value={form.message}
                onChange={(event) => update("message", event.target.value)}
                placeholder="MOQs, pricing ranges, turnaround, or a quick intro call."
              />
              {errors.message ? (
                <span className="mt-2 block text-sm text-forest">{errors.message}</span>
              ) : null}
            </label>
          </div>
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm leading-6 text-muted">
          {submitting
            ? "Sending your message. This can take up to a minute, so please keep this page open."
            : `Submitting sends your message directly to ${site.email}.`}
        </p>
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="inline-flex items-center justify-center bg-forest px-6 py-3.5 text-sm font-medium tracking-wide text-cream hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? "Sending…" : status === "error" ? "Try sending again" : "Send message"}
        </button>
      </div>
    </form>
  );
}
