import Image from "next/image";
import { ArrowDown, ArrowUpRight, MessageCircle, MessageSquare, Phone, AirVent, Star, MapPin } from "lucide-react";
import { siteConfig as s } from "@/config/siteConfig";
import Form from "./Form";

const { copy: c, hero, address: a, google: g } = s;
const number = s.phone.replace(/[^+\d]/g, "");
const links = { tel: "tel:" + number, sms: "sms:" + number, whatsapp: "https://wa.me/" + s.whatsapp };
const FloatingIcon = { tel: Phone, sms: MessageSquare, whatsapp: MessageCircle }[s.floating];

export function Header() {
  return <header className="sticky top-0 z-20 border-b border-black/10 bg-paper">
    <div className="wrap flex h-18 items-center justify-between md:h-21">
      <a href="#" className="flex items-center gap-2 font-serif text-xl font-bold tracking-tight sm:text-3xl"><AirVent size={32}/>{s.name}</a>
      <nav className="hidden gap-9 font-medium md:flex">
        <a href="#services">{c.services}</a>{!!g.reviews.length && <a href="#reviews">{c.reviews}</a>}<a href="#contact">{c.contact}</a>
      </nav>
      {number && <a href={s.demo ? undefined : links.tel} className="btn bg-brand text-white"><Phone size={16}/><span className="sm:hidden">{c.tel}</span><span className="hidden sm:inline">{s.phone}</span></a>}
    </div>
  </header>;
}

function Stars({ count }: { count: number }) {
  return <span className="flex gap-0.5 text-[#e99a24]" aria-label={count + "/5"}>
    {Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill={i < Math.round(count) ? "currentColor" : "none"}/>)}
  </span>;
}

export function Hero() {
  const rating = g.reviews.reduce((sum,r) => sum + r.stars, 0) / g.reviews.length;
  return <section className="wrap grid items-center gap-9 py-10 lg:grid-cols-[1fr_1.08fr] lg:py-16">
    <div>
      <p className="label flex items-center gap-2"><MapPin size={17}/>{s.tagline}</p>
      <h1 className="my-6 text-[clamp(3.25rem,7.5vw,6.75rem)] leading-[.98]">{hero.title}<br/><em className="text-accent">{hero.emphasis}</em></h1>
      <p className="max-w-md text-lg leading-relaxed text-black/70">{hero.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a className="btn bg-brand text-white" href="#contact">{hero.cta}<ArrowUpRight size={19}/></a>
        <a className="btn border" href="#services">{hero.secondary}<ArrowDown size={17}/></a>
      </div>
      {!!g.reviews.length && <a href="#reviews" className="mt-8 flex flex-wrap items-center gap-2 text-sm"><Stars count={rating}/><b>{rating.toFixed(1)}</b>{g.demo ? c.demo : c.rating}</a>}
    </div>
    <Image src={hero.image} alt={hero.alt} width={640} height={600} preload className="w-full rounded-[2rem]"/>
  </section>;
}

export function Services() {
  return <section id="services" className="bg-brand/5">
    <div className="wrap py-16">
      <p className="label">{c.services}</p><h2>{c.serviceTitle}</h2>
      <div className="cards">{s.services.map(({ icon: Icon, title, description, price }) =>
        <article key={title}><Icon size={34} className="text-accent"/>
          <h3 className="my-4 font-serif text-2xl">{title}</h3><p>{description}</p>
          {price && <strong className="mt-5 block">{price}</strong>}
        </article>)}</div>
      {!!s.gallery.length && <><h2>{c.projects}</h2><div className="cards">
        {s.gallery.map(p => <Image key={p.src} {...p} width={600} height={400} className="rounded-xl"/>)}
      </div></>}
    </div>
  </section>;
}

export function Reviews() {
  if (!g.reviews.length) return null;
  return <section id="reviews" className="wrap py-16">
    <p className="label">{g.demo ? c.demo : c.reviews + " " + c.rating}</p><h2>{c.reviewTitle}</h2>
    <div className="cards">{g.reviews.map(r => <article key={r.author}>
      <div className="mb-4 flex items-center gap-3"><span className="grid size-11 place-items-center rounded-full bg-brand text-white">{r.author[0]}</span>
        <div><strong>{r.author}</strong><Stars count={r.stars}/></div>
      </div><p>{r.text}</p>
    </article>)}</div>
  </section>;
}

export function Contact() {
  return <section id="contact" className="bg-brand text-paper">
    <div className="wrap grid gap-10 pt-16 pb-28 md:grid-cols-2">
      <div><h2>{c.contactTitle}</h2>
        {(s.email || process.env.CONTACT_WEBHOOK_URL) && <fieldset disabled={s.demo}>
          {s.demo && <p className="mt-4">{c.demoNotice}</p>}
          <Form copy={c} email={s.email} webhook={!!process.env.CONTACT_WEBHOOK_URL}/>
        </fieldset>}
      </div>
      <div className="space-y-3">
        <address>{a.streetAddress && a.streetAddress + ", "}{a.addressLocality}, {a.addressRegion} {a.postalCode}</address>
        {s.hours.map(h => <p key={h.label}>{h.label} · {h.opens} – {h.closes}</p>)}
        {number && <a href={s.demo ? undefined : links.tel} className="inline-block underline">{s.phone}</a>}
        <iframe title={s.name} src={s.map} loading="lazy" className="h-72 w-full rounded-2xl"/>
      </div>
    </div>
    {(s.floating === "whatsapp" ? s.whatsapp : number) && <a href={s.demo ? undefined : links[s.floating]} aria-label={c[s.floating]} className="fixed right-5 bottom-5 grid size-15 place-items-center rounded-full border-2 bg-brand text-white shadow-lg hover:bg-accent"><FloatingIcon size={30}/></a>}
  </section>;
}
