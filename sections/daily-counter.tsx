"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Coffee, Flame, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { BakeryConfig, InventoryStatus, MenuItem } from "@/types/bakery";
import { cn } from "@/lib/utils";

const inventoryClasses: Record<InventoryStatus, string> = {
  Available: "border-[#5E695C]/20 bg-[#5E695C] text-white",
  Limited: "border-[#D4A373]/30 bg-[#D4A373] text-[#1E1B18]",
  "Sold Out": "border-[#1E1B18]/12 bg-[#E6DFD3] text-[#1E1B18]/68"
};

function PastryCard({ item, config }: { item: MenuItem; config: BakeryConfig }) {
  const soldOut = item.inventoryStatus === "Sold Out";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      whileHover={soldOut ? undefined : { y: -6, scale: 1.01 }}
      transition={{ duration: 0.28 }}
      className={cn(
        "group overflow-hidden rounded-2xl border border-[#1E1B18]/10 bg-white luxury-shadow",
        soldOut && "opacity-72"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E6DFD3]">
        <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge className={inventoryClasses[item.inventoryStatus]}>{config.menu.inventoryLabels[item.inventoryStatus]}</Badge>
          <Badge className="bg-[#FAF8F5]">
            <Flame className="mr-1 h-4 w-4 text-[#D4A373]" aria-hidden="true" />
            {config.menu.trackerPrefix} {item.nextBakeTime}
          </Badge>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-bold leading-tight">{item.title}</h3>
          <p className="shrink-0 rounded-full bg-[#FAF8F5] px-3 py-1 text-sm font-bold">{item.price}</p>
        </div>
        <p className="mt-3 text-sm leading-7 text-[#1E1B18]/72">{item.description}</p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#5E695C]">{item.ingredients}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {item.dietaryTags.map((tag) => (
            <Badge key={tag} className="min-h-7 bg-[#FAF8F5] px-2.5 text-[11px]">
              {tag}
            </Badge>
          ))}
        </div>
        <div className="mt-5 rounded-2xl bg-[#FAF8F5] p-4 text-sm font-semibold text-[#1E1B18]">
          <Coffee className="mr-2 inline h-4 w-4 text-[#5E695C]" aria-hidden="true" />
          {item.upsellPrompt}
        </div>
      </div>
    </motion.article>
  );
}

export function DailyCounter({ config }: { config: BakeryConfig }) {
  const firstCategory = config.menu.categories[0]?.id;

  return (
    <section id={config.menu.anchor} className="container-shell py-24">
      <div className="mb-9 max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5E695C]">{config.menu.eyebrow}</p>
        <h2 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-6xl">{config.menu.heading}</h2>
        <p className="mt-5 text-base leading-8 text-[#1E1B18]/72">{config.menu.body}</p>
      </div>
      <Tabs defaultValue={firstCategory} className="w-full">
        <TabsList aria-label={config.menu.heading}>
          {config.menu.categories.map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {config.menu.categories.map((category) => (
          <TabsContent key={category.id} value={category.id}>
            <div className="mb-6 flex items-center gap-3 text-[#1E1B18]/72">
              <Sparkles className="h-5 w-5 text-[#D4A373]" aria-hidden="true" />
              <p className="text-sm font-semibold">{category.description}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {config.menu.items
                .filter((item) => item.category === category.id)
                .map((item) => (
                  <PastryCard key={item.id} item={item} config={config} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
