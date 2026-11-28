import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import hero from "@/assets/hero-farm.jpg";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SDL Sundarling Solar" },
      { name: "description", content: "Contact SDL Sundarling about solar modules, distribution and partnerships." },
      { property: "og:title", content: "Contact SDL Sundarling" },
      { property: "og:description", content: "Get in touch with the SDL solar team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { t } = useLang();
  const items = [
    { Icon: Mail, l: t.contact.email, v: t.contact.emailV, href: `mailto:${t.contact.emailV}` },
    { Icon: Phone, l: t.contact.phone, v: t.contact.phoneV, href: `tel:${t.contact.phoneV.replace(/\s/g, "")}` },
    { Icon: MapPin, l: t.contact.address, v: t.contact.addressV },
  ];
  return (
    <>
      <PageHero title={t.contact.title} sub={t.contact.sub} image={hero} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-3">
        {items.map(({ Icon, l, v, href }) => (
          <div key={l} className="rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sun text-accent-foreground"><Icon className="h-7 w-7" /></div>
            <p className="mt-6 text-sm text-muted-foreground">{l}</p>
            {href ? <a href={href} dir="ltr" className="mt-2 block text-xl font-semibold text-navy hover:text-primary">{v}</a> : <p className="mt-2 text-xl font-semibold text-navy">{v}</p>}
          </div>
        ))}
      </section>
    </>
  );
}
