
import { notFound } from "next/navigation";

import {
  carWashServices,
  getServiceBySlug,
} from "@/data/car-wash-medium/services";

import ServiceDetail from "@/components/templates/car-wash-medium/ServiceDetail";
import "@/styles/car-wash-services.css";
interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return carWashServices.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServicePage({
  params,
}: ServicePageProps) {
  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetail service={service} />;
}
