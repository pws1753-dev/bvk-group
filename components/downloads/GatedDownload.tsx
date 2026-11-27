"use client";

import { FormEvent, ReactNode, useId, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Loader2, X } from "lucide-react";
import { isDownloadable } from "@/lib/downloads/isDownloadable";

interface GatedDownloadProps {
  /** The file's URL. Anything that isn't a recognised document extension renders as a plain link. */
  href: string;
  children: ReactNode;
  className?: string;
  /** Shown in the modal and sent with the lead, e.g. "Green Energy Brochure". */
  documentTitle?: string;
}

type Phase = "idle" | "open" | "submitting" | "error";
const subscribeToHydration = () => () => {};

/**
 * Drop-in replacement for `<a href target="_blank">` on every document link
 * site-wide. Visually identical (same className/children) when the link isn't
 * a file; when it is, it swaps to a button that captures email + phone before
 * the file opens, so no brochure/datasheet/PDF can be reached without it.
 */
export default function GatedDownload({ href, children, className, documentTitle }: GatedDownloadProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);
  const titleId = useId();
  const mounted = useSyncExternalStore(subscribeToHydration, () => true, () => false);

  if (!isDownloadable(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  const busy = phase === "submitting";
  const visible = phase === "open" || phase === "submitting" || phase === "error";

  function close() {
    if (busy) return;
    setPhase("idle");
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const campaign = new URLSearchParams(window.location.search);
    const payload = {
      type: "download",
      name: String(data.get("name") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      consent: data.get("consent") === "on",
      documentTitle: documentTitle ?? "",
      documentUrl: href,
      pageUrl: window.location.pathname,
      utmSource: campaign.get("utm_source") ?? "",
      utmMedium: campaign.get("utm_medium") ?? "",
      utmCampaign: campaign.get("utm_campaign") ?? "",
    };

    if (!payload.name || !payload.company || !payload.email || !payload.phone || !payload.consent) {
      setPhase("error");
      setError("Please complete every field and confirm the privacy consent.");
      return;
    }

    setPhase("submitting");
    setError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? "We could not verify your details. Please try again.");
      }
      setPhase("idle");
      const analyticsWindow = window as Window & {
        dataLayer?: Record<string, unknown>[];
        gtag?: (...args: unknown[]) => void;
      };
      analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
      analyticsWindow.dataLayer.push({
        event: "bvk_download_lead",
        document_title: documentTitle ?? "",
        document_url: href,
      });
      analyticsWindow.dataLayer.push({ event: "generate_lead", lead_type: "download" });
      analyticsWindow.gtag?.("event", "generate_lead", {
        lead_type: "download",
        document_title: documentTitle ?? "",
      });
      window.open(href, "_blank", "noopener,noreferrer");
    } catch (err) {
      setPhase("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <>
      <button type="button" onClick={() => setPhase("open")} className={className}>
        {children}
      </button>

      {visible && mounted && createPortal(
        <div className="fixed inset-0 z-[999] flex items-center justify-center overflow-y-auto p-4">
          <div aria-hidden className="absolute inset-0 bg-black/60" onClick={close} />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative my-auto w-full max-w-sm rounded-lg bg-white p-6 text-left shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-4 top-4 text-grey hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 id={titleId} className="font-display text-lg text-ink">
              {documentTitle ? `Get: ${documentTitle}` : "Get this document"}
            </h2>
            <p className="mt-2 text-sm text-grey">
              Complete the short form to access this approved document.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 grid gap-3">
              <input name="name" required placeholder="Name" autoComplete="name" className="field" />
              <input name="company" required placeholder="Company" autoComplete="organization" className="field" />
              <input
                name="email"
                type="email"
                required
                placeholder="Email address"
                autoComplete="email"
                className="field"
              />
              <label className="flex items-start gap-2 text-xs text-grey">
                <input name="consent" type="checkbox" required className="mt-0.5 accent-[var(--color-brand-deep)]" />
                <span>
                  I agree that BVK Hydrotech may use these details to provide the document and follow up, as described in the{" "}
                  <Link href="/privacy-policy" className="font-semibold text-brand-deep underline underline-offset-2">
                    Privacy Policy
                  </Link>.
                </span>
              </label>
              <input
                name="phone"
                type="tel"
                required
                placeholder="Phone number"
                autoComplete="tel"
                className="field"
              />

              {error && (
                <p role="alert" className="text-xs text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="btn btn-green mt-1 justify-center disabled:opacity-60"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                {busy ? "Verifying…" : "Continue to download"}
              </button>
              <p className="text-center text-[0.6875rem] text-grey-mid">
                Access is provided only after the lead has been recorded.
              </p>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
