"use client";

import { useEffect } from "react";
import { ADS_ENABLED, ADSENSE_CLIENT_ID } from "@/lib/site";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Reserved place for a manual AdSense unit. Renders nothing until
 * NEXT_PUBLIC_ADS_ENABLED=true and NEXT_PUBLIC_ADSENSE_SLOT is set, so the
 * site stays ad-free while traffic builds. When ads go on, the box reserves
 * its height to avoid layout shift.
 */
export function AdSlot({ name }: { name: string }) {
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const on = ADS_ENABLED && Boolean(slot);

  useEffect(() => {
    if (!on) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ad blockers and consent refusals are fine
    }
  }, [on]);

  if (!on) return null;
  return (
    <div className="ad-slot" data-slot-name={name}>
      <span className="ad-label">Advertisement</span>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
