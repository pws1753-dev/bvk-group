/**
 * Copy for the homepage sections that are authored in the repository.
 *
 * Every line is taken from BVK's own collateral (Green Energy Brochure,
 * Knitted Mesh Brochure, Green Hydrogen leaflet) or from the page content in
 * content/pages — nothing is estimated. Images are in public/bvk-assets.
 */

import type { IconName } from "@/lib/content/icons";

export interface DuoCard {
  eyebrow: string;
  title: string;
  text: string;
  points: { text: string; icon: IconName }[];
  href: string;
  cta: string;
  image: string;
}

export const solutionsDuo: DuoCard[] = [
  {
    eyebrow: "Alkaline & AEM",
    title: "Electrolyser Solutions",
    text: "Precision woven and knitted mesh for alkaline and AEM electrolyser stacks.",
    points: [
      { text: "Electrode substrates and catalyst support", icon: "layers" },
      { text: "Membrane electrode assemblies (MEAs) and gas diffusion layers (GDLs)", icon: "wind" },
      { text: "Current collection and distribution", icon: "zap" },
      { text: "Metal elastic elements and separators", icon: "atom" },
    ],
    href: "/electrolyser-solutions",
    cta: "Explore electrolysers",
    image: "/bvk-assets/02-electrolyser-solutions.webp",
  },
  {
    eyebrow: "AFC · SOFC · PEM",
    title: "Fuel Cell Solutions",
    text: "Woven and knitted mesh for gas diffusion, current collection and electrode support in AFC, SOFC and PEM stacks.",
    points: [
      { text: "Gas diffusion layers (GDL)", icon: "layers" },
      { text: "Current collection and distribution", icon: "network" },
      { text: "Electrode supports", icon: "shield" },
      { text: "Resistance to deformation under stack load", icon: "settings" },
    ],
    href: "/fuel-cell-solutions",
    cta: "Explore fuel cells",
    image: "/bvk-assets/03-fuel-cell-solutions.webp",
  },
];

export interface MaterialCard {
  symbol: string;
  title: string;
  text: string;
  href: string;
}

export const materials: MaterialCard[] = [
  {
    symbol: "Ni",
    title: "Nickel Mesh",
    text: "Nickel 201/202 in knitted mesh for alkaline electrolyser stacks, and Ni 99.6, Ni 99.2 and LC-Ni 99.2 in woven mesh.",
    href: "/knitted-mesh-solutions",
  },
  {
    symbol: "SS",
    title: "Stainless Steel Mesh",
    text: "Grades 304, 304L, 316, 316L, 314 and 904L, in woven and knitted forms.",
    href: "/woven-mesh-solutions",
  },
  {
    symbol: "Ti",
    title: "Titanium Mesh",
    text: "Knitted titanium mesh for electrolyser stacks, alongside nickel and stainless steel.",
    href: "/knitted-mesh-solutions",
  },
  {
    symbol: "+",
    title: "Custom Mesh Engineering",
    text: "Wire 0.05–0.30 mm, single, double and multi-end knits, and corrugated, flattened or laser-cut parts to drawing.",
    href: "/precision-mesh-solutions",
  },
];

export interface ProcessStep {
  title: string;
  text: string;
  /** Photo kept in the WordPress media library, served from /media. */
  image: string;
  imageAlt: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Requirement Analysis",
    text: "Drawings, cell chemistry, operating conditions and expected volume.",
    image: "/media/bvk-process-01-requirement-analysis.webp",
    imageAlt: "Mesh filter element on engineering drawings",
  },
  {
    title: "Material Selection",
    text: "A material recommendation from fourteen catalogued alloys.",
    image: "/media/bvk-process-02-material-selection.webp",
    imageAlt: "Woven mesh sheets and metal strips",
  },
  {
    title: "Mesh Engineering",
    text: "CFD, simulation, prototyping and mesh design optimisation.",
    image: "/media/bvk-process-03-mesh-engineering.webp",
    imageAlt: "Mesh cylinder with flow simulation streamlines",
  },
  {
    title: "Manufacturing",
    text: "Weaving or knitting on German-origin equipment, then annealing, coating, forming and cutting.",
    image: "/media/bvk-process-04-manufacturing.webp",
    imageAlt: "Close-up of woven stainless steel mesh",
  },
  {
    title: "Inspection",
    text: "Light-box and video inspection against process and quality control plans.",
    image: "/media/bvk-process-05-inspection.webp",
    imageAlt: "Vision inspection of a mesh filter element",
  },
  {
    title: "Delivery",
    text: "Reusable, recyclable packaging with full traceability, exported to 25+ countries.",
    image: "/media/bvk-process-06-delivery.webp",
    imageAlt: "Packaged mesh rolls and filter elements for export",
  },
];

export interface RndItem {
  title: string;
  text: string;
}

export const rndItems: RndItem[] = [
  {
    title: "Testing",
    text: "Computational Fluid Dynamics analysis, grain-structure examination, air-permeability topography and stress testing.",
  },
  {
    title: "Quality checks",
    text: "Light-box and video inspection with custom-made testing equipment.",
  },
  {
    title: "Traceability",
    text: "100% traceability, product standard harmonisation and documented control plans.",
  },
  {
    title: "R&D collaboration",
    text: "DSIR-recognised in-house R&D and joint programmes with the Government of India.",
  },
];

export interface ApplicationItem {
  title: string;
  text: string;
  href: string;
}

export const applicationItems: ApplicationItem[] = [
  {
    title: "Hydrogen Production",
    text: "Electrolyser stack cores, MEAs, GDLs and elastic elements.",
    href: "/electrolyser-solutions",
  },
  {
    title: "Fuel Cells",
    text: "Electrode components for AFC, SOFC and PEM stacks.",
    href: "/fuel-cell-solutions",
  },
  {
    title: "Industrial Filtration",
    text: "Filtration and separation mesh across process industries.",
    href: "/industrial-filtration",
  },
  {
    title: "Electrochemical Systems",
    text: "Electrode substrates, catalyst support and current collection.",
    href: "/energy-clean-tech",
  },
  {
    title: "Custom Industrial Components",
    text: "Laser-cut, die-cut, corrugated and flattened parts to drawing.",
    href: "/precision-mesh-solutions",
  },
];
