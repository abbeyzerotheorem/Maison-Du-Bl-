import Image from "next/image";
import { Wheat } from "lucide-react";
import type { BakeryConfig } from "@/types/bakery";

export function AboutRitual({ config }: { config: BakeryConfig }) {
  return (
    <section id="ritual" className="container-shell grid gap-10 py-24 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E6DFD3] luxury-shadow">
        <Image src={config.ritual.image.src} alt={config.ritual.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
      </div>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5E695C]">{config.ritual.eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">{config.ritual.heading}</h2>
        <p className="mt-5 text-base leading-8 text-[#1E1B18]/72">{config.ritual.body}</p>
        <div className="mt-9 grid gap-4">
          {config.ritual.points.map((point) => (
            <article key={point.title} className="rounded-2xl border border-[#1E1B18]/10 bg-white/72 p-5">
              <div className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#E6DFD3]">
                  <Wheat className="h-5 w-5 text-[#5E695C]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-bold">{point.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#1E1B18]/72">{point.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
