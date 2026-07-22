"use client";

import { Clock, MapPin, Navigation, ParkingCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getTodayHours, isBakeryOpen } from "@/lib/seo";
import type { BakeryConfig } from "@/types/bakery";

export function StatusModule({ config }: { config: BakeryConfig }) {
  const open = isBakeryOpen(config);
  const hours = getTodayHours(config);

  return (
    <section id="visit" className="container-shell -mt-12 relative z-20">
      <div className="luxury-shadow grid gap-6 rounded-2xl border border-[#1E1B18]/10 bg-[#FAF8F5] p-5 md:grid-cols-[1fr_1.1fr_auto] md:items-center md:p-7">
        <div>
          <Badge className={open ? "bg-[#5E695C] text-white" : "bg-[#E6DFD3] text-[#1E1B18]"}>
            <Clock className="mr-2 h-4 w-4" aria-hidden="true" />
            {open ? config.statusModule.openLabel : config.statusModule.closedLabel}
          </Badge>
          <h2 className="mt-4 font-serif text-3xl font-bold">{config.statusModule.heading}</h2>
          {hours ? (
            <p className="mt-2 text-sm font-semibold text-[#1E1B18]/70">
              {hours.day}: {hours.closed ? config.statusModule.closedLabel : `${hours.opens} - ${hours.closes}`}
            </p>
          ) : null}
        </div>
        <div className="grid gap-4 text-sm font-medium text-[#1E1B18]/76 sm:grid-cols-2">
          <p className="flex gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#5E695C]" aria-hidden="true" />
            <span>
              <strong className="block text-[#1E1B18]">{config.statusModule.addressLabel}</strong>
              {config.contact.streetAddress}, {config.contact.locality}
            </span>
          </p>
          <p className="flex gap-3">
            <ParkingCircle className="mt-1 h-5 w-5 shrink-0 text-[#5E695C]" aria-hidden="true" />
            <span>
              <strong className="block text-[#1E1B18]">{config.statusModule.parkingLabel}</strong>
              {config.contact.parkingTips}
            </span>
          </p>
        </div>
        <Button asChild variant="default" className="!text-white">
          <a href={config.contact.googleMapsLink} target="_blank" rel="noreferrer">
            <Navigation className="h-5 w-5" aria-hidden="true" />
            {config.statusModule.routingLabel}
          </a>
        </Button>
      </div>
    </section>
  );
}
