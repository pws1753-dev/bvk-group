import { ArrowRight } from "lucide-react";
import { getIcon } from "@/lib/content/icons";
import type { SolutionPageContent } from "@/lib/content/types";
import SectionHeading from "./SectionHeading";

export default function ProcessSteps({
  process,
  id,
}: {
  process: NonNullable<SolutionPageContent["process"]>;
  id?: string;
}) {
  const { eyebrow, title, titleAccent, intro, steps } = process;
  const singleRow = steps.length <= 6;

  return (
    <section id={id} className="scroll-mt-28 bg-surface py-14 lg:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow={eyebrow}
          title={
            <>
              {title}
              {titleAccent && <span className="text-brand-deep"> {titleAccent}</span>}
            </>
          }
          description={intro}
          tone="light"
          align="center"
        />
        <ol
          className={`mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-12 ${
            singleRow ? "lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none" : "lg:grid-cols-3"
          }`}
          role="list"
        >
          {steps.map((step, index) => {
            const Icon = getIcon(step.icon);
            return (
              <li key={step.title} className="relative flex min-w-0 flex-col items-center text-center">
                <span className="grid size-16 place-items-center rounded-full border border-brand-deep/25 bg-brand-wash text-brand-deep lg:size-20">
                  {step.symbol ? (
                    <span className="text-2xl font-bold">
                      {step.symbol.replace(/\d/g, "")}<sub>{step.symbol.replace(/\D/g, "")}</sub>
                    </span>
                  ) : (
                    <Icon aria-hidden className="size-7 lg:size-8" />
                  )}
                </span>
                {singleRow && index < steps.length - 1 && (
                  <ArrowRight aria-hidden className="absolute -right-6 top-[1.875rem] hidden size-5 text-brand-deep lg:block" />
                )}
                <h3 className="pt-4 font-display text-base font-semibold text-ink">
                  {index + 1}. {step.title}
                </h3>
                <p className="max-w-[26ch] pt-2 text-sm leading-relaxed text-grey">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
