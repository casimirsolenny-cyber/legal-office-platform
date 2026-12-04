import { notFound } from "next/navigation";

import { getFamilyService } from "@/data/family-services";
import FamilyServiceDetailPage from "@/components/family/FamilyServiceDetailPage";

export const instant = false;

interface PageProps {
  params: Promise<{
    servicio: string;
  }>;
}

export default async function FamilyServiceDetails({
  params,
}: PageProps) {
  const { servicio } = await params;

  const service = getFamilyService(servicio);

  if (!service) {
    notFound();
  }

  return <FamilyServiceDetailPage service={service} />;
}