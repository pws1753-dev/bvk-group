import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ScrollCarousel from "@/components/ui/ScrollCarousel";
import SectionHeading from "./SectionHeading";
import { img, productPhotos } from "@/content/assets";
import { navigation } from "@/content/navigation";

const images: Record<string, string> = {
  "/woven-mesh-solutions": "/bvk-assets/woven-mesh/woven-roll.webp",
  "/knitted-mesh-solutions": productPhotos.knittedDetail,
  "/catalyst-coated-electrodes": img.surfaceCoating,
  "/electrolyser-solutions": "/bvk-assets/02-electrolyser-solutions.webp",
  "/fuel-cell-solutions": "/bvk-assets/03-fuel-cell-solutions.webp",
  "/filter-solutions": "/bvk-assets/filtration/hero.webp",
};

const solutions = navigation.find((item) => item.key === "solutions");
const families = [...(solutions?.groups ?? [])].reverse().flatMap((group) => group.links);

export default function KnitTypes() {
  return (
    <section className="section bg-surface-raised">
      <div className="shell">
        <SectionHeading
          tone="light"
          eyebrow="Technology"
          title="Explore mesh products and solutions"
          description="Compare woven, knitted and catalytic mesh, along with components for electrolysers, fuel cells and industrial filtration."
        />

        <div className="mt-14">
          <ScrollCarousel label="Mesh products">
            {families.map((family) => (
              <Link
                key={family.href}
                href={family.href}
                className="card-light group flex h-full flex-col overflow-hidden"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-white">
                  <Image
                    src={images[family.href] ?? img.wovenMeshSurface}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 80vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h3 className="font-display text-lg tracking-tight text-ink">{family.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-grey">{family.description}</p>

                  <dl className="mt-6 space-y-3 border-t border-hairline pt-6 text-[0.8125rem]">
                    <div className="flex gap-4">
                      <dt className="shrink-0 font-semibold text-grey-soft">Scope</dt>
                      <dd className="text-grey">{family.spec}</dd>
                    </div>
                  </dl>

                  <span className="mt-auto flex items-center gap-2 pt-7 text-[0.8125rem] font-semibold text-brand-deep">
                    View product range
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </ScrollCarousel>
        </div>

      </div>
    </section>
  );
}
