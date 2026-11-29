import { LegalPage } from "@/components/legal-page";
import { content } from "@/lib/content";

export const metadata = { title: content.footer.consent, alternates: { canonical: "/consent" } };

export default function Page() {
  return <LegalPage kind="consent" />;
}
