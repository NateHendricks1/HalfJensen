"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Fires the landing funnel event once on mount. */
export function LandBeacon() {
  useEffect(() => {
    track("land");
  }, []);

  return null;
}
