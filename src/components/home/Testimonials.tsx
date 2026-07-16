import { testimonials } from "@/data/testimonials";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function Testimonials() {
  return (
    <section className="bg-white/60 py-24">
      <div className="mx-auto max-w-[1180px] px-6">
        <RevealOnScroll>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Ils nous font confiance
            </div>
            <h2>Des résultats concrets pour de vraies PME</h2>
          </div>
        </RevealOnScroll>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, index) => (
            <RevealOnScroll key={t.id} delay={index * 0.1}>
              <div className="h-full rounded-2xl border border-line bg-mist p-8">
                <p className="text-[15px] leading-relaxed text-ink">
                  &quot;{t.quote}&quot;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-heading text-sm font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-body">{t.company}</div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}