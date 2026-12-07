import type { Metadata } from "next";
import { getHomeData } from "@/lib/wordpress/home";
import HeroCarousel from "@/components/sections/HeroCarousel";
import HeroBannerCarousel from "@/components/sections/HeroBannerCarousel";
import { getHomeBanners } from "@/lib/wordpress/home-banners";
import StatsBand from "@/components/sections/StatsBand";
import HomeSolutionsDuo from "@/components/sections/HomeSolutionsDuo";
import HomeMaterials from "@/components/sections/HomeMaterials";
import HomeProcess from "@/components/sections/HomeProcess";
import HomeRnd from "@/components/sections/HomeRnd";
import HomeApplications from "@/components/sections/HomeApplications";
import AboutSection from "@/components/sections/AboutSection";
import KnitTypes from "@/components/sections/KnitTypes";
import SustainabilitySection from "@/components/sections/SustainabilitySection";
import ResourcesSection from "@/components/sections/ResourcesSection";
import FaqAccordion from "@/components/sections/FaqAccordion";
import CtaSection from "@/components/sections/CtaSection";
import { OG_DEFAULT } from "@/lib/seo/defaults";
import { JsonLd, faqSchema } from "@/lib/seo/jsonLd";
import { faqs as faqPageContent } from "@/content/pages/knowledge";
import { sustainabilityBand } from "@/content/shared";

const HYDROTECH_ABOUT = {
  title: "Precision mesh engineered for hydrogen and industrial applications",
  content:
    "BVK Hydrotech India Pvt. Ltd. designs and manufactures precision woven and knitted metal mesh, electrode substrates and finished mesh components for electrolysers, fuel cells, hydrogen purification and industrial filtration.\n\nOur application-led approach brings material selection, mesh engineering, manufacturing, treatment and inspection together around the customer’s operating duty and drawing.",
  image: null,
};

const APPROVED_HOME_STATS = [
  { number: "60+", label: "Years of industrial heritage" },
  { number: "25+", label: "Countries served" },
  { number: "650+ MT", label: "Metal per annum" },
  { number: "2M+ sqm", label: "Weaving capacity" },
];

const APPROVED_HOME_FAQS = faqPageContent.faqs?.slice(0, 12) ?? [];

export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: "BVK Hydrotech | Precision Mesh for Electrolysers & Fuel Cells" },
  description:
    "Woven and knitted precision mesh for electrolyser stacks, fuel cells and filtration, engineered around the application.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "BVK Hydrotech | Precision Mesh for Electrolysers & Fuel Cells",
    description:
      "Woven and knitted precision mesh for electrolyser stacks, fuel cells and filtration, engineered around the application.",
    images: [OG_DEFAULT],
  },
};

export default async function HomePage() {
  const [data, bannerData] = await Promise.all([getHomeData(), getHomeBanners()]);
  const heroHeadline = "Precision Mesh for the Hydrogen Economy";
  const approvedText = (value: string) =>
    value.replace(/hydrogen industry/gi, "Hydrogen Economy");
  const approvedSlides = data.slides.map((slide, index) => ({
    ...slide,
    title: index === 0 ? heroHeadline : approvedText(slide.title),
    titleMuted: index === 0 ? undefined : slide.titleMuted ? approvedText(slide.titleMuted) : slide.titleMuted,
    subtitle: slide.subtitle ? approvedText(slide.subtitle) : slide.subtitle,
  }));

  // Editor-managed banner carousel when there are live banners; otherwise the
  // previous text-and-button hero, so the homepage always has a hero.
  const useBanners = bannerData.settings.enabled && bannerData.banners.length > 0;

  // Organization and WebSite are declared once in the root layout. The home
  // page adds the question-led markup answer engines read, built from the same
  // FAQ records the accordion renders.
  const schema = faqSchema(APPROVED_HOME_FAQS);

  return (
    <>
      {schema && <JsonLd data={schema} />}

      {useBanners ? (
        <>
          <h1 className="sr-only">{heroHeadline}</h1>
          <HeroBannerCarousel banners={bannerData.banners} settings={bannerData.settings} />
        </>
      ) : (
        <HeroCarousel slides={approvedSlides} />
      )}
      <StatsBand stats={APPROVED_HOME_STATS} />
      <HomeSolutionsDuo />
      <AboutSection about={{ ...HYDROTECH_ABOUT, image: data.about.image }} />
      <KnitTypes />
      <HomeMaterials />
      <HomeProcess />
      <HomeRnd />
      <HomeApplications />
      <SustainabilitySection
        content={{
          ...sustainabilityBand,
          title: "Measured progress in renewable energy",
          image: data.sustainability.image?.sourceUrl
            ? { src: data.sustainability.image.sourceUrl, alt: "" }
            : sustainabilityBand.image,
        }}
        showLink
      />
      <ResourcesSection downloads={data.downloads} />
      <FaqAccordion faqs={APPROVED_HOME_FAQS} />
      <CtaSection
        cta={{
          ...data.cta,
          title: "Bring us your application requirement",
          description:
            "Share the application, operating conditions, quantity and any available drawing for technical review.",
          buttonText: "Start Technical RFQ",
          buttonUrl: "/contact?stage=rfq#enquiry",
        }}
        settings={data.settings}
      />
    </>
  );
}
