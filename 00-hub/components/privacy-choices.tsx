"use client";

import Link from "next/link";

declare global {
  interface Window {
    googlefc?: { callbackQueue?: unknown[]; showRevocationMessage?: () => void };
  }
}

/**
 * Lets visitors reopen Google's consent message to change their choice.
 * It only does something once Google's Privacy & messaging consent message is
 * published for toolfolio.page in AdSense; until then the link takes people
 * to the privacy page.
 */
export function PrivacyChoices() {
  return (
    <Link
      href="/privacy#choices"
      onClick={(e) => {
        const fc = window.googlefc;
        if (fc?.showRevocationMessage) {
          e.preventDefault();
          fc.showRevocationMessage();
        } else if (fc?.callbackQueue) {
          e.preventDefault();
          fc.callbackQueue.push(() => window.googlefc?.showRevocationMessage?.());
        }
      }}
    >
      Privacy choices
    </Link>
  );
}
