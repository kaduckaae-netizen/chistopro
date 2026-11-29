import { LegalPage } from "@/components/legal-page";
import { content } from "@/lib/content";

export const metadata = { title: content.footer.privacy, alternates: { canonical: "/privacy" } };

export default function Page() {
  return <LegalPage kind="privacy" />;
}
