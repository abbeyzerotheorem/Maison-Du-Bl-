import type { BakeryConfig } from "@/types/bakery";

export function AnnouncementBanner({ config }: { config: BakeryConfig }) {
  if (!config.promotion.enabled) {
    return null;
  }

  return (
    <a
      href={config.promotion.href}
      className="block bg-[#1E1B18] px-4 py-3 text-center text-sm font-semibold text-[#FAF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A373]"
    >
      {config.promotion.text}
    </a>
  );
}
