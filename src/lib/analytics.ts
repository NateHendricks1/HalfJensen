/**
 * Analytics stub (M0). Wire PostHog/Mixpanel in a later milestone.
 * Funnel events from the PRD: land → start → jurisdiction → pay → generate → download
 */

export type AnalyticsEvent =
  | "land"
  | "start_click"
  | "jurisdiction_set"
  | "questionnaire_complete"
  | "pay_start"
  | "pay_success"
  | "generate"
  | "download";

export function track(
  event: AnalyticsEvent,
  properties?: Record<string, string | number | boolean | null>,
): void {
  if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true") {
    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics]", event, properties ?? {});
    }
    return;
  }

  // Provider hookup lands with real keys; keep call sites stable.
  console.info("[analytics]", event, properties ?? {});
}
