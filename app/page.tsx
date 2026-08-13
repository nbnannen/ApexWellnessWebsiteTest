import { redirect } from "next/navigation";
import { externalLinks } from "@/lib/site";

/**
 * This subdomain has no homepage by design (see project non-goals).
 * Every real visit arrives at /[slug] from a ManyChat DM link. Stray
 * traffic to the bare root goes back to the main marketing site.
 */
export default function RootPage() {
  redirect(externalLinks.mainSite);
}
