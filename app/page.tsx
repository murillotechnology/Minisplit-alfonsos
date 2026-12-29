import type { Metadata } from "next";
import { siteStatus } from "@/config/status";
import { AirVent } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import { Header, Hero, Services, Reviews, Contact } from "@/components/Sections";

export const dynamic = "force-dynamic";

function notice() {
  const status = siteStatus();
  return status === "suspended" || status === "maintenance" ? s.copy[status] : null;
}

export function generateMetadata(): Metadata {
  const title = notice();
  return title ? { title, robots: { index: false, follow: false } } : {
    robots: s.demo ? { index: false, follow: false } : undefined,
    title: s.seo.title, description: s.seo.description,
    alternates: { canonical: s.seo.url },
    openGraph: { ...s.seo, siteName: s.name, locale: s.language }
  };
}

export default function Page() {
  const message = notice();
  if (message) return <main className="grid min-h-dvh place-content-center px-6 text-center">
    <AirVent className="mx-auto mb-6" size={48}/><h1 className="max-w-lg text-3xl">{message}</h1>
  </main>;

  const schema = {
    "@context": "https://schema.org", "@type": "LocalBusiness",
    name: s.name, url: s.seo.url, description: s.seo.description,
    telephone: s.phone || undefined, email: s.email || undefined,
    image: s.seo.url ? new URL(s.hero.image, s.seo.url).href : undefined,
    address: { "@type": "PostalAddress", ...s.address },
    openingHoursSpecification: s.hours.map(({ days, opens, closes }) =>
      ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes })),
    makesOffer: s.services.map(service => ({ "@type": "Offer", itemOffered: {
      "@type": "Service", name: service.title, description: service.description
    }}))
  };
  return <>
    {!s.demo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/> }
    {s.demo && <p className="bg-brand px-4 py-2 text-center text-sm text-paper">{s.copy.demoNotice}</p>}
    <Header/>
    <main><Hero/><Services/><Reviews/><Contact/></main>
  </>;
}
