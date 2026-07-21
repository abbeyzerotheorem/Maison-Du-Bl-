"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { BakeryConfig } from "@/types/bakery";

export function CateringShowcase({ config }: { config: BakeryConfig }) {
  const [step, setStep] = useState(0);
  const current = config.catering.formSteps[step];
  const isLast = step === config.catering.formSteps.length - 1;

  return (
    <section id={config.catering.anchor} className="bg-[#1E1B18] py-24 text-[#FAF8F5]">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4A373]">{config.catering.eyebrow}</p>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">{config.catering.heading}</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#FAF8F5]/78">{config.catering.body}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {config.catering.highlights.map((highlight) => (
              <div key={highlight} className="rounded-2xl border border-white/12 bg-white/8 p-4 text-sm font-semibold">
                <CheckCircle2 className="mb-3 h-5 w-5 text-[#D4A373]" aria-hidden="true" />
                {highlight}
              </div>
            ))}
          </div>
          <div className="relative flex-1 min-h-[26rem] overflow-hidden rounded-2xl border border-white/8 bg-[#2a2622]">
            <Image
              src={config.catering.image.src}
              alt={config.catering.image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/60 via-transparent to-transparent" />
          </div>
        </div>
        <div className="rounded-2xl border border-white/12 bg-[#FAF8F5] p-6 text-[#1E1B18] luxury-shadow sm:p-8 lg:flex lg:flex-col lg:justify-center">
          <h3 className="font-serif text-3xl font-bold">{config.catering.formTitle}</h3>
          <div className="mt-6 flex gap-2" aria-label={config.catering.formTitle}>
            {config.catering.formSteps.map((formStep, index) => (
              <button
                key={formStep.label}
                type="button"
                onClick={() => setStep(index)}
                className={`min-h-12 flex-1 rounded-full text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18] ${
                  index === step ? "bg-[#1E1B18] text-[#FAF8F5]" : "bg-[#E6DFD3] text-[#1E1B18]/70"
                }`}
              >
                {formStep.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.label}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22 }}
              className="mt-7 space-y-4"
            >
              {current.fields.map((field, index) =>
                index === 2 && step === 1 ? (
                  <Textarea key={field} placeholder={field} aria-label={field} />
                ) : (
                  <Input key={field} placeholder={field} aria-label={field} />
                )
              )}
            </motion.div>
          </AnimatePresence>
          <div className="mt-7 flex gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              className="flex-1"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {config.catering.backLabel}
            </Button>
            <Button
              type="button"
              variant="honey"
              onClick={() => setStep((value) => (isLast ? value : value + 1))}
              className="flex-1"
            >
              {isLast ? <Send className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              {isLast ? config.catering.submitLabel : config.catering.nextLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
