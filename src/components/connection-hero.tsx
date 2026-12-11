type ConnectionHeroProps = {
  resumeUrl: string;
};

export function ConnectionHero({ resumeUrl }: ConnectionHeroProps) {
  return (
    <section className="bg-charcoal px-6 pb-16 pt-28 text-background md:px-12 md:pb-24 md:pt-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="portfolio-hero-copy">
          <h1 className="max-w-[30ch] text-balance font-display text-[clamp(2rem,5.4vw,5rem)] leading-[1.04] text-background">
            I take messy data, friction, and ambiguous problems and turn them into{" "}
            <span className="italic text-teal">products and processes that actually work.</span>
          </h1>

          <div className="mt-6 md:mt-8">
            <p className="max-w-[43rem] text-base leading-relaxed text-background/80 md:text-lg">
              Digging into customer complaints, market gaps, and operational bottlenecks to find the throughline—then designing practical, AI-powered features and workflows that solve the real problem.
            </p>
          </div>
        </div>

        <div className="mt-8 md:mt-10">
          <div className="flex max-w-2xl flex-col border border-background/20 sm:flex-row">
            <a
              href="#work"
              className="arrow-slide inline-flex min-h-16 flex-1 items-center justify-between bg-teal px-6 font-mono text-xs uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal md:px-8"
            >
              Explore selected work <span aria-hidden className="arrow text-lg">→</span>
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-16 flex-1 items-center justify-between border-t border-background/20 px-6 font-mono text-xs uppercase tracking-[0.16em] text-background transition-colors hover:text-teal sm:border-l sm:border-t-0 md:px-8"
            >
              View résumé <span aria-hidden className="text-base">↗</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .portfolio-hero-copy {
            animation: portfolio-hero-enter 500ms ease-out both;
          }
        }

        @keyframes portfolio-hero-enter {
          from { opacity: 0; transform: translateY(.4rem); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
