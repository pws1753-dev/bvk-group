import type { SolutionPageContent } from "@/lib/content/types";
import { img } from "./assets";
import { renewableEnergyShare, renewableEnergyStatement } from "./site-facts";

/**
 * Bands that are genuinely the same claim on every page. Keeping them in one
 * place means a corrected sustainability figure is corrected site-wide.
 */

export const sustainabilityBand: NonNullable<SolutionPageContent["sustainability"]> = {
  eyebrow: "Sustainability",
  title: "Powering a cleaner planet",
  body: renewableEnergyStatement,
  stats: [
    { icon: "turbine", value: renewableEnergyShare, text: "Renewable-energy consumption" },
  ],
  image: { src: img.forestValley, alt: "" },
};

export function standardCta({
  title,
  body,
  brochure,
  eyebrow = "Let's build a cleaner tomorrow",
  primaryLabel = "Contact Our Team",
  primaryHref = "/contact",
}: {
  title: string;
  body: string;
  brochure?: string;
  eyebrow?: string;
  primaryLabel?: string;
  primaryHref?: string;
}): NonNullable<SolutionPageContent["cta"]> {
  return {
    eyebrow,
    title,
    body,
    primary: { label: primaryLabel, href: primaryHref },
    secondary: brochure
      ? { label: "Download Brochure", href: brochure, external: true }
      : undefined,
    image: { src: img.forestValley, alt: "" },
  };
}
