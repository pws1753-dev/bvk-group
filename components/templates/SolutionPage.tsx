import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";
import { getIcon } from "@/lib/content/icons";
import type { LinkAction, SolutionPageContent } from "@/lib/content/types";
import CtaBand from "@/components/sections/CtaBand";
import LabelledImage from "@/components/ui/LabelledImage";
import GatedDownload from "@/components/downloads/GatedDownload";
import styles from "./SolutionPage.module.css";

// Detailed specifications are shared only through gated, approved documents.
const SHOW_PUBLIC_SPEC_TABLES = false;

/**
 * The single layout behind every solution, capability and company page.
 *
 * It is a direct generalisation of the approved Electrolyser Solutions design,
 * so that page renders identically through here and every other page inherits
 * the same rhythm, type scale and colour treatment.
 */

function BrandIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-wash text-brand-deep ring-1 ring-brand-deep/15">
      {children}
    </span>
  );
}

function Action({ action, variant }: { action: LinkAction; variant: "solid" | "outline" }) {
  const className =
    variant === "solid"
      ? "inline-flex items-center gap-2 rounded-md bg-brand-deep px-6 py-3 text-sm font-bold text-white shadow-xl shadow-brand-deep/20 transition hover:bg-brand-dim"
      : "inline-flex items-center gap-2 rounded-md border border-brand-deep/30 bg-white px-6 py-3 text-sm font-bold text-brand-deep transition hover:border-brand-deep";

  const glyph = action.external ? (
    <Download className="h-4 w-4" />
  ) : (
    <ArrowRight className="h-4 w-4" />
  );

  if (action.external) {
    return (
      <GatedDownload href={action.href} documentTitle={action.label} className={className}>
        {action.label} {glyph}
      </GatedDownload>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {action.label} {glyph}
    </Link>
  );
}

/** Headline split across two lines, the second in the brand green. */
function Headline({ title, accent }: { title: string; accent?: string }) {
  if (!accent) return <>{title}</>;
  return (
    <>
      {title}
      <br />
      <span className="text-brand-deep">{accent}</span>
    </>
  );
}

export default function SolutionPage({ content }: { content: SolutionPageContent }) {
  const { hero } = content;
  const componentImage = content.components?.image;
  const hasProductGallery = Boolean(content.productGallery);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="shell">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <ArrowRight size={11} aria-hidden />
            <span>{content.breadcrumb}</span>
          </nav>
        </div>

        <div className={`shell ${styles.heroLayout}`}>
          <div>
            <p className="text-xs font-semibold uppercase text-brand-deep">{hero.eyebrow}</p>
            <h1 className="mt-5 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.92] text-black">
              {hero.title}
              {hero.titleAccent && (
                <span className="block text-brand-deep">{hero.titleAccent}</span>
              )}
            </h1>
            <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-grey">
              {hero.subtitle}
            </p>

            <div className={styles.heroFeatures}>
              {hero.features.map((feature) => {
                const Icon = getIcon(feature.icon);
                return (
                  <div key={feature.title}>
                    <Icon size={22} aria-hidden />
                    <span>{feature.title}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Action action={hero.primary} variant="solid" />
              {hero.secondary && <Action action={hero.secondary} variant="outline" />}
            </div>
          </div>

          <div className={styles.heroImage}>
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 760px, 100vw"
            />
          </div>
        </div>

        {content.benefits && (
          <div className={`shell ${styles.benefits}`}>
            {content.benefits.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <div key={item.title} className="flex items-center gap-3 rounded-md px-3 py-4">
                  <BrandIcon>
                    <Icon className="h-5 w-5" />
                  </BrandIcon>
                  {/* Labels, not sections — kept out of the heading outline. */}
                  <div>
                    <p className="text-sm font-bold leading-tight text-black">{item.title}</p>
                    <p className="mt-1 text-xs leading-snug text-grey-mid">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {content.overview && (
        <section className="section bg-white">
          <div className="shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase text-brand-deep">
                {content.overview.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,4.2rem)] leading-none text-black">
                <Headline title={content.overview.title} accent={content.overview.titleAccent} />
              </h2>
              <p className="mt-6 text-base leading-relaxed text-grey">
                {content.overview.body}
              </p>
              {content.overview.action && (
                <div className="mt-8">
                  <Action action={content.overview.action} variant="solid" />
                </div>
              )}
            </div>

            <div className="relative min-h-[24rem] overflow-hidden rounded-lg bg-surface-raised shadow-2xl shadow-black/10">
              <Image
                src={content.overview.image.src}
                alt={content.overview.image.alt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 80vw, 100vw"
                className="object-cover"
              />
              {content.overview.badge && (
                <div className="absolute bottom-8 left-8 flex items-center gap-4 rounded-lg bg-white/95 p-4 shadow-xl">
                  <BrandIcon>
                    {(() => {
                      const Icon = getIcon("flameKindling");
                      return <Icon className="h-5 w-5" />;
                    })()}
                  </BrandIcon>
                  <div>
                    <p className="text-sm font-bold text-black">{content.overview.badge.title}</p>
                    <p className="text-xs text-grey-mid">{content.overview.badge.text}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {content.components && (
        <section id="components" className={`section ${styles.components}`}>
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase text-brand-deep">
                {content.components.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.8rem)] leading-none">
                <Headline
                  title={content.components.title}
                  accent={content.components.titleAccent}
                />
              </h2>
              <p className="mt-5 text-grey">{content.components.intro}</p>
            </div>

            {componentImage?.labels || hasProductGallery ? (
              <div className="mt-12">
                {componentImage?.labels && (
                  <LabelledImage
                    src={componentImage.src}
                    alt={componentImage.alt}
                    labels={componentImage.labels}
                  />
                )}
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {content.components.callouts.map((point) => (
                    <li key={point.title} className="rounded-xl border border-hairline bg-surface p-5">
                      <h3 className="font-display text-base text-ink">{point.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-grey">{point.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className={styles.diagram}>
                <div className={styles.callouts}>
                  {content.components.callouts
                    .filter((_, i) => i % 2 === 0)
                    .map((point) => (
                      <div key={point.title}>
                        <h3>{point.title}</h3>
                        <p>{point.text}</p>
                      </div>
                    ))}
                </div>
                <Image
                  src={content.components.image.src}
                  alt={content.components.image.alt}
                  width={1536}
                  height={864}
                  quality={90}
                  className={content.components.compactImage ? styles.diagramCompact : undefined}
                  sizes="(min-width: 1280px) 1180px, 92vw"
                />
                <div className={styles.callouts}>
                  {content.components.callouts
                    .filter((_, i) => i % 2 === 1)
                    .map((point) => (
                      <div key={point.title}>
                        <h3>{point.title}</h3>
                        <p>{point.text}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {content.productGallery && (
        <section id="product-photos" className={`section ${styles.productGallery}`}>
          <div className="shell">
            <div className={styles.galleryHeading}>
              <h2>{content.productGallery.title}</h2>
              <p>{content.productGallery.intro}</p>
            </div>
            <ul className={styles.productGrid} role="list">
              {content.productGallery.photos.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <div className={`${styles.productPhoto} ${photo.compact ? styles.compactPhoto : ""} ${photo.whiteBackdrop ? styles.whitePhoto : ""}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        unoptimized={photo.compact && photo.width <= 320}
                        sizes={photo.whiteBackdrop ? "200px" : "(min-width: 640px) 320px, 90vw"}
                      />
                    </div>
                    <figcaption>
                      <h3>{photo.title}</h3>
                      <p>{photo.caption}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {content.process && (
        <section className="section bg-white">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase text-brand-deep">
                {content.process.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.8rem)] leading-none">
                <Headline title={content.process.title} accent={content.process.titleAccent} />
              </h2>
              <p className="mt-5 text-grey">{content.process.intro}</p>
            </div>

            <div
              className={`mt-12 grid gap-5 ${
                content.process.steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5"
              }`}
            >
              {content.process.steps.map((step, index) => {
                const Icon = getIcon(step.icon);
                return (
                  <div key={step.title} className={styles.step}>
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-hairline bg-white text-brand-deep shadow-lg shadow-black/5">
                      {step.symbol ? (
                        <span className="text-3xl font-bold">
                          {step.symbol.replace(/\d/g, "")}
                          <sub>{step.symbol.replace(/\D/g, "")}</sub>
                        </span>
                      ) : (
                        <Icon className="h-8 w-8" />
                      )}
                    </div>
                    {index < content.process!.steps.length - 1 && (
                      <ArrowRight
                        aria-hidden
                        className="absolute right-[-1.25rem] top-[30px] hidden h-5 w-5 text-brand md:block"
                      />
                    )}
                    <h3 className={styles.stepTitle}>
                      {index + 1}. {step.title}
                    </h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {content.features && (
        <section className="section bg-surface-raised">
          <div className="shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase text-brand-deep">
                {content.features.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4vw,4rem)] leading-none">
                <Headline title={content.features.title} accent={content.features.titleAccent} />
              </h2>
              <p className="mt-6 leading-relaxed text-grey">{content.features.body}</p>
              <ul className="mt-7 space-y-3">
                {content.features.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm font-semibold text-grey">
                    <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`relative overflow-hidden rounded-lg bg-surface-raised shadow-2xl shadow-black/10 ${styles.featureMedia}`}>
              <Image
                src={content.features.image.src}
                alt={content.features.image.alt}
                fill
                loading="eager"
                quality={90}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
              {content.features.badge && (
                <div className="absolute bottom-7 left-7 rounded-lg bg-white/95 p-4 shadow-xl">
                  <p className="text-sm font-bold">{content.features.badge.title}</p>
                  <p className="mt-1 text-xs text-grey-mid">{content.features.badge.text}</p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {SHOW_PUBLIC_SPEC_TABLES && content.specs && (
        <section id="specifications" className="section bg-white">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase text-brand-deep">Specifications</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-none">
                {content.specs.caption}
              </h2>
            </div>
            <div className={styles.specWrap}>
              <table className={styles.specTable}>
                <thead>
                  <tr>
                    {content.specs.columns.filter(Boolean).map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.specs.rows.map((row) => (
                    <tr key={row.parameter}>
                      <th scope="row">{row.parameter}</th>
                      <td>{row.value}</td>
                      {content.specs!.columns[2] && <td>{row.note ?? "—"}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {content.sustainability && (
        <section className="relative overflow-hidden bg-[#0a2d15] py-20 text-white">
          <Image
            src={content.sustainability.image.src}
            alt={content.sustainability.image.alt}
            fill
            sizes="100vw"
            className="object-cover opacity-70"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-[#061a0c]/90 via-[#061a0c]/55 to-transparent"
          />
          <div className="shell relative grid gap-10 lg:grid-cols-[0.9fr_0.8fr]">
            <div>
              <p className="text-xs font-semibold uppercase text-brand-wash">
                {content.sustainability.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,5rem)] leading-none">
                {content.sustainability.title}
              </h2>
              <p className="mt-6 max-w-xl leading-relaxed text-white/85">
                {content.sustainability.body}
              </p>
            </div>
            <div className="grid content-center gap-4">
              {content.sustainability.stats.map((stat) => {
                const Icon = getIcon(stat.icon);
                return (
                  <div key={stat.value} className={styles.sustainabilityStat}>
                    <Icon size={32} aria-hidden />
                    <div>
                      <strong>{stat.value}</strong>
                      <p>{stat.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {content.applications && (
        <section className="section bg-white">
          <div className="shell">
            <div className={styles.applications}>
              <div>
                <p className="text-xs font-semibold uppercase text-brand-deep">
                  {content.applications.eyebrow}
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.6rem)] leading-none">
                  <Headline
                    title={content.applications.title}
                    accent={content.applications.titleAccent}
                  />
                </h2>
                <p className="mt-5 text-grey">{content.applications.intro}</p>
              </div>
              <div className={styles.applicationGrid}>
                {content.applications.cards.map((card) => {
                  const Icon = getIcon(card.icon);
                  return (
                    <article
                      key={card.title}
                      className="overflow-hidden rounded-lg border border-hairline bg-white shadow-lg shadow-black/5"
                    >
                      <div className="relative h-36">
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          fill
                          loading="eager"
                          quality={90}
                          sizes="(min-width: 1280px) 40vw, 90vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <BrandIcon>
                          <Icon className="h-5 w-5" />
                        </BrandIcon>
                        <h3 className="mt-4 text-base leading-tight">{card.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-grey-mid">{card.text}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {content.why && (
        <section className="section bg-surface-raised">
          <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase text-brand-deep">
                {content.why.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.8rem)] leading-none">
                <Headline title={content.why.title} accent={content.why.titleAccent} />
              </h2>
              <p className="mt-5 text-grey">{content.why.intro}</p>
            </div>
            <div className={styles.strengths}>
              {content.why.cards.map((card) => {
                const Icon = getIcon(card.icon);
                return (
                  <article key={card.title} className={styles.strength}>
                    <BrandIcon>
                      <Icon className="h-5 w-5" />
                    </BrandIcon>
                    <h3 className="mt-4 text-base">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-grey-mid">{card.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {content.tiles && (
        <section className={styles.tiles}>
          {content.tiles.map((tile) => (
            <Link
              key={tile.title}
              href={tile.href}
              className="group relative min-h-[19rem] overflow-hidden"
            >
              <Image
                src={tile.image.src}
                alt={tile.image.alt}
                fill
                loading="eager"
                quality={90}
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent"
              />
              <h3 className="absolute bottom-7 left-7 max-w-xs font-display text-2xl leading-tight">
                {tile.title}
              </h3>
              <span
                aria-hidden
                className="absolute bottom-7 right-7 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-deep"
              >
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          ))}
        </section>
      )}

      {content.cta && (
        <CtaBand
          eyebrow={content.cta.eyebrow}
          title={content.cta.title}
          body={content.cta.body}
          primary={content.cta.primary}
          secondary={content.cta.secondary}
        />
      )}
    </div>
  );
}
