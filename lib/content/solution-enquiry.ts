const solutions: ReadonlyMap<string, string> = new Map([
  ["electrolyser-solutions", "Electrolyser Solutions"],
  ["fuel-cell-solutions", "Fuel Cell Solutions"],
  ["filter-solutions", "Filter Solutions"],
  ["woven-mesh-solutions", "Woven Mesh Solutions"],
  ["knitted-mesh-solutions", "Knitted Mesh Solutions"],
  ["catalyst-coated-electrodes", "Catalytic Mesh"],
]);

export function getSolutionEnquiry(slug: string | null) {
  if (!slug) return undefined;
  if (slug === "industrial-filtration") slug = "filter-solutions";
  const title = solutions.get(slug);
  if (!title) return undefined;

  return {
    title,
    sourcePath: `/${slug}`,
    href: `/contact?solution=${slug}#enquiry`,
  };
}
