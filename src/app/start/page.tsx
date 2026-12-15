import type { Metadata } from "next";
import { Suspense } from "react";
import { QuestionnaireWizard } from "@/components/questionnaire/wizard";

export const metadata: Metadata = {
  title: "Start your prenup",
  description:
    "Guided US prenup questionnaire — jurisdiction first, saved in your browser until you create an account.",
};

export default function StartPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-2xl px-6 py-16 text-[var(--muted)]">
          Loading your progress…
        </div>
      }
    >
      <QuestionnaireWizard />
    </Suspense>
  );
}
