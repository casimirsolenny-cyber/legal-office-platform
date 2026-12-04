
import { notFound } from "next/navigation";

import { getCivilService } from "@/data/civil-services";
import FamilyServiceDetailPage from "@/components/family/FamilyServiceDetailPage";

export const instant = false;

interface PageProps {
  params: Promise<{
    servicio: string;
  }>;
}

export default async function DerechoCivilDetails({
  params,
}: PageProps) {
  const { servicio } = await params;

  const service = getCivilService(servicio);

  if (!service) {
    notFound();
  }

  return <FamilyServiceDetailPage service={service} />;
}
