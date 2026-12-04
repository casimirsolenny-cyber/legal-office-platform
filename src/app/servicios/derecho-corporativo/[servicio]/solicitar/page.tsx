
import { notFound } from "next/navigation";

import ConstitutionForm from "@/components/corporate/forms/ConstitutionForm";
import ModificationForm from "@/components/corporate/forms/ModificationForm";

export const instant = false;

interface PageProps {
  params: Promise<{
    servicio: string;
  }>;
}

export default async function ServiceRequestPage({
  params,
}: PageProps) {
  const { servicio } = await params;

  if (servicio === "constitucion-sociedades") {
    return <ConstitutionForm />;
  }

  if (servicio === "modificacion-estatutos") {
    return <ModificationForm />;
  }

  notFound();
}
