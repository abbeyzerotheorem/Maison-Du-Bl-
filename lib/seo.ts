import type { BakeryConfig } from "@/types/bakery";

export function buildBakeryJsonLd(config: BakeryConfig) {
  const address = {
    "@type": "PostalAddress",
    streetAddress: config.contact.streetAddress,
    addressLocality: config.contact.locality,
    addressRegion: config.contact.region,
    postalCode: config.contact.postalCode,
    addressCountry: config.contact.country
  };

  const openingHoursSpecification = config.operatingHours
    .filter((hours) => !hours.closed)
    .map((hours) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${hours.day}`,
      opens: hours.opens,
      closes: hours.closes
    }));

  return {
    "@context": "https://schema.org",
    "@type": ["Bakery", "FoodEstablishment"],
    name: config.brand.name,
    description: config.brand.seoDescription,
    slogan: config.brand.tagline,
    image: config.hero.image.src,
    priceRange: config.brand.priceRange,
    telephone: config.contact.phone,
    email: config.contact.email,
    address,
    geo: {
      "@type": "GeoCoordinates",
      latitude: config.contact.coordinates.latitude,
      longitude: config.contact.coordinates.longitude
    },
    hasMap: config.contact.googleMapsLink,
    openingHoursSpecification,
    servesCuisine: ["French bakery", "Patisserie", "Artisan bread"],
    menu: `#${config.menu.anchor}`,
    acceptsReservations: true,
    makesOffer: config.menu.items.map((item) => ({
      "@type": "Offer",
      name: item.title,
      price: item.price,
      availability: item.inventoryStatus === "Sold Out" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      itemOffered: {
        "@type": "MenuItem",
        name: item.title,
        description: item.description,
        suitableForDiet: item.dietaryTags
      }
    }))
  };
}

export function getTodayHours(config: BakeryConfig, date = new Date()) {
  const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
  return config.operatingHours.find((hours) => hours.day === dayName);
}

export function isBakeryOpen(config: BakeryConfig, date = new Date()) {
  const hours = getTodayHours(config, date);

  if (!hours || hours.closed) {
    return false;
  }

  const [openHour, openMinute] = hours.opens.split(":").map(Number);
  const [closeHour, closeMinute] = hours.closes.split(":").map(Number);
  const open = new Date(date);
  const close = new Date(date);

  open.setHours(openHour, openMinute, 0, 0);
  close.setHours(closeHour, closeMinute, 0, 0);

  return date >= open && date <= close;
}
