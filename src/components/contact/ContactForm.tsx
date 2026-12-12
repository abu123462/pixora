"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleAlert, Loader2, Send } from "lucide-react";
import {
  budgets,
  MESSAGE_MAX,
  submitInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryValues,
} from "@/lib/contact";
import { services, type ServiceId } from "@/lib/services";

const empty: InquiryValues = {
  name: "",
  email: "",
  company: "",
  services: [],
  budget: "",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";
type Field = keyof InquiryValues;

const fieldOrder: Field[] = ["name", "email", "company", "services", "budget", "message"];

export function ContactForm() {
  const [values, setValues] = useState<InquiryValues>(empty);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const update = <K extends Field>(key: K, value: InquiryValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Re-validate as the user types once a field has been visited.
    if (touched[key]) setErrors(validateInquiry(next));
  };

  const blur = (key: Field) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validateInquiry(values));
  };

  const toggleService = (id: ServiceId) => {
    const next = values.services.includes(id)
      ? values.services.filter((s) => s !== id)
      : [...values.services, id];
    setTouched((t) => ({ ...t, services: true }));
    const nextValues = { ...values, services: next };
    setValues(nextValues);
    setErrors(validateInquiry(nextValues));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateInquiry(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));

    const firstInvalid = fieldOrder.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("submitting");
    try {
      await submitInquiry(values);
      setSubmittedName(values.name.trim().split(" ")[0]);
      setStatus("success");
      setValues(empty);
      setTouched({});
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
    }
  };

  const show = (key: Field) => (touched[key] ? errors[key] : undefined);
  const errorCount = fieldOrder.filter((f) => show(f)).length;

  return (
    <div className="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            ref={successRef}
            tabIndex={-1}
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="flex min-h-[32rem] flex-col items-start justify-center outline-none"
          >
            <span className="grid size-14 place-items-center rounded-full bg-[linear-gradient(135deg,var(--color-violet),var(--color-electric))]">
              <Check className="size-7" aria-hidden="true" />
            </span>
            <h2 className="mt-8 text-display-lg font-semibold">Message sent. Thanks, {submittedName}.</h2>
            <p className="mt-4 max-w-[44ch] text-lg text-haze">
              One of our directors will reply within one business day with a
              few questions and times for a first call.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-10 rounded-full border border-line px-5 py-3 text-sm transition hover:bg-white/5"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-7"
            aria-describedby="form-note"
          >
            <div aria-live="polite">
              {errorCount > 0 && status !== "submitting" && (
                <p className="flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                  <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
                  {errorCount === 1 ? "One field needs attention." : `${errorCount} fields need attention.`}
                </p>
              )}
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <TextField
                id="name"
                label="Your name"
                autoComplete="name"
                value={values.name}
                error={show("name")}
                onChange={(v) => update("name", v)}
                onBlur={() => blur("name")}
                required
              />
              <TextField
                id="email"
                type="email"
                label="Work email"
                autoComplete="email"
                value={values.email}
                error={show("email")}
                onChange={(v) => update("email", v)}
                onBlur={() => blur("email")}
                required
              />
            </div>

            <TextField
              id="company"
              label="Company"
              hint="Optional"
              autoComplete="organization"
              value={values.company}
              onChange={(v) => update("company", v)}
              onBlur={() => blur("company")}
            />

            <ChoiceGroup label="What do you need help with?" error={show("services")} id="services">
              {services.map((s, i) => (
                <Chip
                  key={s.id}
                  type="checkbox"
                  name="services"
                  checked={values.services.includes(s.id)}
                  onChange={() => toggleService(s.id)}
                  invalid={!!show("services")}
                  describedBy={show("services") ? "services-error" : undefined}
                  dataField={i === 0 ? "services" : undefined}
                >
                  {s.title}
                </Chip>
              ))}
            </ChoiceGroup>

            <ChoiceGroup label="Estimated budget" error={show("budget")} id="budget">
              {budgets.map((b, i) => (
                <Chip
                  key={b}
                  type="radio"
                  name="budget"
                  checked={values.budget === b}
                  onChange={() => {
                    setTouched((t) => ({ ...t, budget: true }));
                    const next = { ...values, budget: b };
                    setValues(next);
                    setErrors(validateInquiry(next));
                  }}
                  invalid={!!show("budget")}
                  describedBy={show("budget") ? "budget-error" : undefined}
                  dataField={i === 0 ? "budget" : undefined}
                >
                  {b}
                </Chip>
              ))}
            </ChoiceGroup>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="message" className="text-sm font-medium">
                  About your project <span className="text-haze">(required)</span>
                </label>
                <span className="text-xs tabular-nums text-haze" aria-hidden="true">
                  {values.message.length}/{MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id="message"
                data-field="message"
                rows={5}
                maxLength={MESSAGE_MAX}
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                onBlur={() => blur("message")}
                aria-invalid={!!show("message")}
                aria-describedby={show("message") ? "message-error" : "message-hint"}
                placeholder="What are you building, who is it for, and when do you need it?"
                className={inputClass(!!show("message"), "resize-y")}
              />
              {show("message") ? (
                <FieldError id="message-error">{show("message")}</FieldError>
              ) : (
                <p id="message-hint" className="mt-2 text-sm text-haze">
                  A few sentences is plenty. Links to decks or existing sites help.
                </p>
              )}
            </div>

            {status === "error" && (
              <p role="alert" className="text-sm text-danger">
                Your message didn&apos;t go through. Check your connection and try again, or email us directly.
              </p>
            )}

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p id="form-note" className="max-w-[34ch] text-sm text-haze">
                We use your details only to reply to this inquiry.
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-mist px-7 py-4 font-medium text-ink transition hover:bg-white hover:shadow-[0_0_0_6px_rgb(139_108_255_/_0.25)] disabled:opacity-70"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="size-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputClass = (invalid: boolean, extra = "") =>
  `mt-2 block w-full rounded-xl border bg-ink/60 px-4 py-3.5 text-mist placeholder:text-haze/60 transition focus:outline-none focus:ring-2 ${
    invalid
      ? "border-danger/60 focus:ring-danger/40"
      : "border-line hover:border-white/20 focus:border-violet focus:ring-violet/30"
  } ${extra}`;

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-danger">
      <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

type TextFieldProps = {
  id: Field;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  hint?: string;
  type?: "text" | "email";
  autoComplete?: string;
  required?: boolean;
};

function TextField({ id, label, value, onChange, onBlur, error, hint, type = "text", autoComplete, required }: TextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label} <span className="text-haze">({required ? "required" : hint})</span>
      </label>
      <input
        id={id}
        data-field={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass(!!error)}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

function ChoiceGroup({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium">
        {label} <span className="text-haze">(required)</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}

type ChipProps = {
  type: "checkbox" | "radio";
  name: string;
  checked: boolean;
  onChange: () => void;
  invalid: boolean;
  describedBy?: string;
  dataField?: string;
  children: ReactNode;
};

function Chip({ type, name, checked, onChange, invalid, describedBy, dataField, children }: ChipProps) {
  return (
    <label
      className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-electric-soft ${
        checked
          ? "border-transparent bg-[linear-gradient(135deg,rgb(139_108_255_/_0.9),rgb(46_139_255_/_0.9))] text-white"
          : invalid
            ? "border-danger/50 text-mist hover:border-danger"
            : "border-line text-haze hover:border-white/25 hover:text-mist"
      }`}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        aria-describedby={describedBy}
        data-field={dataField}
        className="sr-only"
      />
      {checked && <Check className="size-3.5" aria-hidden="true" />}
      {children}
    </label>
  );
}
