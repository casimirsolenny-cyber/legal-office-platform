
import { notFound } from "next/navigation";

import UniversalNavbar from "@/components/shared/UniversalNavbar";
import MediumFooter from "@/components/templates/car-wash-medium/MediumFooter";
import GuideArticle from "@/components/templates/car-wash-medium/guides/GuideArticle";

import { guides } from "@/data/car-wash-medium/guides";
import { guideArticles } from "@/data/car-wash-medium/guideArticles";

import "@/components/shared/shared.css";
import "@/styles/car-wash-medium.css";
import "@/styles/car-wash-guides.css";

import {
  Plus_Jakarta_Sans,
  DM_Sans,
  Barlow_Condensed,
} from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
});

const navigationLinks = [
  { label: "Inicio", href: "/templates/car-wash-medium" },
  { label: "Servicios", href: "/templates/car-wash-medium#servicios" },
  { label: "Guías", href: "/templates/car-wash-medium/guides" },
  { label: "Galería", href: "/templates/car-wash-medium/gallery" },
  { label: "Contacto", href: "/templates/car-wash-medium#contacto" },
];

export function generateStaticParams() {
  return guideArticles.map((article) => ({
    slug: article.slug,
  }));
}

interface GuidePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function GuidePage({
  params,
}: GuidePageProps) {
  const { slug } = await params;

  const article = guideArticles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    notFound();
  }

  const guide = guides.find(
    (item) => item.slug === slug
  );

  return (
    <div
      className={`car-wash-medium aqua-guides-page ${plusJakarta.variable} ${dmSans.variable} ${barlowCondensed.variable}`}
    >
      <UniversalNavbar
        brand="AQUA"
        subtitle="CAR WASH"
        links={navigationLinks}
      />

      <GuideArticle article={article} />

      <MediumFooter />
    </div>
  );
}
