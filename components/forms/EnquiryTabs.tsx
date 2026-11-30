"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getSolutionEnquiry } from "@/lib/content/solution-enquiry";
import RfqForm, { type EnquiryMode } from "./RfqForm";

const TAB_LABELS = {
  short: "Short Enquiry",
  technical: "Technical RFQ",
  general: "General Enquiry",
} satisfies Record<EnquiryMode, string>;

/**
 * The public enquiry form.
 *
 * Technical RFQ is the primary public form; visitors can switch to a shorter
 * general enquiry when their request is not yet specification-ready.
 */
export default function EnquiryTabs() {
  return (
    <Suspense fallback={<EnquiryPanel />}>
      <FromUrl />
    </Suspense>
  );
}

function FromUrl() {
  const search = useSearchParams();
  const solution = getSolutionEnquiry(search.get("solution"));
  const initialMode = solution ? "short" : search.get("stage") === "general" ? "general" : "technical";
  return <EnquiryPanel key={solution?.sourcePath ?? initialMode} initialMode={initialMode} solution={solution} />;
}

function EnquiryPanel({
  initialMode = "technical",
  solution,
}: {
  initialMode?: EnquiryMode;
  solution?: ReturnType<typeof getSolutionEnquiry>;
}) {
  const [picked, setPicked] = useState<EnquiryMode | null>(null);
  const mode = picked ?? initialMode;
  const technical = mode === "technical";
  const tabs: EnquiryMode[] = solution ? ["short", "technical", "general"] : ["technical", "general"];

  return (
    <div>
      <h2 className="font-display text-2xl text-ink">
        {mode === "short" ? `Enquire about ${solution?.title}` : technical ? "Technical RFQ / Enquiry Form" : "Send us your enquiry"}
      </h2>
      <p className="pt-2 text-grey">
        {mode === "short"
          ? "Share your contact details and our team will follow up about this solution."
          : technical
          ? "Complete application details support a more precise technical review."
          : "Tell us about your application, partnership or question for review by our team."}
      </p>

      <div role="group" aria-label="Enquiry type" className="mt-5 inline-flex flex-wrap gap-1 rounded-md border border-hairline p-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={mode === tab}
            onClick={() => setPicked(tab)}
            className={`rounded px-4 py-2 font-semibold transition-colors ${
              mode === tab ? "bg-brand-deep text-white" : "text-grey hover:text-brand-deep"
            }`}
          >
            {TAB_LABELS[tab]}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {/* Keyed so switching tabs starts a clean form. */}
        <RfqForm key={mode} mode={mode} solution={solution?.title} sourcePath={solution?.sourcePath} />
      </div>
    </div>
  );
}
