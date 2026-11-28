import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export function CtaBand() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
        <div className="absolute -end-20 -top-20 h-72 w-72 rounded-full bg-sun opacity-60 blur-3xl" />
        <h2 className="relative mx-auto max-w-3xl text-3xl font-bold md:text-5xl">{t.band.title}</h2>
        <p className="relative mx-auto mt-4 max-w-xl opacity-85">{t.band.sub}</p>
        <Link to="/contact" className="relative mt-10 inline-flex rounded-full bg-card px-8 py-4 font-semibold text-primary transition-transform hover:-translate-y-0.5">
          {t.cta.contact}
        </Link>
      </div>
    </section>
  );
}
