"use client";

import { useEffect } from "react";

export default function ThankYouConversion() {
  useEffect(() => {
    const analyticsWindow = window as Window & {
      dataLayer?: Record<string, unknown>[];
      gtag?: (...args: unknown[]) => void;
    };
    analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
    analyticsWindow.dataLayer.push({ event: "bvk_thank_you_view", conversion_type: "enquiry" });
    analyticsWindow.gtag?.("event", "bvk_thank_you_view", { conversion_type: "enquiry" });
  }, []);

  return null;
}
