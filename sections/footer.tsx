import { Mail, MapPin, Phone } from "lucide-react";
import type { BakeryConfig } from "@/types/bakery";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer({ config }: { config: BakeryConfig }) {
  return (
    <footer className="bg-[#1E1B18] pb-28 pt-16 text-[#FAF8F5] md:pb-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-serif text-4xl font-bold">{config.brand.name}</h2>
          <p className="mt-4 max-w-xl leading-8 text-[#FAF8F5]/72">{config.brand.tagline}</p>
          <div className="mt-8 grid gap-3 text-sm font-semibold text-[#FAF8F5]/82">
            <a href={config.contact.googleMapsLink} className="flex min-h-12 items-center gap-3 rounded-xl hover:text-[#D4A373]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              {config.contact.streetAddress}, {config.contact.locality}
            </a>
            <a href={`tel:${config.contact.phone}`} className="flex min-h-12 items-center gap-3 rounded-xl hover:text-[#D4A373]">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {config.contact.phoneDisplay}
            </a>
            <a href={`mailto:${config.contact.email}`} className="flex min-h-12 items-center gap-3 rounded-xl hover:text-[#D4A373]">
              <Mail className="h-5 w-5" aria-hidden="true" />
              {config.contact.email}
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-white/12 bg-white/8 p-6">
          <h3 className="font-serif text-3xl font-bold">{config.footer.newsletterHeading}</h3>
          <p className="mt-3 text-sm leading-7 text-[#FAF8F5]/72">{config.footer.newsletterBody}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Input placeholder={config.footer.newsletterPlaceholder} aria-label={config.footer.newsletterPlaceholder} className="bg-[#FAF8F5]" />
            <Button variant="honey">{config.footer.newsletterButton}</Button>
          </div>
        </div>
      </div>
      <div className="container-shell mt-12 border-t border-white/12 pt-6 text-sm font-semibold text-[#FAF8F5]/58">
        {new Date().getFullYear()} {config.footer.copyright}
      </div>
    </footer>
  );
}
