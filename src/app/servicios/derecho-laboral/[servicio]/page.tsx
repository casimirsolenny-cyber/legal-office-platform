
import { notFound } from "next/navigation";

import { getLaborService } from "@/data/labor-services";
import FamilyServiceDetailPage from "@/components/family/FamilyServiceDetailPage";

export const instant = false;

interface PageProps {
  params: Promise<{
    servicio: string;
  }>;
}

export default async function DerechoLaboralDetails({
  params,
}: PageProps) {
  const { servicio } = await params;

  const service = getLaborService(servicio);

  if (!service) {
    notFound();
  }

  return <FamilyServiceDetailPage service={service} />;
}
