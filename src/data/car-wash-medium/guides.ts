
export type GuideCategory =
  | "Educación"
  | "Lavado"
  | "Protección"
  | "Pintura"
  | "Interior"
  | "Mantenimiento"
  | "Detailing";

export interface Guide {
  slug: string;
  number: string;
  title: string;
  description: string;
  category: GuideCategory;
  readTime: number;
  image: string;
  featured?: boolean;
}

export const guideCategories = [
  "Todas",
  "Lavado",
  "Protección",
  "Pintura",
  "Interior",
  "Mantenimiento",
  "Detailing",
] as const;

export const guides: Guide[] = [
  {
    slug: "myth-vs-truth-car-wash",
    number: "01",
    title: "Myth vs. Truth: Car Wash",
    description: "5 mitos y realidades sobre el lavado y el cuidado automotriz.",
    category: "Educación",
    readTime: 3,
    image: "/images/car-wash-medium/guides/myth-truth-car-worker.png",
    featured: true,
  },
  {
    slug: "ceramic-coating",
    number: "02",
    title: "¿Qué es el Ceramic Coating?",
    description: "Cómo funciona, qué protege y cuáles son sus beneficios.",
    category: "Protección",
    readTime: 4,
    image: "/images/car-wash-medium/guides/ceramic-coating-application.png",
  },
  {
    slug: "paint-protection-film",
    number: "03",
    title: "¿Qué es el PPF?",
    description: "Una guía rápida sobre la película protectora de pintura.",
    category: "Protección",
    readTime: 4,
    image: "/images/car-wash-medium/guides/ppf-installation.png",
  },
  {
    slug: "how-to-care-for-your-vehicle",
    number: "04",
    title: "Cómo cuidar tu vehículo",
    description: "Recomendaciones para conservar la limpieza, protección y apariencia de tu automóvil.",
    category: "Mantenimiento",
    readTime: 4,
    image: "/images/car-wash-medium/guides/vehicle-care-main.png",
  },
  {
    slug: "how-to-care-for-car-interior",
    number: "05",
    title: "Cómo cuidar el interior de tu vehículo",
    description: "Consejos para mantener cuero, plásticos y superficies en buen estado.",
    category: "Interior",
    readTime: 4,
    image: "/images/car-wash-medium/guides/interior-care-main.png",
  },
  {
    slug: "four-signs-your-paint-needs-attention",
    number: "06",
    title: "4 señales de que tu pintura necesita atención",
    description: "Swirls, oxidación, contaminación y pérdida de brillo.",
    category: "Pintura",
    readTime: 3,
    image: "/images/car-wash-medium/guides/paint-warning-main.png",
  },
  {
    slug: "how-to-dry-your-car",
    number: "07",
    title: "Cómo secar tu automóvil correctamente",
    description: "Técnicas y materiales para reducir marcas de agua y rayones.",
    category: "Lavado",
    readTime: 3,
    image: "/images/car-wash-medium/guides/car-drying-main.png",
  },
  {
    slug: "tire-cleaning-and-care",
    number: "08",
    title: "Limpieza y cuidado de las llantas",
    description: "Cómo eliminar suciedad y residuos de frenos correctamente.",
    category: "Mantenimiento",
    readTime: 3,
    image: "/images/car-wash-medium/guides/tire-care-main.png",
  },
  {
    slug: "why-water-spots-appear",
    number: "09",
    title: "¿Por qué aparecen manchas de agua?",
    description: "Qué las produce y cómo prevenir los depósitos minerales.",
    category: "Pintura",
    readTime: 3,
    image: "/images/car-wash-medium/guides/water-spots-main.png",
  },
  {
    slug: "what-happens-during-a-car-wash",
    number: "10",
    title: "¿Qué ocurre durante un lavado profesional?",
    description: "Conoce las etapas de un proceso de limpieza profesional.",
    category: "Lavado",
    readTime: 4,
    image: "/images/car-wash-medium/guides/car-wash-process-main.png",
  },
  {
    slug: "ceramic-coating-vs-ppf-vs-wax",
    number: "11",
    title: "Ceramic Coating, PPF o cera",
    description: "Diferencias entre tres alternativas de protección de pintura.",
    category: "Protección",
    readTime: 4,
    image: "/images/car-wash-medium/guides/protection-comparison-main.png",
  },
  {
    slug: "when-do-you-need-detailing",
    number: "12",
    title: "¿Cuándo necesitas un detailing?",
    description: "Qué incluye y cuándo puede ser conveniente.",
    category: "Detailing",
    readTime: 3,
    image: "/images/car-wash-medium/guides/detailing-signs-main.png",
  },
];
