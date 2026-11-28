import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Layers, ShieldCheck, Sun, BadgeCheck, Factory, Building2, Home } from "lucide-react";
import panel from "@/assets/sdl-panel.png.asset.json";
import hero from "@/assets/hero-farm.jpg";
import heroField from "@/assets/solar-field-aerial-hd.jpg.asset.json";
import factory from "@/assets/factory.jpg";
import rooftop from "@/assets/rooftop.jpg";
import { useLang } from "@/lib/i18n";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SDL Sundarling Solar Panels — High-Efficiency N-Type Modules" },
      { name: "description", content: "SDL Sundarling solar panels: premium N-type TOPCon bifacial modules with 30-year warranty, built to rival Trina, LONGi and Jinko." },
      { property: "og:title", content: "SDL Sundarling Solar Panels" },
      { property: "og:description", content: "Premium high-efficiency N-type solar modules for every project." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const featIcons = [Cpu, Layers, Sun, ShieldCheck];
const appIcons = [Factory, Building2, Home];
const appImgs = [hero, factory, rooftop];

function Eyebrow({ children }: { children: string }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function Index() {
  const { t } = useLang();
  return (
    <>
      <section className="relative min-h-screen overflow-hidden pt-14">
        <img src={heroField.url} alt="Solar farm with SDL panels" fetchPriority="high" className="hero-photo absolute inset-0 hidden h-full w-full object-cover object-center lg:block" />
        <img src={heroField.url} alt="" aria-hidden className="hero-bleed absolute inset-0 h-full w-full object-cover object-center lg:hidden" />
        <div className="hero-scrim absolute inset-0 hidden lg:block" />
        <div className="hero-scrim-m absolute inset-0 lg:hidden" />
        <div className="hero-sheen absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pt-12 pb-28 md:py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <div className="animate-rise inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-1.5 text-xs font-semibold text-primary shadow-soft backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-sun" /> {t.hero.eyebrow}
            </div>
            <h1 className="animate-rise mt-5 text-4xl font-extrabold leading-[1.05] text-navy md:text-7xl">
              {t.hero.title1} <span className="block text-sun-deep">{t.hero.title2}</span>
            </h1>
            <p className="animate-rise mt-5 max-w-xl text-base font-medium text-foreground/85 md:text-lg">{t.hero.sub}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5 md:px-7 md:py-4">
                {t.cta.explore} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link to="/about" className="inline-flex items-center rounded-full border border-border/80 bg-card/90 px-6 py-3.5 font-semibold text-navy shadow-soft backdrop-blur hover:border-primary md:px-7 md:py-4">
                {t.cta.discover}
              </Link>
            </div>
            <div className="mt-10 overflow-hidden rounded-3xl border border-border/70 shadow-elegant lg:hidden">
              <img src={heroField.url} alt="SDL panels across a solar farm" loading="eager" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="relative flex justify-center pt-4 lg:pt-0">
            <div className="absolute inset-x-10 inset-y-8 rounded-full bg-sun opacity-40 blur-3xl" />
            <img src={panel.url} alt="SDL bifacial solar module" className="animate-floaty relative w-[46%] max-w-[210px] drop-shadow-2xl lg:w-[85%] lg:max-w-none" />
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-5">
        <div className="grid grid-cols-2 rounded-3xl border border-border bg-card shadow-elegant md:grid-cols-4">
          {t.stats.map((s) => (
            <div key={s.l} className="border-border p-8 text-center [&:not(:last-child)]:md:border-e">
              <p className="font-display text-3xl font-bold text-primary md:text-4xl">{s.v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28">
        <div className="max-w-3xl">
          <Eyebrow>{t.intro.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold text-navy md:text-5xl">{t.intro.title}</h2>
          <p className="mt-6 text-lg text-muted-foreground">{t.intro.body}</p>
        </div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.map((f, i) => {
            const Icon = featIcons[i] ?? Sun;
            return (
              <div key={f.t} className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sun text-accent-foreground"><Icon className="h-7 w-7" /></div>
                <h3 className="mt-6 text-lg font-semibold text-navy">{f.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{f.d}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-sky py-28">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <Eyebrow>{t.products.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy md:text-5xl">{t.products.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{t.products.sub}</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {t.products.items.map((p) => (
              <div key={p.name} className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="flex h-72 items-center justify-center bg-linear-to-b from-muted to-card p-8">
                  <img src={panel.url} alt={p.name} className="h-full object-contain" loading="lazy" />
                </div>
                <div className="p-8">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-accent">{p.tag}</span>
                  <h3 className="mt-4 text-2xl font-bold text-navy">{p.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-primary" dir="ltr">{p.spec}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/products" className="inline-flex items-center gap-2 font-semibold text-primary">
              {t.cta.explore} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-28">
        <Eyebrow>{t.apps.eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold text-navy md:text-5xl">{t.apps.title}</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.apps.items.map((a, i) => {
            const Icon = appIcons[i] ?? Sun;
            return (
              <div key={a.t} className="group relative h-[28rem] overflow-hidden rounded-3xl">
                <img src={appImgs[i]} alt={a.t} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
                  <Icon className="h-8 w-8 text-sun-1" />
                  <h3 className="mt-4 text-2xl font-bold">{a.t}</h3>
                  <p className="mt-2 text-sm opacity-85">{a.d}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-secondary py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <img src={factory} alt="SDL production line" loading="lazy" className="rounded-3xl shadow-elegant" />
          <div>
            <Eyebrow>{t.quality.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-navy md:text-5xl">{t.quality.title}</h2>
            <p className="mt-6 text-lg text-muted-foreground">{t.quality.body}</p>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {t.quality.certs.map((c) => (
                <div key={c} className="flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-4 text-sm font-semibold text-navy">
                  <BadgeCheck className="h-5 w-5 shrink-0 text-primary" /> {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

