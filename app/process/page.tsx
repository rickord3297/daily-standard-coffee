import { Navbar } from "@/components/Navbar";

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
            04 / Manifesto
          </p>
          <h1
            id="process-heading"
            className="mt-5 font-display text-[8vw] uppercase leading-[0.95] tracking-[-0.03em] text-bone md:text-[min(8vw,4.25rem)]"
          >
            Our process
          </h1>
          <div className="mt-12 max-w-3xl space-y-8 border border-white/10 bg-surface/30 p-8 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.6)] md:mt-14 md:p-10 lg:mt-16">
            <p className="font-sans text-base font-normal leading-relaxed text-muted md:text-lg">
              In a world driven by defaults and safe templates, we are the
              resistance rooted in craft and clarity. A small roasting family
              fueled by community — delivering coffee that doesn&apos;t hide
              behind decoration.
            </p>
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-muted">
              &gt;&gt;&gt; Source with intent. Roast on proof, not vibes. Ship
              it like a record drop — loud cover, honest liner notes.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
