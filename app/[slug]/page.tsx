import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCampaigns, getCampaignBySlug } from "@/lib/campaigns";
import { Hero } from "@/components/Hero";
import { SymptomChecklist } from "@/components/SymptomChecklist";
import { HowItWorks } from "@/components/HowItWorks";
import { ProofSection } from "@/components/ProofSection";
import { OfferBooking } from "@/components/OfferBooking";
import { FaqSection } from "@/components/FaqSection";
import { RepeatedCta } from "@/components/RepeatedCta";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";

export function generateStaticParams() {
  return getAllCampaigns().map((campaign) => ({ slug: campaign.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);
  if (!campaign) return {};

  return {
    title: campaign.seo.title,
    description: campaign.seo.description,
    robots: campaign.seo.noindex ? { index: false, follow: false } : undefined,
  };
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);
  if (!campaign) notFound();

  return (
    <div data-track={campaign.audience} className="flex flex-1 flex-col pb-16 sm:pb-0">
      <Hero campaign={campaign} />
      <SymptomChecklist campaign={campaign} />
      <HowItWorks />
      <ProofSection campaign={campaign} />
      <OfferBooking campaign={campaign} />
      <FaqSection campaign={campaign} />
      <RepeatedCta />
      <Footer />
      <StickyMobileCta heroSentinelId="hero-end" />
    </div>
  );
}
