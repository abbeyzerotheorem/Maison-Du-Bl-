import { Croissant } from "lucide-react";
import type { BakeryConfig } from "@/types/bakery";
import { Button } from "@/components/ui/button";

export function SiteHeader({ config }: { config: BakeryConfig }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1E1B18]/10 bg-[#FAF8F5]/88 backdrop-blur-xl">
      <div className="container-shell flex min-h-20 items-center justify-between gap-5">
        <a href="#" className="flex min-h-12 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#D4A373] text-[#1E1B18]">
            <Croissant className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-serif text-2xl font-bold leading-none">{config.brand.name}</span>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-[#5E695C] sm:block">
              {config.brand.specialAttributes[0]}
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
          {config.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="min-h-12 rounded-full px-4 py-3 text-sm font-semibold text-[#1E1B18]/76 transition hover:bg-[#E6DFD3] hover:text-[#1E1B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <Button asChild variant="honey" className="hidden sm:inline-flex">
          <a href={config.hero.primaryCta.href}>{config.hero.primaryCta.label}</a>
        </Button>
      </div>
    </header>
  );
}
