import type { BakeryConfig } from "@/types/bakery";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FaqSection({ config }: { config: BakeryConfig }) {
  return (
    <section className="container-shell py-24">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5E695C]">{config.faq.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">{config.faq.heading}</h2>
        </div>
        <Accordion type="single" collapsible className="rounded-2xl border border-[#1E1B18]/10 bg-white/72 px-6">
          {config.faq.items.map((item) => (
            <AccordionItem key={item.question} value={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
