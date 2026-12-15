"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { QUESTIONNAIRE_STEPS, TOTAL_STEPS } from "@/lib/questionnaire/steps";
import {
  clearQuestionnaireState,
  createEmptyState,
  loadQuestionnaireState,
  saveQuestionnaireState,
} from "@/lib/questionnaire/storage";
import type {
  Answers,
  FieldValue,
  QuestionnaireState,
} from "@/lib/questionnaire/types";
import { validateStep } from "@/lib/questionnaire/validation";
import { getJurisdiction } from "@/lib/questionnaire/us-states";
import { FieldInput } from "./field-input";

function formatAnswer(value: FieldValue | undefined): string {
  if (value === null || value === undefined || value === "") return "—";
  if (Array.isArray(value)) return value.join(", ");
  if (value === "unsure") return "Unsure / discuss later";
  const jurisdiction = getJurisdiction(value);
  if (jurisdiction) return jurisdiction.name;
  return value;
}

export function QuestionnaireWizard() {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<QuestionnaireState>(createEmptyState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    const loaded = loadQuestionnaireState();
    setState(loaded);
    setShowReview(Boolean(loaded.completedAt));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveQuestionnaireState(state);
  }, [state, hydrated]);

  const step = QUESTIONNAIRE_STEPS[state.stepIndex];
  const progress = useMemo(() => {
    if (showReview) return 100;
    return Math.round(((state.stepIndex + 1) / TOTAL_STEPS) * 100);
  }, [showReview, state.stepIndex]);

  function updateAnswer(fieldId: string, value: FieldValue) {
    setErrors((prev) => {
      if (!prev[fieldId]) return prev;
      const next = { ...prev };
      delete next[fieldId];
      return next;
    });
    setState((prev) => ({
      ...prev,
      completedAt: null,
      answers: { ...prev.answers, [fieldId]: value },
    }));
  }

  function goNext() {
    if (!step) return;
    const nextErrors = validateStep(step, state.answers);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (step.id === "jurisdiction") {
      const code =
        typeof state.answers.jurisdiction === "string"
          ? state.answers.jurisdiction
          : null;
      track("jurisdiction_set", { jurisdiction: code });
    }

    if (state.stepIndex >= TOTAL_STEPS - 1) {
      const completedAt = new Date().toISOString();
      setState((prev) => ({ ...prev, completedAt }));
      setShowReview(true);
      track("questionnaire_complete");
      return;
    }

    setState((prev) => ({
      ...prev,
      stepIndex: prev.stepIndex + 1,
    }));
  }

  function goBack() {
    setErrors({});
    if (showReview) {
      setShowReview(false);
      setState((prev) => ({
        ...prev,
        completedAt: null,
        stepIndex: TOTAL_STEPS - 1,
      }));
      return;
    }
    setState((prev) => ({
      ...prev,
      stepIndex: Math.max(0, prev.stepIndex - 1),
    }));
  }

  function startOver() {
    clearQuestionnaireState();
    setState(createEmptyState());
    setShowReview(false);
    setErrors({});
  }

  if (!hydrated || !step) {
    return (
      <div className="mx-auto w-full max-w-2xl px-6 py-16 text-[var(--muted)]">
        Loading your progress…
      </div>
    );
  }

  if (showReview) {
    return (
      <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:py-16">
        <p className="text-sm font-medium text-[var(--accent)]">Complete</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-tight">
          Questionnaire saved
        </h1>
        <p className="mt-3 leading-relaxed text-[var(--muted)]">
          Your answers are saved in this browser for now. Auth and cloud
          save/resume come next (M2). Generation stays behind the paywall.
        </p>

        <div className="mt-8 border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--muted)]">
          HalfJensen is not a law firm and does not provide legal advice. When
          drafts are available, each party should still consult independent
          counsel before signing.
        </div>

        <ReviewList answers={state.answers} />

        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex h-11 items-center border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-medium hover:bg-white"
          >
            Edit last step
          </button>
          <button
            type="button"
            onClick={startOver}
            className="inline-flex h-11 items-center px-5 text-sm text-[var(--muted)] hover:text-[var(--foreground)]"
          >
            Start over
          </button>
          <Link
            href="/"
            className="inline-flex h-11 items-center bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:opacity-90"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:py-16">
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4 text-sm text-[var(--muted)]">
          <span>
            Step {state.stepIndex + 1} of {TOTAL_STEPS}
          </span>
          <span>{progress}%</span>
        </div>
        <div
          className="mt-2 h-1.5 w-full bg-[var(--border)]"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight">
        {step.title}
      </h1>
      <p className="mt-3 border-l-2 border-[var(--accent)] pl-4 text-sm leading-relaxed text-[var(--muted)]">
        <span className="font-semibold text-[var(--foreground)]">
          Why we ask:{" "}
        </span>
        {step.whyWeAsk}
      </p>

      <div className="mt-8 space-y-7">
        {step.fields.map((field) => (
          <FieldInput
            key={field.id}
            field={field}
            value={state.answers[field.id]}
            error={errors[field.id]}
            onChange={(value) => updateAnswer(field.id, value)}
          />
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={state.stepIndex === 0}
          className="inline-flex h-11 items-center px-4 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          onClick={goNext}
          className="inline-flex h-11 items-center bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:opacity-90"
        >
          {state.stepIndex >= TOTAL_STEPS - 1 ? "Finish" : "Continue"}
        </button>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-[var(--muted)]">
        Progress autosaves in this browser. Clearing site data will erase it
        until cloud accounts ship.
      </p>
    </div>
  );
}

function ReviewList({ answers }: { answers: Answers }) {
  return (
    <dl className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {QUESTIONNAIRE_STEPS.map((step) => (
        <div key={step.id} className="py-5">
          <dt className="font-semibold text-[var(--foreground)]">{step.title}</dt>
          <dd className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            {step.fields.map((field) => (
              <div key={field.id} className="grid gap-1 sm:grid-cols-[12rem_1fr]">
                <span className="text-[var(--foreground)]/80">{field.label}</span>
                <span className="whitespace-pre-wrap">
                  {formatAnswer(answers[field.id])}
                </span>
              </div>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
