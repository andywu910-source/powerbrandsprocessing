"use client";

import { useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import {
  acceptExtensions,
  categories,
  fileAccept,
  hardwareStates,
  maxFiles,
  models,
  partners,
  timelines,
  volumes,
  type PartnerId,
} from "@/config/content";
import { locationLine, site } from "@/config/site";
import { QuickInquiry } from "@/components/QuickInquiry";

type FormState = {
  categories: string[];
  model: string;
  volume: string;
  timeline: string;
  hardware: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  artworkLink: string;
  notes: string;
};

type FileItem = { id: string; file: File };

type Errors = Partial<Record<keyof FormState | "files" | "partner", string>>;

type Status = "idle" | "submitting" | "sent" | "error";

type SummaryRow = [label: string, value: string];

type FormMode = "full" | "quick";

/**
 * FormSubmit endpoint for andy@powerbrandsny.com. The random string is the
 * public alias FormSubmit issued for that address (not a secret), so the inbox
 * address is not exposed to scrapers in the page source.
 * The plain (non-/ajax/) endpoint is used on purpose: the /ajax/ endpoint
 * accepts the request but silently drops file attachments.
 */
const FORM_ENDPOINT = "https://formsubmit.co/af3580968efec29d4fdfbdbad881c54a";

/** FormSubmit accepts attachments whose combined size is at most 10 MB. */
const maxTotalFileBytes = 10 * 1024 * 1024;
const submitTimeoutMs = 150_000;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const emptyForm: FormState = {
  categories: [],
  model: "",
  volume: "",
  timeline: "",
  hardware: "",
  name: "",
  company: "",
  email: "",
  phone: "",
  artworkLink: "",
  notes: "",
};

function isPartner(value: string | undefined): value is PartnerId {
  return value === "brand" || value === "dispensary" || value === "cultivator";
}

function extensionOf(name: string) {
  const parts = name.toLowerCase().split(".");
  return parts.length > 1 ? parts.pop() ?? "" : "";
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function partnerLabel(id: string) {
  return partners.find((partner) => partner.id === id)?.short ?? id;
}

function modelLabel(id: string) {
  return models.find((model) => model.id === id)?.label ?? id;
}

function newReference() {
  const stamp = Date.now().toString(36).slice(-6).toUpperCase();
  return `PB-${stamp}`;
}

function dielineSummary(files: FileItem[], link: string) {
  const parts: string[] = [];
  if (files.length) {
    parts.push(
      `Attached: ${files
        .map((item) => `${item.file.name} (${formatBytes(item.file.size)})`)
        .join(", ")}`,
    );
  }
  if (link.trim()) parts.push(`Link: ${link.trim()}`);
  return parts.length ? parts.join(" · ") : "None provided";
}

export function QuoteBuilder() {
  const params = useSearchParams();
  const initialPartner = params.get("partner") ?? "";
  const urlPartner = isPartner(initialPartner) ? initialPartner : "";
  const baseId = useId();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [chosen, setChosen] = useState<{ source: string; value: PartnerId | "" } | null>(null);
  const partner: PartnerId | "" =
    chosen && chosen.source === urlPartner ? chosen.value : urlPartner;
  const [files, setFiles] = useState<FileItem[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [dragOver, setDragOver] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [sentSummary, setSentSummary] = useState<SummaryRow[]>([]);
  const [copied, setCopied] = useState(false);
  const submitting = status === "submitting";

  // Form mode: "Full run quote" (default) or "Quick question"; ?mode=quick opens the quick form.
  const urlMode: FormMode = params.get("mode") === "quick" ? "quick" : "full";
  const [modeChoice, setModeChoice] = useState<{ source: FormMode; value: FormMode } | null>(null);
  const mode: FormMode =
    modeChoice && modeChoice.source === urlMode ? modeChoice.value : urlMode;
  const [quickBusy, setQuickBusy] = useState(false);
  const [quickSent, setQuickSent] = useState(false);
  const [quickKey, setQuickKey] = useState(0);

  function selectMode(next: FormMode, options?: { resetQuick?: boolean }) {
    setModeChoice({ source: urlMode, value: next });
    if (options?.resetQuick) {
      setQuickSent(false);
      setQuickKey((key) => key + 1);
    }
  }

  const totalFileBytes = files.reduce((sum, item) => sum + item.file.size, 0);

  const summaryRows = useMemo<SummaryRow[]>(
    () => [
      ["Reference ID", reference ?? "—"],
      ["Partner type", partnerLabel(partner)],
      ["Company", form.company],
      ["Contact name", form.name],
      ["Email", form.email],
      ["Phone", form.phone || "—"],
      ["Formats / categories", form.categories.join(", ")],
      ["Engagement model", modelLabel(form.model)],
      ["Estimated volume", form.volume],
      ["Target timeline", form.timeline],
      ["Hardware / packaging", form.hardware],
      ["Dielines", dielineSummary(files, form.artworkLink)],
    ],
    [files, form, partner, reference],
  );

  const briefText = useMemo(() => {
    const lines = [
      `Powerbrands quote request${reference ? ` ${reference}` : ""}`,
      ...summaryRows
        .filter(([label]) => label !== "Reference ID" || reference)
        .map(([label, value]) => `${label}: ${value}`),
      form.notes ? `Project notes: ${form.notes}` : "",
    ];
    return lines.filter(Boolean).join("\n");
  }, [form.notes, reference, summaryRows]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function toggleCategory(category: string) {
    setForm((current) => {
      const has = current.categories.includes(category);
      return {
        ...current,
        categories: has
          ? current.categories.filter((item) => item !== category)
          : [...current.categories, category],
      };
    });
    setErrors((current) => ({ ...current, categories: undefined }));
  }

  function addFiles(list: FileList | File[]) {
    const incoming = Array.from(list);
    const next = [...files];
    let total = next.reduce((sum, item) => sum + item.file.size, 0);
    let message = "";
    for (const file of incoming) {
      const ext = extensionOf(file.name);
      if (!acceptExtensions.includes(ext as (typeof acceptExtensions)[number])) {
        message = "Use PDF, AI, EPS, PNG, or ZIP files.";
        continue;
      }
      if (next.length >= maxFiles) {
        message = `Attach up to ${maxFiles} files.`;
        break;
      }
      if (next.some((item) => item.file.name === file.name && item.file.size === file.size)) {
        continue;
      }
      if (total + file.size > maxTotalFileBytes) {
        message = `${file.name} would put attachments over 10 MB total. Remove a file, or share a link below instead.`;
        continue;
      }
      next.push({ id: `${file.name}-${file.size}-${file.lastModified}`, file });
      total += file.size;
    }
    setFiles(next);
    setErrors((current) => ({ ...current, files: message || undefined }));
  }

  function validate(): Errors {
    const next: Errors = {};
    if (!partner) next.partner = "Choose who you are.";
    if (form.categories.length === 0) next.categories = "Select at least one format.";
    if (!form.model) next.model = "Choose turnkey or tolling.";
    if (!form.volume) next.volume = "Choose a volume.";
    if (!form.timeline) next.timeline = "Choose a target timeline.";
    if (!form.hardware) next.hardware = "Tell us where hardware and packaging stand.";
    if (!form.name.trim()) next.name = "Add a contact name.";
    if (!form.company.trim()) next.company = "Add a company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Add a valid email.";
    }
    const link = form.artworkLink.trim();
    if (link && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(link)) {
      next.artworkLink = "Add a full link, like https://drive.google.com/…";
    }
    if (totalFileBytes > maxTotalFileBytes) {
      next.files = "Attachments must total 10 MB or less.";
    }
    return next;
  }

  function buildPayload(ref: string) {
    const data = new FormData();
    const email = form.email.trim();
    const company = form.company.trim();
    data.append("_subject", `Powerbrands Quote Request — ${company} (${ref})`);
    data.append("_replyto", email);
    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("_honey", honeypot);
    data.append("Reference ID", ref);
    data.append("Partner type", partnerLabel(partner));
    data.append("Company", company);
    data.append("Contact name", form.name.trim());
    data.append("Email", email);
    data.append("Phone", form.phone.trim() || "—");
    data.append("Formats / categories", form.categories.join(", "));
    data.append("Engagement model", modelLabel(form.model));
    data.append("Estimated volume", form.volume);
    data.append("Target timeline", form.timeline);
    data.append("Hardware / packaging status", form.hardware);
    data.append(
      "Dielines",
      files.length
        ? `${files.length} file${files.length === 1 ? "" : "s"} attached: ${files
            .map((item) => item.file.name)
            .join(", ")}`
        : "No files attached",
    );
    data.append("Artwork / dielines link", form.artworkLink.trim() || "—");
    data.append("Project notes", form.notes.trim() || "—");
    data.append("Submitted from", "https://powerbrandsprocessing.com/quote/");
    // FormSubmit keeps only the last file when several share one field name,
    // so each file goes under its own field name.
    files.forEach((item, index) => {
      data.append(index === 0 ? "attachment" : `attachment_${index + 1}`, item.file, item.file.name);
    });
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
        ["Partner type", partnerLabel(partner)],
        ["Company", form.company.trim()],
        ["Contact name", form.name.trim()],
        ["Email", form.email.trim()],
        ["Phone", form.phone.trim() || "—"],
        ["Formats / categories", form.categories.join(", ")],
        ["Engagement model", modelLabel(form.model)],
        ["Estimated volume", form.volume],
        ["Target timeline", form.timeline],
        ["Hardware / packaging", form.hardware],
        ["Dielines", dielineSummary(files, form.artworkLink)],
      ]);
      setStatus("sent");
      try {
        window.gtag?.("event", "quote_submitted", {
          partner_type: partner,
          model: form.model,
          form_mode: "full",
        });
      } catch {
        // Analytics must never block the confirmation.
      }
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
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

  function startAnother() {
    setForm(emptyForm);
    setFiles([]);
    setErrors({});
    setReference(null);
    setSentSummary([]);
    setStatus("idle");
    setCopied(false);
    setHoneypot("");
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Powerbrands Quote Request — ${form.company}${reference ? ` (${reference})` : ""}`,
  )}&body=${encodeURIComponent(briefText)}`;

  return (
    <section id="quote" className="bg-cream-deep">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          Request a quote
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 className="max-w-[14ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            Request a quote.
          </h1>
          <div className="max-w-md">
            <p className="text-sm leading-6 text-muted">
              Tell us the partner, the formats, and what you already have in hand.
              Submit the form and your quote request goes straight to our team.
            </p>
            <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-forest">
              <a
                href={`mailto:${site.email}`}
                className="underline decoration-gold underline-offset-4"
              >
                {site.email}
              </a>
              <span className="mx-3 text-gold" aria-hidden>
                ·
              </span>
              {locationLine()}
            </p>
          </div>
        </div>

        <div className="mt-12">
        {mode === "quick" ? (
          <>
            {quickSent ? null : (
              <ModeTabs baseId={baseId} mode={mode} onSelect={selectMode} disabled={quickBusy} />
            )}
            <QuickInquiry
              key={quickKey}
              tabId={`${baseId}-quick-tab`}
              panelId={`${baseId}-quick-panel`}
              onSwitchToFull={() => selectMode("full", { resetQuick: true })}
              onBusyChange={setQuickBusy}
              onSentChange={setQuickSent}
            />
          </>
        ) : (
        <>
        {status === "sent" && reference ? null : (
          <ModeTabs baseId={baseId} mode={mode} onSelect={selectMode} disabled={submitting} />
        )}
        {status === "sent" && reference ? (
          <div className="border border-forest bg-paper p-6 sm:p-8" role="status">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
              Quote request sent · {reference}
            </p>
            <h3 className="mt-3 font-serif text-4xl text-forest">Quote request sent.</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Thank you. Your request was delivered to {site.email}. We&apos;ll reply to{" "}
              {form.email.trim()} with next steps. Keep reference {reference} for your records;
              you can reply to our email with artwork or dielines at any time.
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
            {form.notes ? (
              <div className="mt-4 border border-line px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                  Project notes
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-ink">{form.notes}</p>
              </div>
            ) : null}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={startAnother}
                className="inline-flex items-center justify-center bg-forest px-5 py-3 text-sm font-medium text-cream"
              >
                Submit another quote
              </button>
              <button
                type="button"
                onClick={copyBrief}
                className="inline-flex items-center justify-center border border-forest px-5 py-3 text-sm font-medium text-forest"
              >
                {copied ? "Copied" : "Copy summary"}
              </button>
            </div>
          </div>
        ) : (
          <form
            id={`${baseId}-full-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-full-tab`}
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
                  We couldn&apos;t send your quote request just now. Your answers are still here, so
                  you can try again, or send the same brief to us directly so nothing is lost.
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
                    {copied ? "Copied" : "Copy brief"}
                  </button>
                </div>
              </div>
            ) : null}
            {Object.keys(errors).length > 0 ? (
              <p role="alert" className="border-b border-stone px-5 py-3 text-sm text-forest">
                Complete the fields marked below. The quote request is not sent until those are
                filled.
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
            <fieldset className="border-b border-line px-5 py-6">
              <legend id={`${baseId}-partner`} className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                01 · Partner
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {partners.map((item) => {
                  const selected = partner === item.id;
                  return (
                    <label
                      key={item.id}
                      className={`cursor-pointer border px-4 py-4 ${selected ? "border-forest bg-forest text-cream" : "border-stone text-ink"}`}
                    >
                      <input
                        type="radio"
                        name="partner"
                        className="sr-only"
                        checked={selected}
                        onChange={() => {
                          setChosen({ source: urlPartner, value: item.id });
                          setErrors((current) => ({ ...current, partner: undefined }));
                        }}
                      />
                      <span className="block text-sm font-medium">{item.short}</span>
                    </label>
                  );
                })}
              </div>
              {errors.partner ? <p className="mt-2 text-sm text-forest">{errors.partner}</p> : null}
            </fieldset>

            <fieldset className="border-b border-line px-5 py-6">
              <legend id={`${baseId}-categories`} className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                02 · Formats
              </legend>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((category) => {
                  const selected = form.categories.includes(category);
                  return (
                    <label
                      key={category}
                      className={`cursor-pointer border px-3 py-2 text-sm ${selected ? "border-forest bg-forest text-cream" : "border-stone"}`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={selected}
                        onChange={() => toggleCategory(category)}
                      />
                      {category}
                    </label>
                  );
                })}
              </div>
              {errors.categories ? (
                <p className="mt-2 text-sm text-forest">{errors.categories}</p>
              ) : null}
            </fieldset>

            <fieldset className="border-b border-line px-5 py-6">
              <legend id={`${baseId}-model`} className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                03 · Model
              </legend>
              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                {models.map((model) => {
                  const selected = form.model === model.id;
                  return (
                    <label
                      key={model.id}
                      className={`cursor-pointer border px-4 py-4 ${selected ? "border-forest bg-forest text-cream" : "border-stone"}`}
                    >
                      <input
                        type="radio"
                        name="model"
                        className="sr-only"
                        checked={selected}
                        onChange={() => update("model", model.id)}
                      />
                      <span className="block text-sm font-medium">{model.label}</span>
                      <span className={`mt-1 block text-sm leading-6 ${selected ? "text-cream/75" : "text-muted"}`}>
                        {model.detail}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.model ? <p className="mt-2 text-sm text-forest">{errors.model}</p> : null}
            </fieldset>

            <div className="grid gap-6 border-b border-line px-5 py-6 lg:grid-cols-3">
              <label className="block" htmlFor={`${baseId}-volume`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                  04 · Volume
                </span>
                <select
                  id={`${baseId}-volume`}
                  className="field mt-3"
                  value={form.volume}
                  onChange={(event) => update("volume", event.target.value)}
                >
                  <option value="">Select a range</option>
                  {volumes.map((volume) => (
                    <option key={volume}>{volume}</option>
                  ))}
                </select>
                {errors.volume ? <span className="mt-2 block text-sm text-forest">{errors.volume}</span> : null}
              </label>
              <label className="block" htmlFor={`${baseId}-timeline`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                  Timeline
                </span>
                <select
                  id={`${baseId}-timeline`}
                  className="field mt-3"
                  value={form.timeline}
                  onChange={(event) => update("timeline", event.target.value)}
                >
                  <option value="">Select a target</option>
                  {timelines.map((timeline) => (
                    <option key={timeline}>{timeline}</option>
                  ))}
                </select>
                {errors.timeline ? (
                  <span className="mt-2 block text-sm text-forest">{errors.timeline}</span>
                ) : null}
              </label>
              <label className="block" htmlFor={`${baseId}-hardware`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                  Hardware &amp; pack
                </span>
                <select
                  id={`${baseId}-hardware`}
                  className="field mt-3"
                  value={form.hardware}
                  onChange={(event) => update("hardware", event.target.value)}
                >
                  <option value="">Where things stand</option>
                  {hardwareStates.map((state) => (
                    <option key={state}>{state}</option>
                  ))}
                </select>
                {errors.hardware ? (
                  <span className="mt-2 block text-sm text-forest">{errors.hardware}</span>
                ) : null}
              </label>
            </div>

            <div className="border-b border-line px-5 py-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                05 · Dieline / spec upload <span className="tracking-normal text-muted">(optional)</span>
              </p>
              <label
                className={`mt-4 flex cursor-pointer flex-col items-center justify-center border border-dashed px-5 py-10 text-center ${dragOver ? "border-forest bg-cream" : "border-stone"}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragOver(false);
                  if (!submitting) addFiles(event.dataTransfer.files);
                }}
              >
                <input
                  id={`${baseId}-files`}
                  type="file"
                  className="sr-only"
                  accept={fileAccept}
                  multiple
                  onChange={(event) => {
                    if (event.target.files) addFiles(event.target.files);
                    event.target.value = "";
                  }}
                />
                <span className="text-sm text-forest">Drop files here, or click to browse.</span>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  PDF, AI, EPS, PNG, ZIP · 10 MB total
                </span>
              </label>
              {errors.files ? <p className="mt-2 text-sm text-forest">{errors.files}</p> : null}
              {files.length > 0 ? (
                <>
                  <ul className="mt-4 divide-y divide-line border border-line">
                    {files.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-4 px-3 py-2 text-sm">
                        <span className="min-w-0 truncate">
                          {item.file.name}
                          <span className="ml-2 font-mono text-[11px] text-muted">
                            {formatBytes(item.file.size)}
                          </span>
                        </span>
                        <button
                          type="button"
                          className="shrink-0 text-sm text-forest underline decoration-gold underline-offset-4"
                          onClick={() => {
                            setFiles((current) => current.filter((file) => file.id !== item.id));
                            setErrors((current) => ({ ...current, files: undefined }));
                          }}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {files.length} file{files.length === 1 ? "" : "s"} · {formatBytes(totalFileBytes)} of 10 MB
                  </p>
                </>
              ) : null}
              <label className="mt-5 block" htmlFor={`${baseId}-artworkLink`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                  Artwork / dielines link <span className="tracking-normal text-muted">(optional)</span>
                </span>
                <input
                  id={`${baseId}-artworkLink`}
                  type="url"
                  inputMode="url"
                  className="field mt-3"
                  placeholder="Google Drive, Dropbox, Figma, WeTransfer…"
                  value={form.artworkLink}
                  onChange={(event) => update("artworkLink", event.target.value)}
                />
                {errors.artworkLink ? (
                  <span className="mt-2 block text-sm text-forest">{errors.artworkLink}</span>
                ) : null}
                <span className="mt-2 block text-sm leading-6 text-muted">
                  Larger files? Share a link, or email them to {site.email} and mention your reference ID.
                </span>
              </label>
            </div>

            <div className="grid gap-5 px-5 py-6 sm:grid-cols-2">
              <label className="block" htmlFor={`${baseId}-name`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                  06 · Name
                </span>
                <input
                  id={`${baseId}-name`}
                  className="field mt-3"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name ? <span className="mt-2 block text-sm text-forest">{errors.name}</span> : null}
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
                {errors.email ? <span className="mt-2 block text-sm text-forest">{errors.email}</span> : null}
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
              <label className="block sm:col-span-2" htmlFor={`${baseId}-notes`}>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                  Project notes
                </span>
                <textarea
                  id={`${baseId}-notes`}
                  className="field mt-3"
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                  placeholder="Strains, counts, hardware already purchased, target pack date."
                />
              </label>
            </div>
            </fieldset>

            <div className="flex flex-col gap-4 border-t border-line px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm leading-6 text-muted">
                {submitting
                  ? "Sending your quote request. This can take up to a minute, so please keep this page open."
                  : `Submitting sends your quote request directly to ${site.email}.`}
              </p>
              <button
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
                className="inline-flex items-center justify-center bg-forest px-6 py-3.5 text-sm font-medium tracking-wide text-cream hover:bg-forest-deep disabled:cursor-wait disabled:opacity-60"
              >
                {submitting
                  ? "Sending…"
                  : status === "error"
                    ? "Try sending again"
                    : "Submit quote request"}
              </button>
            </div>
          </form>
        )}
        </>
        )}
        </div>
      </div>
    </section>
  );
}

function ModeTabs({
  baseId,
  mode,
  onSelect,
  disabled,
}: {
  baseId: string;
  mode: FormMode;
  onSelect: (next: FormMode) => void;
  disabled?: boolean;
}) {
  const tabs: { id: FormMode; label: string; hint: string }[] = [
    { id: "full", label: "Full run quote", hint: "Specs, volumes, and dielines" },
    { id: "quick", label: "Quick question", hint: "MOQs, pricing, or an intro" },
  ];

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: FormMode = mode === "full" ? "quick" : "full";
    onSelect(next);
    document.getElementById(`${baseId}-${next}-tab`)?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="How would you like to reach us?"
      className="grid grid-cols-2 border border-b-0 border-stone bg-cream"
    >
      {tabs.map((tab) => {
        const selected = mode === tab.id;
        return (
          <button
            key={tab.id}
            id={`${baseId}-${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${baseId}-${tab.id}-panel`}
            tabIndex={selected ? 0 : -1}
            disabled={disabled}
            onClick={() => onSelect(tab.id)}
            onKeyDown={onKeyDown}
            className={`relative px-3 py-4 text-left transition disabled:cursor-wait sm:px-5 ${
              selected
                ? "bg-paper text-forest"
                : "text-muted hover:bg-paper/60 hover:text-forest"
            }`}
          >
            {selected ? (
              <span className="absolute inset-x-0 top-0 h-[3px] bg-gold" aria-hidden />
            ) : null}
            <span className="block text-sm font-medium sm:text-[15px]">{tab.label}</span>
            <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-gold-ink sm:block">
              {tab.hint}
            </span>
          </button>
        );
      })}
    </div>
  );
}
