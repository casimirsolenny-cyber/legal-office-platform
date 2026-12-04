
import { notFound } from "next/navigation";

import { getCorporateService } from "@/data/corporate-services";
import CorporateServiceDetailPage from "@/components/corporate/CorporateServiceDetailPage";

export const instant = false;

interface PageProps {
  params: Promise<{
    servicio: string;
  }>;
}

export default async function CorporateServiceDetails({
  params,
}: PageProps) {
  const { servicio } = await params;

  const service = getCorporateService(servicio);

  if (!service) {
    notFound();
  }

  return <CorporateServiceDetailPage service={service} />;
}
