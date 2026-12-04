
export type GalleryCategory =
  | "Exterior"
  | "Interior"
  | "Detallado"
  | "Protección";

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: GalleryCategory;
  alt: string;
  size: "normal" | "wide" | "tall";
}

export const galleryCategories = [
  "Todas",
  "Exterior",
  "Interior",
  "Detallado",
  "Protección",
] as const;

export const galleryImages: GalleryImage[] = [
  {
    id: "car-wash-process-main",
    src: "/images/car-wash-medium/guides/car-wash-process-main.png",
    title: "El proceso de lavado",
    category: "Exterior",
    alt: "Proceso profesional de lavado de vehículos",
    size: "wide",
  },
  {
    id: "car-wash-process-detail",
    src: "/images/car-wash-medium/guides/car-wash-process-detail.png",
    title: "Cada detalle importa",
    category: "Exterior",
    alt: "Detalle del proceso de lavado",
    size: "normal",
  },
  {
    id: "car-drying-main",
    src: "/images/car-wash-medium/guides/car-drying-main.png",
    title: "Un acabado perfecto",
    category: "Exterior",
    alt: "Secado de la carrocería después del lavado",
    size: "normal",
  },
  {
    id: "car-drying-detail",
    src: "/images/car-wash-medium/guides/car-drying-detail.png",
    title: "Los toques finales",
    category: "Exterior",
    alt: "Detalle del secado del vehículo",
    size: "tall",
  },
  {
    id: "tire-care-main",
    src: "/images/car-wash-medium/guides/tire-care-main.png",
    title: "Cuidado completo de las ruedas",
    category: "Exterior",
    alt: "Cuidado y limpieza de neumáticos",
    size: "normal",
  },
  {
    id: "tire-care-detail",
    src: "/images/car-wash-medium/guides/tire-care-detail.png",
    title: "Detallado de ruedas",
    category: "Detallado",
    alt: "Detalle del cuidado de las ruedas",
    size: "normal",
  },
  {
    id: "water-spots-main",
    src: "/images/car-wash-medium/guides/water-spots-main.png",
    title: "Cuidado de la pintura",
    category: "Exterior",
    alt: "Superficie de pintura con marcas de agua",
    size: "wide",
  },
  {
    id: "water-spots-detail",
    src: "/images/car-wash-medium/guides/water-spots-detail.png",
    title: "Restauración de superficies",
    category: "Detallado",
    alt: "Detalle de tratamiento de marcas de agua",
    size: "normal",
  },
  {
    id: "interior-care-main",
    src: "/images/car-wash-medium/guides/interior-care-main.png",
    title: "Perfección en cada interior",
    category: "Interior",
    alt: "Cuidado y limpieza del interior del vehículo",
    size: "tall",
  },
  {
    id: "interior-care-detail",
    src: "/images/car-wash-medium/guides/interior-care-detail.png",
    title: "Cuidamos cada detalle",
    category: "Interior",
    alt: "Detalle de limpieza interior",
    size: "normal",
  },
  {
    id: "detailing-signs-main",
    src: "/images/car-wash-medium/guides/detailing-signs-main.png",
    title: "Detallado profesional",
    category: "Detallado",
    alt: "Trabajo de detallado automotriz",
    size: "wide",
  },
  {
    id: "detailing-signs-detail",
    src: "/images/car-wash-medium/guides/detailing-signs-detail.png",
    title: "Trabajo de precisión",
    category: "Detallado",
    alt: "Detalle de un trabajo de detallado automotriz",
    size: "normal",
  },
  {
    id: "ceramic-coating-application",
    src: "/images/car-wash-medium/guides/ceramic-coating-application.png",
    title: "Recubrimiento cerámico",
    category: "Protección",
    alt: "Aplicación de protección cerámica",
    size: "tall",
  },
  {
    id: "ceramic-coating-water-beading",
    src: "/images/car-wash-medium/guides/ceramic-coating-water-beading.png",
    title: "Efecto repelente al agua",
    category: "Protección",
    alt: "Efecto repelente al agua del recubrimiento cerámico",
    size: "normal",
  },
  {
    id: "ppf-installation",
    src: "/images/car-wash-medium/guides/ppf-installation.png",
    title: "Película protectora de pintura",
    category: "Protección",
    alt: "Instalación de película protectora PPF",
    size: "wide",
  },
  {
    id: "ppf-transparent-film",
    src: "/images/car-wash-medium/guides/ppf-transparent-film.png",
    title: "Protección invisible",
    category: "Protección",
    alt: "Película transparente de protección de pintura",
    size: "normal",
  },
  {
    id: "protection-comparison-main",
    src: "/images/car-wash-medium/guides/protection-comparison-main.png",
    title: "Soluciones de protección",
    category: "Protección",
    alt: "Comparación de soluciones de protección automotriz",
    size: "normal",
  },
  {
    id: "protection-comparison-detail",
    src: "/images/car-wash-medium/guides/protection-comparison-detail.png",
    title: "Cómo elegir la protección adecuada",
    category: "Protección",
    alt: "Detalle de soluciones de protección de pintura",
    size: "tall",
  },
  {
    id: "paint-warning-main",
    src: "/images/car-wash-medium/guides/paint-warning-main.png",
    title: "Cuidado de la pintura",
    category: "Detallado",
    alt: "Cuidado de la pintura del vehículo",
    size: "wide",
  },
  {
    id: "paint-warning-detail",
    src: "/images/car-wash-medium/guides/paint-warning-detail.png",
    title: "Inspección de pintura",
    category: "Detallado",
    alt: "Detalle de inspección de pintura",
    size: "normal",
  },
  {
    id: "vehicle-care-main",
    src: "/images/car-wash-medium/guides/vehicle-care-main.png",
    title: "Cuidado integral del vehículo",
    category: "Exterior",
    alt: "Cuidado general del vehículo",
    size: "tall",
  },
  {
    id: "vehicle-care-detail",
    src: "/images/car-wash-medium/guides/vehicle-care-detail.png",
    title: "Atención en cada detalle",
    category: "Detallado",
    alt: "Detalle del cuidado automotriz",
    size: "normal",
  },
  {
    id: "myth-truth-car-worker",
    src: "/images/car-wash-medium/guides/myth-truth-car-worker.png",
    title: "El equipo detrás del trabajo",
    category: "Detallado",
    alt: "Profesional trabajando en el cuidado de un automóvil",
    size: "wide",
  },
  {
    id: "myth-truth-foam-detail",
    src: "/images/car-wash-medium/guides/myth-truth-foam-detail.png",
    title: "La ciencia de un acabado impecable",
    category: "Exterior",
    alt: "Detalle de espuma durante el lavado",
    size: "normal",
  },
];
