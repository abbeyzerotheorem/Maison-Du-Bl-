import type { BakeryConfig } from "@/types/bakery";

export const bakeryConfig = {
  brand: {
    name: "Maison Du Blé",
    tagline: "Hand-laminated pastries, naturally leavened bread, and bespoke cakes baked before the city wakes.",
    dressCode: "Aprons dusted in flour, counters set with linen, service paced with quiet precision.",
    specialAttributes: ["Stone-ground grains", "Long fermentation", "Small-batch butter", "Event atelier"],
    seoTitle: "Maison Du Blé | Artisan Bakery & Patisserie",
    seoDescription:
      "A warm luxury bakery template for artisan breads, morning pastries, bespoke cakes, catering inquiries, and daily pre-orders.",
    priceRange: "$$"
  },
  contact: {
    streetAddress: "18 Rue du Marché",
    locality: "Charleston",
    region: "SC",
    postalCode: "29401",
    country: "US",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=18+Rue+du+Marche+Charleston+SC+29401",
    coordinates: {
      latitude: 32.7765,
      longitude: -79.9311
    },
    phone: "+18435550186",
    phoneDisplay: "(843) 555-0186",
    email: "atelier@maisonduble.com",
    parkingTips: "Pull into the Market Street garage before 9 AM for the shortest walk; curbside pickup opens at 7:15 AM."
  },
  operatingHours: [
    { day: "Monday", opens: "07:00", closes: "15:00", closed: false },
    { day: "Tuesday", opens: "07:00", closes: "15:00", closed: false },
    { day: "Wednesday", opens: "07:00", closes: "15:00", closed: false },
    { day: "Thursday", opens: "07:00", closes: "17:00", closed: false },
    { day: "Friday", opens: "07:00", closes: "17:00", closed: false },
    { day: "Saturday", opens: "08:00", closes: "16:00", closed: false },
    { day: "Sunday", opens: "08:00", closes: "13:00", closed: false }
  ],
  holidayWindows: [
    {
      label: "Bastille Weekend Atelier",
      startsAt: "2026-07-13",
      endsAt: "2026-07-15",
      note: "Extended croissant counter and pre-booked celebration cake pickups only after noon."
    }
  ],
  promotion: {
    enabled: true,
    text: "Today only: peach kouign-amann returns at 10:30 AM with brown butter creme.",
    href: "#daily-counter"
  },
  navigation: [
    { label: "Today's Bake", href: "#daily-counter" },
    { label: "Custom Orders", href: "#custom-orders" },
    { label: "Our Ritual", href: "#ritual" },
    { label: "Visit", href: "#visit" }
  ],
  hero: {
    eyebrow: "Fresh from the stone deck",
    headline: "Crafted by Hand. Baked for the Soul.",
    body:
      "Morning loaves, glossy fruit tarts, and laminated pastries built with cultured butter, seasonal fruit, and a baker's patience.",
    primaryCta: { label: "View Today's Bake", href: "#daily-counter" },
    secondaryCta: { label: "Custom Orders", href: "#custom-orders" },
    image: {
      src: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=2200&q=85",
      alt: "Freshly scored sourdough loaves cooling on a bakery counter"
    }
  },
  mobileRibbon: {
    directionsLabel: "Get Directions",
    callLabel: "Call Bakery",
    preorderLabel: "Pre-Order Now"
  },
  statusModule: {
    openLabel: "Open now",
    closedLabel: "Closed now",
    heading: "Live bakery status",
    addressLabel: "Address",
    parkingLabel: "Parking tip",
    routingLabel: "Route with Google Maps"
  },
  menu: {
    anchor: "daily-counter",
    eyebrow: "The daily counter",
    heading: "Small batches, timed for the best bite.",
    body:
      "Every item below can be edited from one configuration file, including price, status, dietary tags, and the next bake time.",
    trackerPrefix: "Hot at",
    inventoryLabels: {
      Available: "Available",
      Limited: "Limited Quantity",
      "Sold Out": "Sold Out for Today"
    },
    categories: [
      { id: "artisan-breads", label: "Artisan Breads", description: "Naturally leavened, dark-crusted, deeply aromatic." },
      { id: "morning-pastries", label: "Morning Pastries", description: "Butter-rich layers for early regulars and coffee walks." },
      { id: "sweet-patisserie", label: "Sweet Patisserie", description: "Elegant tarts, choux, and plated-window finishes." },
      { id: "savory", label: "Savory", description: "Warm, flaky lunch counter pieces with market produce." }
    ],
    items: [
      {
        id: "country-sourdough",
        title: "Country Sourdough",
        description: "A crackling, caramelized crust with a custardy open crumb and a slow cultured finish.",
        ingredients: "Stone-ground wheat, rye levain, filtered water, sea salt",
        price: "$9",
        category: "artisan-breads",
        inventoryStatus: "Available",
        nextBakeTime: "08:30 AM",
        dietaryTags: ["VG", "Nut-Free"],
        image: {
          src: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=1200&q=85",
          alt: "Rustic sourdough bread with a crisp scored crust"
        },
        upsellPrompt: "Add cultured honey butter for the first slice at home."
      },
      {
        id: "olive-fougasse",
        title: "Olive Fougasse",
        description: "Leaf-shaped bread brushed with herb oil, folded with cured olives and lemon thyme.",
        ingredients: "Wheat flour, green olives, thyme, olive oil, sea salt",
        price: "$12",
        category: "artisan-breads",
        inventoryStatus: "Limited",
        nextBakeTime: "11:15 AM",
        dietaryTags: ["VG"],
        image: {
          src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=85",
          alt: "Golden artisan bread resting on parchment"
        },
        upsellPrompt: "Pair with fig preserve for an effortless cheese board."
      },
      {
        id: "almond-croissant",
        title: "Almond Croissant",
        description: "Double-baked croissant with toasted almond frangipane and a whisper of orange blossom.",
        ingredients: "Cultured butter, almond cream, orange blossom, powdered sugar",
        price: "$6.75",
        category: "morning-pastries",
        inventoryStatus: "Available",
        nextBakeTime: "09:00 AM",
        dietaryTags: ["Contains Nuts"],
        image: {
          src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85",
          alt: "Flaky almond croissants dusted with sugar"
        },
        upsellPrompt: "Make it a morning ritual with a cardamom latte."
      },
      {
        id: "peach-kouign-amann",
        title: "Peach Kouign-Amann",
        description: "Shattering caramelized layers filled with roasted summer peach and brown butter creme.",
        ingredients: "Breton dough, cultured butter, peach compote, raw sugar",
        price: "$7.50",
        category: "morning-pastries",
        inventoryStatus: "Limited",
        nextBakeTime: "10:30 AM",
        dietaryTags: ["V"],
        image: {
          src: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=1200&q=85",
          alt: "Golden laminated pastries arranged on a marble counter"
        },
        upsellPrompt: "Add a jar of vanilla peach jam while the fruit is in season."
      },
      {
        id: "pistachio-paris-brest",
        title: "Pistachio Paris-Brest",
        description: "Hazelnut choux ring piped with pistachio mousseline and praline crunch.",
        ingredients: "Choux pastry, pistachio cream, hazelnut praline, fleur de sel",
        price: "$11",
        category: "sweet-patisserie",
        inventoryStatus: "Available",
        nextBakeTime: "12:00 PM",
        dietaryTags: ["Contains Nuts"],
        image: {
          src: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=1200&q=85",
          alt: "Elegant patisserie display with fruit and cream desserts"
        },
        upsellPrompt: "Reserve two with espresso for an afternoon table."
      },
      {
        id: "lemon-verbena-tart",
        title: "Lemon Verbena Tart",
        description: "Silky citrus curd in a sable shell with torched meringue and garden verbena.",
        ingredients: "Sable pastry, lemon curd, egg white meringue, verbena",
        price: "$10",
        category: "sweet-patisserie",
        inventoryStatus: "Sold Out",
        nextBakeTime: "Tomorrow 09:45 AM",
        dietaryTags: ["V", "Nut-Free"],
        image: {
          src: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=1200&q=85",
          alt: "Bright lemon tart with glossy meringue"
        },
        upsellPrompt: "Ask the counter to hold one from tomorrow's first tray."
      },
      {
        id: "wild-mushroom-galette",
        title: "Wild Mushroom Galette",
        description: "Rough-puff pastry folded around roasted mushrooms, comte, and black pepper creme.",
        ingredients: "Butter pastry, wild mushrooms, comte, creme fraiche, herbs",
        price: "$8.50",
        category: "savory",
        inventoryStatus: "Available",
        nextBakeTime: "11:45 AM",
        dietaryTags: ["V"],
        image: {
          src: "https://images.unsplash.com/photo-1541599188778-cdc73298e8fd?auto=format&fit=crop&w=1200&q=85",
          alt: "Savory pastry with golden folded edges"
        },
        upsellPrompt: "Add a chilled sparkling tea for the lunch walk."
      },
      {
        id: "tomato-basil-tartine",
        title: "Tomato Basil Tartine",
        description: "Toasted miche with whipped ricotta, marinated tomatoes, basil oil, and aged balsamic.",
        ingredients: "Country miche, ricotta, heirloom tomato, basil, balsamic",
        price: "$13",
        category: "savory",
        inventoryStatus: "Limited",
        nextBakeTime: "01:00 PM",
        dietaryTags: ["V", "Nut-Free"],
        image: {
          src: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=1200&q=85",
          alt: "Open-faced artisan tartine with tomatoes and herbs"
        },
        upsellPrompt: "Finish with a salted chocolate sable from the jar."
      }
    ]
  },
  catering: {
    anchor: "custom-orders",
    eyebrow: "Custom cake and catering atelier",
    heading: "High-touch orders for weddings, launches, and table-long celebrations.",
    body:
      "Guide guests from inspiration to inquiry with a calm multi-step flow designed for premium event bookings and clear follow-up.",
    image: {
      src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1600&q=85",
      alt: "A luxury celebration cake finished with berries and cream"
    },
    highlights: ["Three-tier tasting cakes", "Breakfast pastry boards", "Corporate gifting towers"],
    formTitle: "Start an inquiry",
    nextLabel: "Continue",
    backLabel: "Back",
    submitLabel: "Request Availability",
    formSteps: [
      { label: "Occasion", fields: ["Event date", "Guest count", "Celebration type"] },
      { label: "Flavor", fields: ["Cake or pastry direction", "Dietary needs", "Favorite seasonal notes"] },
      { label: "Contact", fields: ["Name", "Email", "Phone"] }
    ]
  },
  ritual: {
    eyebrow: "The bakers' ritual",
    heading: "Slow fermentation, local grain, and hands that know when dough is ready.",
    body:
      "Maison Du Ble is built around patient technique: levains are fed before dawn, butter blocks are rolled cold, and fruit is chosen for fragrance before color.",
    image: {
      src: "https://images.unsplash.com/photo-1606851091851-e8c8c0fca5ba?auto=format&fit=crop&w=1600&q=85",
      alt: "A baker shaping dough by hand on a floured wooden table"
    },
    points: [
      {
        title: "Long-fermented loaves",
        body: "Twenty-four hour sourdough development creates deeper flavor, easier slicing, and a burnished crust."
      },
      {
        title: "Stone-ground relationships",
        body: "Regional millers provide fresh flour with character, letting each season show up in the crumb."
      },
      {
        title: "Atelier-level finishing",
        body: "Every tart, choux, and celebration cake is finished in small runs for sharp edges and vivid flavor."
      }
    ]
  },
  testimonials: {
    eyebrow: "Morning atmosphere",
    heading: "Regulars come for the first tray and stay for the feeling.",
    reviews: [
      {
        quote: "The croissants taste like someone respected every minute of the morning.",
        author: "Evelyn M.",
        detail: "Weekend pastry box regular"
      },
      {
        quote: "Our wedding cake looked architectural and still tasted like butter, berries, and joy.",
        author: "Marcus R.",
        detail: "Custom cake client"
      },
      {
        quote: "I check the bake times before school drop-off. The sourdough is worth rerouting my day.",
        author: "Priya S.",
        detail: "Neighborhood bread subscriber"
      }
    ]
  },
  faq: {
    eyebrow: "Good to know",
    heading: "Pre-order windows, allergies, and pickup terms made clear.",
    items: [
      {
        question: "When should guests place a morning pre-order?",
        answer:
          "Same-day pastry pre-orders open at 6:30 AM and close when the final batch sells through. Large bread orders are best placed by 3 PM the day before pickup."
      },
      {
        question: "Can the bakery guarantee allergen-free items?",
        answer:
          "The team offers clear dietary tags, but the kitchen handles wheat, dairy, eggs, and nuts daily. Severe allergy requests should be reviewed directly before ordering."
      },
      {
        question: "What is the custom cake cancellation policy?",
        answer:
          "Bespoke cakes require a deposit after consultation. Date changes are accepted when the production calendar allows; cancellations within seven days may retain the ingredient and design deposit."
      },
      {
        question: "Do catering trays include setup?",
        answer:
          "Pickup trays are boxed with flavor cards. White-glove delivery and table styling can be quoted for weddings, launches, and private breakfasts."
      }
    ]
  },
  footer: {
    newsletterHeading: "Weekend specials, before they sell out.",
    newsletterBody: "A short Friday note with the best fruit, the earliest bake times, and preorder-only boxes.",
    newsletterPlaceholder: "Email address",
    newsletterButton: "Join the list",
    copyright: "Maison Du Blé. All rights reserved."
  }
} satisfies BakeryConfig;
