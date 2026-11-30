const solutions: ReadonlyMap<string, string> = new Map([
  ["electrolyser-solutions", "Electrolyser Solutions"],
  ["fuel-cell-solutions", "Fuel Cell Solutions"],
  ["industrial-filtration", "Filter Solutions"],
  ["woven-mesh-solutions", "Woven Mesh Solutions"],
  ["knitted-mesh-solutions", "Knitted Mesh Solutions"],
  ["catalyst-coated-electrodes", "Catalyst-Coated Electrodes"],
]);

export function getSolutionEnquiry(slug: string | null) {
  if (!slug) return undefined;
  const title = solutions.get(slug);
  if (!title) return undefined;

  return {
    title,
    sourcePath: `/${slug}`,
    href: `/contact?solution=${slug}#enquiry`,
  };
}
