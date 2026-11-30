"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";

type Props = { href: string; title: string };

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;

export default function SolutionEnquiryLink(props: Props) {
  return (
    <Suspense fallback={<EnquiryLink {...props} />}>
      <WithCampaign {...props} />
    </Suspense>
  );
}

function WithCampaign({ href, title }: Props) {
  const search = useSearchParams();
  const [destination, fragment] = href.split("#");
  const campaign = new URLSearchParams();

  for (const key of campaignKeys) {
    const value = search.get(key);
    if (value) campaign.set(key, value);
  }

  const link = campaign.size ? `${destination}&${campaign}#${fragment}` : href;
  return <EnquiryLink href={link} title={title} />;
}

function EnquiryLink({ href, title }: Props) {
  return (
    <Link href={href} className="btn btn-green text-center">
      Enquire about {title}
      <ArrowRight aria-hidden className="h-4 w-4 shrink-0" />
    </Link>
  );
}
