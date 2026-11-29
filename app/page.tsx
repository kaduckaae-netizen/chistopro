import {
  Calculator, BadgeCheck, Building2, CalendarDays, Check, ClipboardCheck, Clock3,
  Hammer, House, Leaf, MapPin, MessageSquare, Phone, ShieldCheck, Sparkles, Star, Wallet, type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { CalculatorAndLead } from "@/components/quote";
import { MotionPlayback } from "@/components/motion-playback";
import { MobileMenu, ServiceMap } from "@/components/site-controls";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { business, content } from "@/lib/content";
import { prices, rubles, services } from "@/lib/prices";
import { siteUrl } from "@/lib/site";

const { common, hero, nav, footer } = content;
const icons = { regular: House, deep: Sparkles, renovation: Hammer, office: Building2 };

function Brand({ footerBrand = false }: { footerBrand?: boolean }) {
  return <a className={footerBrand ? "brand brand-footer" : "brand"} href="#top">
    <span className="brand-mark"><Sparkles size={21} strokeWidth={2.3} aria-hidden="true" /></span>
    {business.name}
  </a>;
}

function Header() {
  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <div className="header-identity">
          <Brand />
          {business.demo && <span className="demo-label">{business.demoLabel}</span>}
        </div>
        <nav className="desktop-menu" aria-label={common.menu}>
          {nav.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="header-actions">
          {business.phoneHref
            ? <a href={business.phoneHref} className="header-phone"><Phone size={15} aria-hidden="true" />{business.phoneDisplay}</a>
            : <a href="#contacts" className="header-phone"><MapPin size={16} aria-hidden="true" />{business.city}</a>}
          <Button asChild size="small"><a href="#calculator">{common.calculate}</a></Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}

function Hero() {
  const badgeIcons = [ShieldCheck, BadgeCheck, Leaf];
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-location"><MapPin size={15} aria-hidden="true" />{hero.label}</p>
          <h1 id="hero-heading">{hero.title}<br /><em>{hero.accent}</em></h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <Button asChild><a href="#calculator">{common.calculate}<Calculator size={17} aria-hidden="true" /></a></Button>
            <Button asChild variant="outline"><a href={business.phoneHref || "#request"}>{business.phoneHref ? <Phone size={17} aria-hidden="true" /> : <MessageSquare size={17} aria-hidden="true" />}{business.phoneHref ? common.call : common.order}</a></Button>
          </div>
          <ul className="hero-badges">
            {hero.badges.map(({ label, href }, index) => {
              const Icon = badgeIcons[index];
              return <li key={label} data-motion-enter data-depth="badge"><a href={href}><Icon size={16} aria-hidden="true" />{label}</a></li>;
            })}
          </ul>
        </div>
        <figure className="hero-photo">
          <picture>
            <source media="(max-width: 560px)" srcSet="/cleaner-640.webp" />
            <Image src="/cleaner-1200.webp" alt={content.seo.imageAlt} width={1200} height={996} loading="eager" fetchPriority="high" />
          </picture>
          <figcaption>
            <span className="photo-icon"><CalendarDays size={20} aria-hidden="true" /></span>
            <span><strong>{hero.captionTitle}</strong><small>{hero.captionText}</small></span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Heading({ id, label, title, description }: { id: string; label: string; title: string; description?: string }) {
  return <div className="section-heading" data-motion-enter data-depth="heading"><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>;
}

function Services() {
  const section = content.services;
  return <section className="section" id="services" aria-labelledby="services-heading">
    <div className="container">
      <Heading id="services-heading" {...section} />
      <div className="services-grid">
        {services.map((key) => {
          const item = section.items[key];
          const Icon = icons[key];
          return <Card key={key} className="service-card" data-motion-enter data-depth="card">
            <div className="service-top"><span className="tile-icon"><Icon size={24} aria-hidden="true" /></span><span className="time"><Clock3 size={14} aria-hidden="true" />{item.time}</span></div>
            <h3>{item.title}</h3><p>{item.intro}</p>
            <ul>{item.tasks.map((task) => <li key={task}><Check size={15} aria-hidden="true" />{task}</li>)}</ul>
            <div className="service-bottom">
              <strong>{common.from} {rubles(prices.rates[key].minimum)}</strong>
              <a href="#calculator" data-select-service={key} aria-label={`${common.calculate}: ${item.title}`}><Calculator size={19} aria-hidden="true" /></a>
            </div>
          </Card>;
        })}
      </div>
    </div>
  </section>;
}

function Pricing() {
  const section = content.pricing;
  return <section className="section pricing-section" id="prices" aria-labelledby="pricing-heading">
    <div className="container">
      <Heading id="pricing-heading" {...section} />
      <div className="pricing-frame" data-motion-enter data-depth="panel">
        <table aria-labelledby="pricing-heading">
          <thead><tr>{section.columns.map((item) => <th key={item} scope="col">{item}</th>)}</tr></thead>
          <tbody>{services.map((key) => <tr key={key}>
            <th scope="row">{content.services.items[key].title}</th>
            <td>{rubles(prices.rates[key].perM2)}</td>
            <td><strong>{rubles(prices.rates[key].minimum)}</strong></td>
            <td>{content.services.items[key].time}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <div className="pricing-notes">
        <div data-motion-enter data-depth="card"><Check size={21} aria-hidden="true" /><div><h3>{section.includedTitle}</h3><p>{section.includedText}</p></div></div>
        <div data-motion-enter data-depth="card"><ClipboardCheck size={21} aria-hidden="true" /><div><h3>{section.extrasTitle}</h3><p>{section.extrasText} <strong>{rubles(prices.extraBathroom)} / {content.pricing.bathroomUnit}</strong></p></div></div>
      </div>
      {business.demo && <p className="field-note">{section.demo}</p>}
    </div>
  </section>;
}

function StepsAndBenefits() {
  const steps = content.process;
  const benefits = content.why;
  const benefitsIcons: LucideIcon[] = [Wallet, BadgeCheck, Leaf, CalendarDays, ClipboardCheck, ShieldCheck];
  return <>
    <section className="section process-section" id="process" aria-labelledby="process-heading">
      <div className="container">
        <Heading id="process-heading" {...steps} />
        <ol className="process-grid">{steps.items.map(({ title, text }, index) => <li key={title} data-motion-enter data-depth="card">
          <span aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{text}</p>
        </li>)}</ol>
      </div>
    </section>
    <section className="section benefits-section" id="why" aria-labelledby="why-heading">
      <div className="container">
        <Heading id="why-heading" {...benefits} />
        <div className="benefits-grid">{benefits.items.map(({ title, text }, index) => {
          const Icon = benefitsIcons[index];
          return <Card key={title} data-motion-enter data-depth="card"><span className="tile-icon"><Icon size={23} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></Card>;
        })}</div>
      </div>
    </section>
  </>;
}

function ReviewsAndFaq() {
  const reviews = content.reviews;
  const faq = content.faq;
  return <>
    <section className="section" id="reviews" aria-labelledby="reviews-heading">
      <div className="container">
        <Heading id="reviews-heading" {...reviews} description={business.demo ? reviews.demo : undefined} />
        <div className="reviews-grid">{reviews.items.map(({ name, district, score, text }) => <Card className="review-card" key={name} data-motion-enter data-depth="card">
          <div className="review-stars" role="img" aria-label={`${reviews.score} ${score} ${reviews.outOf}`}>
            {Array.from({ length: 5 }, (_, index) => <Star key={index} size={17} fill={index < score ? "currentColor" : "none"} aria-hidden="true" />)}
          </div>
          <blockquote>{text}</blockquote>
          <div className="review-person"><span aria-hidden="true">{name[0]}</span><div><strong>{name}</strong><small>{district}</small></div></div>
        </Card>)}</div>
      </div>
    </section>
    <section className="section faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container faq-grid">
        <Heading id="faq-heading" {...faq} />
        <div className="faq-items">{faq.items.map(({ id, q, a }) => <details key={id} id={`faq-${id}`} data-motion-enter data-depth="fold">
          <summary>{q}<span aria-hidden="true"></span></summary><p>{a}</p>
        </details>)}</div>
      </div>
    </section>
  </>;
}

function Footer() {
  return <footer className="site-footer" id="contacts">
    <div className="container">
      <div className="footer-grid" data-motion-enter data-depth="panel">
        <div><Brand footerBrand /><p>{footer.tagline}</p></div>
        <nav aria-label={footer.services}><h2>{footer.services}</h2>
          {services.map((key) => <a key={key} href="#calculator" data-select-service={key}>{content.services.items[key].title}</a>)}
        </nav>
        <div className="footer-contact"><h2>{footer.contact}</h2>
          {business.phoneHref && <a href={business.phoneHref}>{business.phoneDisplay}</a>}
          <p>{business.region}</p><p>{business.hours}</p>
          {business.address && <p>{business.address}</p>}
          {business.privacyEmail && <a href={`mailto:${business.privacyEmail}`}>{business.privacyEmail}</a>}
          {business.telegramUrl && <a href={business.telegramUrl}>{footer.telegram}</a>}
          {business.whatsappUrl && <a href={business.whatsappUrl}>{footer.whatsapp}</a>}
        </div>
        <div className="footer-map" data-motion-enter data-depth="card"><ServiceMap /></div>
      </div>
      <div className="footer-bottom">
        <p>{business.demo ? footer.demoLegal : [business.legalName, business.registrationNumber && `${footer.legalLabel} ${business.registrationNumber}`].filter(Boolean).join(" · ")}</p>
        <a href="/privacy">{footer.privacy}</a><a href="/consent">{footer.consent}</a>
      </div>
    </div>
  </footer>;
}

const schema = {
  "@context": "https://schema.org", "@type": "LocalBusiness",
  name: business.name, description: content.seo.description, url: siteUrl,
  image: new URL("/cleaner-1200.webp", siteUrl).href,
  areaServed: { "@type": "City", name: business.city },
  ...(business.phoneDisplay ? { telephone: business.phoneDisplay } : {}),
  ...(business.address ? { address: { "@type": "PostalAddress", streetAddress: business.address, addressLocality: business.city, addressCountry: "RU" } } : {}),
  hasOfferCatalog: { "@type": "OfferCatalog", name: content.services.title, itemListElement: services.map((key) => ({
    "@type": "Offer", price: prices.rates[key].minimum, priceCurrency: "RUB",
    itemOffered: { "@type": "Service", name: content.services.items[key].title, description: content.services.items[key].intro },
  })) },
};

export default function Home() {
  return <>
    <a className="skip" href="#main">{common.skip}</a>
    <Header />
    <main id="main">
      <Hero />
      <CalculatorAndLead between={<><Services /><Pricing /><StepsAndBenefits /><ReviewsAndFaq /></>} />
    </main>
    <Footer />
    <MotionPlayback />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </>;
}
