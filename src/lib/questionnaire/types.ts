export type FieldValue = string | string[] | null;

export type Answers = Record<string, FieldValue>;

export type FieldOption = {
  value: string;
  label: string;
};

export type FieldDefinition = {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "radio" | "checkbox-group";
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: FieldOption[];
  /** When true, include an explicit "unsure / discuss later" choice */
  allowUnsure?: boolean;
};

export type StepDefinition = {
  id: string;
  title: string;
  whyWeAsk: string;
  fields: FieldDefinition[];
};

export type QuestionnaireState = {
  version: 1;
  stepIndex: number;
  answers: Answers;
  completedAt: string | null;
  updatedAt: string;
};

export const UNSURE_VALUE = "unsure";
