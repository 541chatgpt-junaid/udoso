import { LocalLandingPage, localPageMetadata } from "@/components/LocalLandingPage";
import { websitesForTrades } from "@/content/localPages/trades";

export const metadata = localPageMetadata(websitesForTrades);

export default function Page() {
  return <LocalLandingPage page={websitesForTrades} />;
}
