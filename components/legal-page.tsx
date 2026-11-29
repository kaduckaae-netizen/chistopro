import { Button } from "@/components/ui/button";
import { business, content } from "@/lib/content";

export function LegalPage({ kind }: { kind: "privacy" | "consent" }) {
  return <main className="container legal-page">
    <Button asChild variant="outline"><a href="/">{content.common.home}</a></Button>
    <h1>{content.footer[kind]}</h1>
    {business.demo && <p className="legal-draft">{content.legal.draft}</p>}
    {content.legal[kind].map(({ title, text }) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
    {business.privacyEmail && <a href={`mailto:${business.privacyEmail}`}>{business.privacyEmail}</a>}
  </main>;
}
