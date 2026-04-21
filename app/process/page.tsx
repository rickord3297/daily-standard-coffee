import { Navbar } from "@/components/Navbar";

const beats = [
  {
    mark: "01",
    title: "Caffeine, non-negotiable",
    body: "We're a family-owned shop running on the same fuel as a lot of you: early opens, late closes, and the quiet math of a small business. Coffee wasn't a hobby here; it was oxygen.",
  },
  {
    mark: "02",
    title: "When hot brew stopped cooperating",
    body: "For years, a fresh pour did the job. Then the acid from a brewed cup started fighting back. GERD showed up, and suddenly \"just grab a coffee\" wasn't simple anymore.",
  },
  {
    mark: "03",
    title: "Cold brew flipped the switch",
    body: "Cold brew was the pivot: slower extraction, a gentler ride for my stomach, and the steady lift I still needed. It didn't feel like a compromise. It felt like finding the right tool after using the wrong one for too long.",
  },
  {
    mark: "04",
    title: "Share the good part",
    body: "Daily Standard is us taking what we actually reach for and putting it on the shelf: small batches, straight talk, and cold brew we're proud to serve from our house to yours.",
  },
] as const;

export default function ProcessPage() {
  return (
    <div className="flex min-h-dvh flex-col md:min-h-dvh md:flex-row">
      <Navbar activeCategory={null} processActive />
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col md:min-h-dvh">
        <main
          className="flex flex-1 flex-col bg-page px-4 py-12 md:px-10 md:py-16 lg:py-20"
          aria-labelledby="process-heading"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
            04 / House story
          </p>
          <h1
            id="process-heading"
            className="mt-5 font-display text-[8vw] uppercase leading-[0.95] tracking-[-0.03em] text-bone md:text-[min(8vw,4.25rem)]"
          >
            Our process
          </h1>
          <p className="mt-4 max-w-2xl font-editorial text-[0.9375rem] font-normal italic leading-snug text-muted md:mt-5 md:text-lg">
            Born from a kitchen-table problem: keep the caffeine, lose the burn.
            Built like a family business: stubborn, careful, and a little obsessed
            with getting the pour right.
          </p>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12 lg:items-start">
            <div className="space-y-0 border border-white/10 bg-surface/30 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.6)]">
              {beats.map((beat, i) => (
                <section
                  key={beat.mark}
                  className={`border-white/10 p-6 md:p-8 ${i > 0 ? "border-t" : ""}`}
                  aria-labelledby={`process-beat-${beat.mark}-title`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-accent tabular-nums">
                      {beat.mark}
                    </p>
                    <h2
                      id={`process-beat-${beat.mark}-title`}
                      className="font-display text-lg uppercase leading-tight tracking-[-0.02em] text-bone md:text-xl"
                    >
                      {beat.title}
                    </h2>
                  </div>
                  <p className="mt-4 font-sans text-base font-normal leading-relaxed text-muted md:text-[1.0625rem]">
                    {beat.body}
                  </p>
                </section>
              ))}
            </div>

            <aside className="space-y-6 border border-white/10 bg-surface/20 p-6 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.55)] md:p-8 lg:sticky lg:top-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
                In the cup
              </p>
              <blockquote className="border-l-2 border-accent/80 pl-5 font-editorial text-base italic leading-relaxed text-bone md:text-lg">
                &ldquo;We&apos;re not here to lecture your palate. We&apos;re
                here because cold brew gave my mornings back, and I want to share
                that steadiness with you.&rdquo;
              </blockquote>
              <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-muted">
                &gt;&gt;&gt; Small roster. Honest labels. Brewed slow, shipped
                like it matters, because to us it does.
              </p>
              <p className="border-t border-white/10 pt-5 font-sans text-xs leading-relaxed text-muted">
                Everyone&apos;s body is different; what eased things for us
                might not be your answer. We&apos;re sharing our story, not
                making a medical promise. Just coffee we stand behind.
              </p>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
