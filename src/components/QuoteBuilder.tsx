"use client";

import { useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import {
  acceptExtensions,
  categories,
  fileAccept,
  hardwareStates,
  maxFileBytes,
  maxFiles,
  models,
  partners,
  timelines,
  volumes,
  type PartnerId,
} from "@/config/content";
import { locationLine, site } from "@/config/site";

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
  notes: string;
};

type FileItem = { id: string; file: File };

type Errors = Partial<Record<keyof FormState | "files" | "partner", string>>;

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
  const [reference, setReference] = useState<string | null>(null);
  const [lockedPartner, setLockedPartner] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const confirmed = reference !== null && lockedPartner === partner;

  const briefText = useMemo(() => {
    if (!reference) return "";
    const lines = [
      `Powerbrands run brief ${reference}`,
      `Partner: ${partnerLabel(partner)}`,
      `Company: ${form.company}`,
      `Contact: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : "",
      `Formats: ${form.categories.join(", ")}`,
      `Model: ${models.find((model) => model.id === form.model)?.label ?? form.model}`,
      `Volume: ${form.volume}`,
      `Target timeline: ${form.timeline}`,
      `Hardware / packaging: ${form.hardware}`,
      files.length
        ? `Dielines: ${files.map((item) => item.file.name).join(", ")}`
        : "Dielines: none attached in this browser",
      form.notes ? `Notes: ${form.notes}` : "",
      "",
      `Prepared for ${site.email}. This brief was assembled in the browser and is not filed until it is sent.`,
    ];
    return lines.filter(Boolean).join("\n");
  }, [files, form, partner, reference]);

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
    let message = "";
    for (const file of incoming) {
      const ext = extensionOf(file.name);
      if (!acceptExtensions.includes(ext as (typeof acceptExtensions)[number])) {
        message = "Use PDF, AI, EPS, PNG, or ZIP files.";
        continue;
      }
      if (file.size > maxFileBytes) {
        message = `${file.name} is over 15 MB.`;
        continue;
      }
      if (next.length >= maxFiles) {
        message = `Attach up to ${maxFiles} files.`;
        break;
      }
      if (next.some((item) => item.file.name === file.name && item.file.size === file.size)) {
        continue;
      }
      next.push({ id: `${file.name}-${file.size}-${file.lastModified}`, file });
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
    return next;
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(`${baseId}-${first}`)?.focus();
      return;
    }
    const stamp = Date.now().toString(36).slice(-6).toUpperCase();
    setReference(`PB-${stamp}`);
    setLockedPartner(partner);
    setCopied(false);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Run brief ${reference ?? ""} — ${form.company}`,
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
              The brief stays in this browser until you email it.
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

        {confirmed && reference ? (
          <div className="mt-12 border border-forest bg-paper p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
              Brief prepared · {reference}
            </p>
            <h3 className="mt-3 font-serif text-4xl text-forest">Your run brief is ready.</h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
              Held in this browser. Email it to {site.email}, or copy it into the
              thread you already have open. Nothing has been filed on a server.
            </p>
            <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
              {[
                ["Partner", partnerLabel(partner)],
                ["Company", form.company],
                ["Contact", `${form.name} · ${form.email}`],
                ["Phone", form.phone || "—"],
                ["Formats", form.categories.join(", ")],
                ["Model", models.find((model) => model.id === form.model)?.label ?? ""],
                ["Volume", form.volume],
                ["Timeline", form.timeline],
                ["Hardware / packaging", form.hardware],
                [
                  "Dielines",
                  files.length ? files.map((item) => item.file.name).join(", ") : "None attached",
                ],
              ].map(([label, value]) => (
                <div key={label} className="bg-paper px-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            {form.notes ? (
              <div className="mt-4 border border-line px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                  Notes
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-ink">{form.notes}</p>
              </div>
            ) : null}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={mailto}
                className="inline-flex items-center justify-center bg-forest px-5 py-3 text-sm font-medium text-cream"
              >
                Email this brief
              </a>
              <button
                type="button"
                onClick={copyBrief}
                className="inline-flex items-center justify-center border border-forest px-5 py-3 text-sm font-medium text-forest"
              >
                {copied ? "Copied" : "Copy brief"}
              </button>
              <button
                type="button"
                onClick={() => setReference(null)}
                className="inline-flex items-center justify-center px-5 py-3 text-sm text-muted"
              >
                Revise brief
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-12 border border-stone bg-paper">
            {Object.keys(errors).length > 0 ? (
              <p role="alert" className="border-b border-stone px-5 py-3 text-sm text-forest">
                Complete the fields marked below. The brief is not sent until those are filled.
              </p>
            ) : null}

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
              <p id={`${baseId}-files`} className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
                05 · Dieline / spec upload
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
                  addFiles(event.dataTransfer.files);
                }}
              >
                <input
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
                  PDF, AI, EPS, PNG, ZIP · 15 MB each
                </span>
              </label>
              {errors.files ? <p className="mt-2 text-sm text-forest">{errors.files}</p> : null}
              {files.length > 0 ? (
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
                        onClick={() => setFiles((current) => current.filter((file) => file.id !== item.id))}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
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

            <div className="flex flex-col gap-4 border-t border-line px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-sm leading-6 text-muted">
                Submitting prepares the brief here. Use the email button on the next
                screen to send it to {site.email}.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center bg-forest px-6 py-3.5 text-sm font-medium tracking-wide text-cream hover:bg-forest-deep"
              >
                Prepare run brief
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
