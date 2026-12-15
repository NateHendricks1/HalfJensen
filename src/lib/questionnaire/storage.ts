import type { Answers, QuestionnaireState } from "./types";

export const STORAGE_KEY = "halfjensen.questionnaire.v1";

export function createEmptyState(): QuestionnaireState {
  return {
    version: 1,
    stepIndex: 0,
    answers: {},
    completedAt: null,
    // Filled on first client save — avoid Date during prerender.
    updatedAt: "",
  };
}

export function loadQuestionnaireState(): QuestionnaireState {
  if (typeof window === "undefined") {
    return createEmptyState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as QuestionnaireState;
    if (parsed?.version !== 1 || typeof parsed.stepIndex !== "number") {
      return createEmptyState();
    }
    return {
      ...createEmptyState(),
      ...parsed,
      answers: parsed.answers ?? {},
    };
  } catch {
    return createEmptyState();
  }
}

export function saveQuestionnaireState(state: QuestionnaireState): void {
  if (typeof window === "undefined") return;
  const next: QuestionnaireState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function clearQuestionnaireState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export function mergeAnswers(
  current: Answers,
  patch: Answers,
): Answers {
  return { ...current, ...patch };
}
