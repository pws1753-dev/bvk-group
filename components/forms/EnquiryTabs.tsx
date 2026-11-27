"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import RfqForm, { type EnquiryMode } from "./RfqForm";

/**
 * The public enquiry form.
 *
 * Technical RFQ is the primary public form; visitors can switch to a shorter
 * general enquiry when their request is not yet specification-ready.
 */
export default function EnquiryTabs() {
  return (
    <Suspense fallback={<EnquiryPanel rfqUnlocked />}>
      <FromUrl />
    </Suspense>
  );
}

function FromUrl() {
  const generalFirst = useSearchParams().get("stage") === "general";
  return <EnquiryPanel rfqUnlocked initialMode={generalFirst ? "general" : "technical"} />;
}

function EnquiryPanel({ rfqUnlocked, initialMode = "technical" }: { rfqUnlocked: boolean; initialMode?: EnquiryMode }) {
  const [picked, setPicked] = useState<EnquiryMode | null>(null);
  // An unlocked visit opens on the RFQ form; the visitor can still switch tabs.
  const mode: EnquiryMode = rfqUnlocked ? (picked ?? initialMode) : "technical";
  const technical = mode === "technical";

  return (
    <div>
      <h2 className="font-display text-2xl text-ink">
        {technical ? "Technical RFQ / Enquiry Form" : "Send us your enquiry"}
      </h2>
      <p className="pt-2 text-grey">
        {technical
          ? "Complete application details support a more precise technical review."
          : "Tell us about your application, partnership or question for review by our team."}
      </p>

      {rfqUnlocked && (
        <div role="tablist" aria-label="Enquiry type" className="mt-5 inline-flex rounded-md border border-hairline p-1">
          {(["technical", "general"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={mode === tab}
              onClick={() => setPicked(tab)}
              className={`rounded px-4 py-2 font-semibold transition-colors ${
                mode === tab ? "bg-brand-deep text-white" : "text-grey hover:text-brand-deep"
              }`}
            >
              {tab === "technical" ? "Technical RFQ" : "General Enquiry"}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6">
        {/* Keyed so switching tabs starts a clean form. */}
        <RfqForm key={technical ? "technical" : "general"} mode={technical ? "technical" : "general"} />
      </div>
    </div>
  );
}
