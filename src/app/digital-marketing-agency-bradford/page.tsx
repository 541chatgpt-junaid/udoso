import { LocalLandingPage, localPageMetadata } from "@/components/LocalLandingPage";
import { getLocalPage } from "@/content/localPages";

const page = getLocalPage("/digital-marketing-agency-bradford/");

export const metadata = localPageMetadata(page);

export default function Page() {
  return <LocalLandingPage page={page} />;
}
