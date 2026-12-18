export const researchTabs = [
  "All",
  "Lithium Ion Battery",
  "Solid State Battery",
  "Magnetic Materials",
  "Super Capacitors",
  "Advanced Materials",
];

export interface ResearchCard {
  id: number;
  title: string;
  category: string;
  image: string;
  href: string;
  description?: string;
  /* Aerospace-specific premium card fields */
  isPremiumCard?: boolean;
  badgeLabel?: string;
  badgeIcon?: string;
  subtitle?: string;
  bodyText?: string;
  ctaLabel?: string;
}

export const researchCards: ResearchCard[] = [
  {
    id: 4,
    title: "Supercapacitors",
    category: "Super Capacitors",
    image: "/images/supercapacitors.png",
    href: "/research/supercapacitors/",
    description: "Next-generation energy storage designed to maximize power delivery and accelerate charge times.",
  },
  {
    id: 2,
    title: "Solid State Battery",
    category: "Solid State Battery",
    image: "/images/solid-state-batteries.png",
    href: "/research/solid-state/",
    description: "Discovering solid state electrolytes for safe and high energy perfomance.",
  },
  {
    id: 1,
    title: "Lithium Ion Battery",
    category: "Lithium Ion Battery",
    image: "/images/lithium-ion-battery.png",
    href: "/research/lithium-ion/",
    description: "AI-driven discovery framework for next-generation lithium-ion battery materials.",
  },
  {
    id: 6,
    title: "Solar Cells",
    category: "Solar Cells",
    image: "/images/solar-cells.png",
    href: "/research/solar-cells/",
    description: "Next-generation photovoltaic devices designed to maximize light absorption and boost conversion efficiency.",
  },
  {
    id: 3,
    title: "Magnetic Materials",
    category: "Magnetic Materials",
    image: "/images/magnetic-hyperthermia.png",
    href: "/research/magnetic-hyperthermia/",
    description: "Designing and analyzing functional magnetic materials using AI and simulation for targeted, efficient applications.",
  },
  {
    id: 5,
    title: "Aerospace Materials",
    category: "Advanced Materials",
    image: "/images/aerospace-turbine.png",
    href: "/research/advanced-materials/",
    description: "AI-driven discovery of novel material architectures.",
    /* Premium card config */
    isPremiumCard: true,
    badgeLabel: "ADVANCED MATERIALS",
    badgeIcon: "Atom",
    subtitle: "AI-Driven Discovery of Next-Generation Materials",
    bodyText: "Engineering novel aerospace materials for extreme performance using AI.",
    ctaLabel: "Learn More",
  },
];

export const researchStats = [
  { value: 25, suffix: "+", label: "Active Projects" },
  { value: 60, suffix: "+", label: "Research Papers" },
  { value: 15, suffix: "+", label: "Collaborators" },
  { value: 8, suffix: "", label: "Years of Impact" },
];

export const computationalFeatures = [
  "GPU-accelerated workflows",
  "Nvidia A100, H200 GPU-accelerated workflows",
];
