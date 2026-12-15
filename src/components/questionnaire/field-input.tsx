"use client";

import type { FieldDefinition, FieldValue } from "@/lib/questionnaire/types";
import { UNSURE_VALUE } from "@/lib/questionnaire/types";
import { fieldOptions } from "@/lib/questionnaire/validation";

type FieldInputProps = {
  field: FieldDefinition;
  value: FieldValue | undefined;
  error?: string;
  onChange: (value: FieldValue) => void;
};

const inputClass =
  "mt-2 w-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[var(--foreground)] outline-none focus:border-[var(--accent)]";

export function FieldInput({ field, value, error, onChange }: FieldInputProps) {
  const options = fieldOptions(field);
  const stringValue = typeof value === "string" ? value : "";

  return (
    <div>
      <label
        htmlFor={field.id}
        className="block text-sm font-semibold text-[var(--foreground)]"
      >
        {field.label}
        {field.required ? (
          <span className="ml-1 text-[var(--accent)]" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      {field.help ? (
        <p className="mt-1 text-sm text-[var(--muted)]">{field.help}</p>
      ) : null}

      {field.type === "text" ? (
        <div>
          <input
            id={field.id}
            type="text"
            className={inputClass}
            value={stringValue === UNSURE_VALUE ? "" : stringValue}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
          />
          {field.allowUnsure ? (
            <label className="mt-2 flex items-center gap-2 text-sm text-[var(--muted)]">
              <input
                type="checkbox"
                checked={stringValue === UNSURE_VALUE}
                onChange={(e) =>
                  onChange(e.target.checked ? UNSURE_VALUE : "")
                }
              />
              Unsure / discuss later
            </label>
          ) : null}
        </div>
      ) : null}

      {field.type === "textarea" ? (
        <div>
          <textarea
            id={field.id}
            className={`${inputClass} min-h-28`}
            value={stringValue === UNSURE_VALUE ? "" : stringValue}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={Boolean(error)}
          />
          {field.allowUnsure ? (
            <label className="mt-2 flex items-center gap-2 text-sm text-[var(--muted)]">
              <input
                type="checkbox"
                checked={stringValue === UNSURE_VALUE}
                onChange={(e) =>
                  onChange(e.target.checked ? UNSURE_VALUE : "")
                }
              />
              Unsure / discuss later
            </label>
          ) : null}
        </div>
      ) : null}

      {field.type === "select" ? (
        <select
          id={field.id}
          className={inputClass}
          value={stringValue}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
        >
          <option value="">{field.placeholder ?? "Select…"}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : null}

      {field.type === "radio" ? (
        <fieldset className="mt-3 space-y-2" aria-invalid={Boolean(error)}>
          <legend className="sr-only">{field.label}</legend>
          {options.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-start gap-3 border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm has-[:checked]:border-[var(--accent)] has-[:checked]:bg-[var(--accent-soft)]/40"
            >
              <input
                type="radio"
                name={field.id}
                value={opt.value}
                className="mt-0.5"
                checked={stringValue === opt.value}
                onChange={() => onChange(opt.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      ) : null}

      {error ? (
        <p className="mt-2 text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
