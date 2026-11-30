import type { ProcessStep } from "@/lib/content/types";

export const manufacturingProcesses: ProcessStep[] = [
  {
    icon: "flame",
    title: "Annealing",
    text: "Heat treatment selected for the required material condition.",
  },
  {
    icon: "combine",
    title: "Brazing & Seaming",
    text: "Joining routes for finished mesh assemblies.",
  },
  {
    icon: "layers",
    title: "Calendaring",
    text: "Controlled forming to the required finished profile.",
  },
  {
    icon: "layers3",
    title: "Coating",
    text: "Application-specific coating after substrate manufacture.",
  },
  {
    icon: "scan",
    title: "Laser Cutting & Marking",
    text: "Finished geometry and identification to approved drawings.",
  },
  {
    icon: "spark",
    title: "Mesh Cleaning",
    text: "Cleaning selected for the required surface condition.",
  },
  {
    icon: "scan",
    title: "Optical Inspection",
    text: "Visual and optical checks against the agreed control plan.",
  },
  {
    icon: "zap",
    title: "Welding",
    text: "Joining for finished components and assemblies.",
  },
  {
    icon: "scissors",
    title: "Cutting & Slitting",
    text: "Conversion to the required outline and finished width.",
  },
];
