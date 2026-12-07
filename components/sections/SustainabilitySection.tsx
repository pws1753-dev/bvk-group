import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { getIcon, type IconName } from "@/lib/content/icons";
import type { SolutionPageContent } from "@/lib/content/types";

function SustainabilityPanel({
  eyebrow,
  title,
  image,
  description,
  aside,
  showLink,
}: {
  eyebrow: string;
  title: string;
  image: string;
  description: ReactNode;
  aside: ReactNode;
  showLink?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 lg:py-24">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-ink/95 via-brand-dim/80 to-ink/55" />
      </div>

      <div className="shell grid items-center gap-9 lg:grid-cols-[1fr_0.75fr] lg:gap-16">
        <div>
          <p className="eyebrow text-brand-wash">{eyebrow}</p>
          <h2 className="display-section mt-4 text-balance text-white">{title}</h2>
          <div className="mt-5 grid max-w-xl gap-3 text-base leading-relaxed text-on-dark lg:text-lg">
            {description}
          </div>
          {showLink && (
            <Link href="/sustainability" className="btn btn-green group mt-7">
              Our ESG commitments
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
        {aside}
      </div>
    </section>
  );
}

export default function SustainabilitySection({
  content,
  showLink,
}: {
  content: NonNullable<SolutionPageContent["sustainability"]>;
  showLink?: boolean;
}) {
  const { eyebrow, title, body, stats, image } = content;

  return (
    <SustainabilityPanel
      eyebrow={eyebrow}
      title={title}
      image={image.src}
      description={<p>{body}</p>}
      showLink={showLink}
      aside={stats.length > 0 && (
        <dl className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]">
          {stats.map((stat) => {
            const Icon = getIcon(stat.icon);
            return (
              <div key={stat.text} className="flex flex-col-reverse items-start gap-2 rounded-lg border border-white/30 bg-ink/80 p-5 lg:p-7">
                <dt className="text-sm font-medium leading-snug text-on-dark">{stat.text}</dt>
                <dd className="m-0 flex items-center gap-3 font-display text-4xl font-bold leading-none text-brand lg:text-5xl">
                  <Icon aria-hidden className="size-6 shrink-0 lg:size-8" />
                  {stat.value}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    />
  );
}

export function SustainabilityBenefits({
  content,
}: {
  content: {
    eyebrow: string;
    title: string;
    image: string;
    paragraphs: readonly string[];
    items: ReadonlyArray<{ icon: IconName; title: string; text?: string }>;
  };
}) {
  const { eyebrow, title, image, paragraphs, items } = content;

  return (
    <SustainabilityPanel
      eyebrow={eyebrow}
      title={title}
      image={image}
      description={paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      aside={
        <ul className="grid gap-3">
          {items.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <li key={item.title} className="flex items-start gap-4 rounded-lg border border-white/30 bg-ink/80 p-4 lg:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-wash text-brand-deep">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-base text-white">{item.title}</h3>
                  {item.text && <p className="mt-1 text-sm leading-relaxed text-on-dark">{item.text}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      }
    />
  );
}
