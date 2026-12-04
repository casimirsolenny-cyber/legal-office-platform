
import { notFound } from "next/navigation";

import {
  getIntellectualPropertyService,
} from "@/data/intellectual-property-services";

import FamilyServiceDetailPage from "@/components/family/FamilyServiceDetailPage";

export const instant = false;

interface PageProps {
  params: Promise<{ servicio: string }>;
}

export default async function IntellectualPropertyServiceDetails({
  params,
}: PageProps) {
  const { servicio } = await params;

  const service = getIntellectualPropertyService(servicio);

  if (!service) {
    notFound();
  }

  return <FamilyServiceDetailPage service={service} />;
}
