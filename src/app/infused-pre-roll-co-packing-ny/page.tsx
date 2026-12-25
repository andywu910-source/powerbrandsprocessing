import { FormatLanding } from "@/components/FormatLanding";
import { getFormatPage } from "@/config/formats";
import { pageMetadata } from "@/config/seo";

const page = getFormatPage("infused-pre-roll-co-packing-ny");

export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.href + "/",
});

export default function Page() {
  return <FormatLanding page={page} />;
}
