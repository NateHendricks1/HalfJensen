"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

type StartCtaProps = {
  className?: string;
  children?: React.ReactNode;
  source: string;
};

export function StartCta({
  className,
  children = "Start your prenup",
  source,
}: StartCtaProps) {
  return (
    <Link
      href="/start"
      className={className}
      onClick={() => track("start_click", { source })}
    >
      {children}
    </Link>
  );
}
