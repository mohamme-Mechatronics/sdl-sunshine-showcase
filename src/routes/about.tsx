import { createFileRoute } from "@tanstack/react-router";
import rooftop from "@/assets/rooftop.jpg";
import factory from "@/assets/factory.jpg";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SDL Sundarling — Chinese Solar Panel Manufacturer" },
      { name: "description", content: "SDL Sundarling is a Chinese manufacturer of high-efficiency solar modules with a global partner network." },
      { property: "og:title", content: "About SDL Sundarling" },
      { property: "og:description", content: "A Chinese photovoltaic manufacturer with a global vision." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.about.title} sub={t.about.sub} image={rooftop} />
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2">
        <div className="space-y-6 text-lg text-muted-foreground">
          <p>{t.about.body1}</p>
          <p>{t.about.body2}</p>
        </div>
        <img src={factory} alt="SDL factory" loading="lazy" className="rounded-3xl shadow-elegant" />
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-10 md:grid-cols-3">
        {t.about.values.map((v) => (
          <div key={v.t} className="rounded-3xl border border-border bg-card p-10 shadow-soft">
            <div className="h-1 w-12 rounded-full bg-sun" />
            <h2 className="mt-6 text-2xl font-bold text-navy">{v.t}</h2>
            <p className="mt-3 text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
