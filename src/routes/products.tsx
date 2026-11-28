import { createFileRoute } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import panel from "@/assets/sdl-panel.png.asset.json";
import hero from "@/assets/hero-farm.jpg";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — SDL Sundarling Solar Modules" },
      { name: "description", content: "Explore SDL Titan, Aurora and Horizon N-type solar modules for utility, commercial and residential projects." },
      { property: "og:title", content: "SDL Solar Modules" },
      { property: "og:description", content: "N-type TOPCon bifacial and full-black solar panels by SDL Sundarling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Products,
});

function Products() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.products.title} sub={t.products.sub} image={hero} />
      <section className="mx-auto max-w-7xl space-y-10 px-5 py-20">
        {t.products.items.map((p, i) => (
          <div key={p.name} className={`grid items-center gap-10 overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-soft md:p-14 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div className="flex h-96 items-center justify-center rounded-3xl bg-sky">
              <img src={panel.url} alt={p.name} className="h-[90%] object-contain drop-shadow-xl" loading={i === 0 ? "eager" : "lazy"} />
            </div>
            <div>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-accent">{p.tag}</span>
              <h2 className="mt-5 text-3xl font-bold text-navy md:text-4xl">{p.name}</h2>
              <p className="mt-3 font-semibold text-primary" dir="ltr">{p.spec}</p>
              <p className="mt-5 text-lg text-muted-foreground">{p.desc}</p>
              <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-muted-foreground">
                <FileText className="h-4 w-4" /> {t.cta.datasheet}
              </span>
            </div>
          </div>
        ))}
        <p className="text-center text-muted-foreground">{t.products.note}</p>
      </section>
      <CtaBand />
    </>
  );
}
