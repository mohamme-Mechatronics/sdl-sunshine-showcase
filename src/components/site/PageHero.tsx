export function PageHero({ title, sub, image }: { title: string; sub: string; image: string }) {
  return (
    <section className="relative overflow-hidden pt-20">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-b from-background/70 via-background/85 to-background" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-32">
        <div className="mb-6 h-1 w-16 rounded-full bg-sun" />
        <h1 className="animate-rise max-w-3xl text-4xl font-bold text-navy md:text-6xl">{title}</h1>
        <p className="animate-rise mt-6 max-w-2xl text-lg text-muted-foreground">{sub}</p>
      </div>
    </section>
  );
}
