import { Quote } from "lucide-react";
import type { BakeryConfig } from "@/types/bakery";

export function Testimonials({ config }: { config: BakeryConfig }) {
  return (
    <section className="bg-[#E6DFD3] py-24">
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5E695C]">{config.testimonials.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">{config.testimonials.heading}</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {config.testimonials.reviews.map((review) => (
            <article key={review.author} className="rounded-2xl border border-[#1E1B18]/10 bg-[#FAF8F5] p-6 luxury-shadow">
              <Quote className="h-8 w-8 text-[#D4A373]" aria-hidden="true" />
              <p className="mt-6 font-serif text-2xl font-semibold leading-snug">{review.quote}</p>
              <p className="mt-7 text-sm font-bold">{review.author}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E695C]">{review.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
