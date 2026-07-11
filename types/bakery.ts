export type InventoryStatus = "Available" | "Limited" | "Sold Out";

export type DietaryTag = "GF" | "VG" | "V" | "Nut-Free" | "Contains Nuts";

export type MenuCategory =
  | "artisan-breads"
  | "morning-pastries"
  | "sweet-patisserie"
  | "savory";

export type DayName =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface BrandMetadata {
  name: string;
  tagline: string;
  dressCode: string;
  specialAttributes: string[];
  seoTitle: string;
  seoDescription: string;
  priceRange: string;
}

export interface ContactLocation {
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  googleMapsLink: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  phone: string;
  phoneDisplay: string;
  email: string;
  parkingTips: string;
}

export interface OperatingHours {
  day: DayName;
  opens: string;
  closes: string;
  closed: boolean;
}

export interface HolidayWindow {
  label: string;
  startsAt: string;
  endsAt: string;
  note: string;
}

export interface MenuItem {
  id: string;
  title: string;
  description: string;
  ingredients: string;
  price: string;
  category: MenuCategory;
  inventoryStatus: InventoryStatus;
  nextBakeTime: string;
  dietaryTags: DietaryTag[];
  image: {
    src: string;
    alt: string;
  };
  upsellPrompt: string;
}

export interface PromotionalState {
  enabled: boolean;
  text: string;
  href: string;
}

export interface CategoryDefinition {
  id: MenuCategory;
  label: string;
  description: string;
}

export interface LinkLabel {
  label: string;
  href: string;
}

export interface BakeryConfig {
  brand: BrandMetadata;
  contact: ContactLocation;
  operatingHours: OperatingHours[];
  holidayWindows: HolidayWindow[];
  promotion: PromotionalState;
  navigation: LinkLabel[];
  hero: {
    eyebrow: string;
    headline: string;
    body: string;
    primaryCta: LinkLabel;
    secondaryCta: LinkLabel;
    image: {
      src: string;
      alt: string;
    };
  };
  mobileRibbon: {
    directionsLabel: string;
    callLabel: string;
    preorderLabel: string;
  };
  statusModule: {
    openLabel: string;
    closedLabel: string;
    heading: string;
    addressLabel: string;
    parkingLabel: string;
    routingLabel: string;
  };
  menu: {
    anchor: string;
    eyebrow: string;
    heading: string;
    body: string;
    categories: CategoryDefinition[];
    items: MenuItem[];
    inventoryLabels: Record<InventoryStatus, string>;
    trackerPrefix: string;
  };
  catering: {
    anchor: string;
    eyebrow: string;
    heading: string;
    body: string;
    image: {
      src: string;
      alt: string;
    };
    highlights: string[];
    formTitle: string;
    formSteps: {
      label: string;
      fields: string[];
    }[];
    nextLabel: string;
    backLabel: string;
    submitLabel: string;
  };
  ritual: {
    eyebrow: string;
    heading: string;
    body: string;
    points: {
      title: string;
      body: string;
    }[];
    image: {
      src: string;
      alt: string;
    };
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    reviews: {
      quote: string;
      author: string;
      detail: string;
    }[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  footer: {
    newsletterHeading: string;
    newsletterBody: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    copyright: string;
  };
}
