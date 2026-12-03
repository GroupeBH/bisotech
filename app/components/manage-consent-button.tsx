"use client";

import type { ReactNode } from "react";
import { OPEN_CONSENT_EVENT } from "./cookie-consent";

type ManageConsentButtonProps = {
  children: ReactNode;
  className?: string;
};

export default function ManageConsentButton({
  children,
  className,
}: ManageConsentButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      {children}
    </button>
  );
}
