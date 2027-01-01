import { staticPageSeo } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: staticPageSeo.saved.title,
  description: staticPageSeo.saved.description,
  path: "/saved",
  index: false,
});

export default function SavedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
