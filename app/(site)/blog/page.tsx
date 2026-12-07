import { OG_DEFAULT } from "@/lib/seo/defaults";
import type { Metadata } from "next";
import BlogListing from "@/components/blog/BlogListing";
import { getBlogSettings, getPostsPage } from "@/lib/wordpress/blog";

export const revalidate = 120;

const COMING_SOON_DESCRIPTION =
  "The BVK Hydrotech blog is coming soon. In the meantime, explore our technical resources and frequently asked questions.";

export async function generateMetadata(): Promise<Metadata> {
  const [{ index }, { posts }] = await Promise.all([getBlogSettings(), getPostsPage()]);
  const description = posts.length
    ? index.seoDesc ||
      "Articles from BVK Hydrotech engineers on mesh materials, electrolyser and fuel cell components, and filtration."
    : COMING_SOON_DESCRIPTION;
  const socialTitle = "BVK Hydrotech Blog";

  return {
    title: index.seoTitle || "Blog | Precision Mesh Insights",
    description,
    alternates: { canonical: "/blog" },
    openGraph: { type: "website", url: "/blog", title: socialTitle, description, images: [OG_DEFAULT] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [OG_DEFAULT.url] },
  };
}

export default function BlogIndexPage() {
  return <BlogListing page={1} />;
}
