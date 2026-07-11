import { MapPin, Phone, ShoppingBag } from "lucide-react";
import type { BakeryConfig } from "@/types/bakery";

export function MobileActionRibbon({ config }: { config: BakeryConfig }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#1E1B18]/10 bg-[#FAF8F5]/94 px-2 py-2 shadow-[0_-16px_40px_rgba(30,27,24,0.14)] backdrop-blur md:hidden"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={config.contact.googleMapsLink}
          className="flex min-h-14 flex-col items-center justify-center rounded-2xl bg-[#E6DFD3] text-center text-[11px] font-bold text-[#1E1B18]"
        >
          <MapPin className="mb-1 h-5 w-5" aria-hidden="true" />
          {config.mobileRibbon.directionsLabel}
        </a>
        <a
          href={`tel:${config.contact.phone}`}
          className="flex min-h-14 flex-col items-center justify-center rounded-2xl bg-[#E6DFD3] text-center text-[11px] font-bold text-[#1E1B18]"
        >
          <Phone className="mb-1 h-5 w-5" aria-hidden="true" />
          {config.mobileRibbon.callLabel}
        </a>
        <a
          href={`#${config.menu.anchor}`}
          className="flex min-h-14 flex-col items-center justify-center rounded-2xl bg-[#D4A373] text-center text-[11px] font-bold text-[#1E1B18]"
        >
          <ShoppingBag className="mb-1 h-5 w-5" aria-hidden="true" />
          {config.mobileRibbon.preorderLabel}
        </a>
      </div>
    </nav>
  );
}
