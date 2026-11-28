import { createFileRoute } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology — SDL Sundarling N-Type TOPCon" },
      { name: "description", content: "Inside SDL solar modules: N-type TOPCon cells, half-cut multi-busbar design, dual-glass bifacial structure and smart production." },
      { property: "og:title", content: "SDL Solar Technology" },
      { property: "og:description", content: "The technology behind SDL high-efficiency solar panels." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Tech,
});

function Tech() {
  const { t } = useLang();
  return (
    <>
      <PageHero title={t.tech.title} sub={t.tech.sub} image={factory} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-2">
        {t.tech.blocks.map((b, i) => (
          <div key={b.t} className="rounded-3xl border border-border bg-card p-10 shadow-soft">
            <p className="font-display text-5xl font-extrabold text-sun">0{i + 1}</p>
            <h2 className="mt-6 text-2xl font-bold text-navy">{b.t}</h2>
            <p className="mt-4 text-muted-foreground">{b.d}</p>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
