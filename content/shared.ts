import type { SolutionPageContent } from "@/lib/content/types";
import { img } from "./assets";

/**
 * Bands that are genuinely the same claim on every page. Keeping them in one
 * place means a corrected sustainability figure is corrected site-wide.
 */

export const sustainabilityBand: NonNullable<SolutionPageContent["sustainability"]> = {
  eyebrow: "Sustainability",
  title: "Powering a cleaner planet",
  body: "Woven and knitted mesh support electrolysers and fuel cells across the hydrogen value chain. In FY 2025–26, 31% of BVK's energy consumption came from renewable sources.",
  stats: [
    { icon: "turbine", value: "31%", text: "Renewable-energy consumption in FY 2025–26" },
  ],
  image: { src: img.forestValley, alt: "" },
};

export function standardCta({
  title,
  body,
  brochure,
  eyebrow = "Let's build a cleaner tomorrow",
  primaryLabel = "Contact Our Team",
}: {
  title: string;
  body: string;
  brochure?: string;
  eyebrow?: string;
  primaryLabel?: string;
}): NonNullable<SolutionPageContent["cta"]> {
  return {
    eyebrow,
    title,
    body,
    primary: { label: primaryLabel, href: "/contact" },
    secondary: brochure
      ? { label: "Download Brochure", href: brochure, external: true }
      : undefined,
    image: { src: img.forestValley, alt: "" },
  };
}
