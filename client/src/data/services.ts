export interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
  categories: {
    name: string;
    items: string[];
  }[];
  features?: {
    title: string;
    description: string;
  };
  badges?: {
    text: string;
    className: string;
    icon?: string;
  }[];
}

export const services: Service[] = [
  {
    title: "Event Management",
    description: "Full-service event planning with end-to-end execution. From conceptualization to cleanup, we handle every detail to ensure your event is flawless and memorable.",
    icon: "calendar",
    color: "#F4A261",
    categories: [
      {
        name: "Wedding Events",
        items: ["Weddings", "Receptions", "Sangeet & Mehndi", "Anniversary celebrations"]
      },
      {
        name: "Corporate & Others",
        items: ["Corporate events", "Concerts & shows", "Birthday parties", "Exhibitions"]
      }
    ],
    features: {
      title: "Complete Production Services",
      description: "Décor, logistics, artist management, stage setup, sound systems, and professional lighting."
    }
  },
  {
    title: "Signature Catering",
    description: "Authentic Rajasthani cuisine crafted by specialist chefs, alongside multi-cuisine options. Vegetarian, non-vegetarian, and Jain-friendly preparations available.",
    icon: "utensils",
    color: "#228B22",
    categories: [
      {
        name: "Rajasthani Specialties",
        items: ["Dal-baati-churma", "Gatte ki sabzi", "Ker sangri", "Laal maas/Soya laal maas"]
      },
      {
        name: "Multi-Cuisine Options",
        items: ["North Indian", "South Indian", "Continental", "Live counters & desserts"]
      }
    ],
    badges: [
      {
        text: "Vegetarian",
        className: "bg-green-100 text-green-800",
        icon: "🟢"
      },
      {
        text: "Non-Vegetarian",
        className: "bg-red-100 text-red-800",
        icon: "🔴"
      },
      {
        text: "Jain-Friendly",
        className: "bg-orange-100 text-orange-800",
        icon: "🟠"
      },
      {
        text: "🌶️ Spicy",
        className: "bg-red-200 text-red-900"
      }
    ]
  }
];
