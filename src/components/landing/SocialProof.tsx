const SocialProof = () => {
  const logos = [
    "Platform Team A",
    "Platform Team B",
    "Platform Team C",
    "Platform Team D",
    "Platform Team E",
  ];

  return (
    <section className="py-12 md:py-16 border-y border-border/50">
      <div className="container-wide text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-8">
          Built with platform engineering teams shipping 5–200+ services
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
          {logos.map((name) => (
            <div
              key={name}
              className="h-8 px-6 flex items-center justify-center rounded bg-muted/60 text-muted-foreground text-xs font-medium"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
