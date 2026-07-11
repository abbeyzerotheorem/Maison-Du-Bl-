"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CakeSlice } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BakeryConfig } from "@/types/bakery";

export function HeroSection({ config }: { config: BakeryConfig }) {
  return (
    <section className="relative min-h-[calc(100svh-7.75rem)] overflow-hidden">
      <Image
        src={config.hero.image.src}
        alt={config.hero.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B18]/82 via-[#1E1B18]/48 to-[#1E1B18]/14" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF8F5] to-transparent" />
      <div className="container-shell relative z-10 flex min-h-[calc(100svh-7.75rem)] items-center pb-24 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl text-[#FAF8F5]"
        >
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-[#F1C99A]">{config.hero.eyebrow}</p>
          <h1 className="font-serif text-5xl font-bold leading-[0.94] sm:text-7xl lg:text-8xl">{config.hero.headline}</h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-8 text-[#FAF8F5]/90 sm:text-lg">{config.hero.body}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="honey">
              <a href={config.hero.primaryCta.href}>
                {config.hero.primaryCta.label}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/35 bg-white/12 text-white backdrop-blur hover:bg-white/20">
              <a href={config.hero.secondaryCta.href}>
                <CakeSlice className="h-5 w-5" aria-hidden="true" />
                {config.hero.secondaryCta.label}
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
