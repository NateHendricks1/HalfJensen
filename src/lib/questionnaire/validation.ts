import type { Answers, FieldDefinition, StepDefinition } from "./types";
import { UNSURE_VALUE } from "./types";
import { isSupportedJurisdiction } from "./us-states";

const JURISDICTION_FIELD_IDS = new Set(["jurisdiction", "currentResidency"]);

export function isEmptyValue(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === "string") return value.trim().length === 0;
  if (Array.isArray(value)) return value.length === 0;
  return false;
}

export function validateStep(
  step: StepDefinition,
  answers: Answers,
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const field of step.fields) {
    if (!field.required) continue;
    const value = answers[field.id];
    if (isEmptyValue(value)) {
      errors[field.id] = "This field is required.";
      continue;
    }

    if (
      JURISDICTION_FIELD_IDS.has(field.id) &&
      (typeof value !== "string" || !isSupportedJurisdiction(value))
    ) {
      errors[field.id] = "Please select a valid US state.";
    }
  }

  return errors;
}

export function fieldOptions(field: FieldDefinition) {
  const options = [...(field.options ?? [])];
  if (
    field.allowUnsure &&
    !options.some((o) => o.value === UNSURE_VALUE) &&
    field.type !== "textarea" &&
    field.type !== "text"
  ) {
    options.push({
      value: UNSURE_VALUE,
      label: "Unsure / discuss later",
    });
  }
  return options;
}
