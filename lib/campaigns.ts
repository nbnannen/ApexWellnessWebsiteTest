import type { Campaign } from "@/lib/schema";
import ready from "@/content/campaigns/ready";

/**
 * Every campaign, registered by import. To add a new ManyChat keyword:
 * create content/campaigns/[slug].ts (copy content/campaigns/ready.ts),
 * then add one import + one array entry below. That is the only edit
 * outside the new content file itself.
 */
const allCampaigns: Campaign[] = [ready];

const bySlug = new Map<string, Campaign>(allCampaigns.map((c) => [c.slug, c]));

if (bySlug.size !== allCampaigns.length) {
  throw new Error("Duplicate campaign slug detected in lib/campaigns.ts");
}

export function getAllCampaigns(): Campaign[] {
  return allCampaigns;
}

export function getCampaignBySlug(slug: string): Campaign | undefined {
  return bySlug.get(slug);
}
