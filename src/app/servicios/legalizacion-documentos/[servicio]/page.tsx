import { notFound } from "next/navigation";
import { getDocumentLegalizationService } from "@/data/document-legalization-services";
import FamilyServiceDetailPage from "@/components/family/FamilyServiceDetailPage";
export const instant = false;

interface PageProps {
  params: Promise<{
    servicio: string;
  }>;
}

export default async function DocumentLegalizationServiceDetails({
  params,
}: PageProps) {
  const { servicio } = await params;

  const service = getDocumentLegalizationService(servicio);

 if (!service) {
  return (
    <div style={{ padding: "50px" }}>
      <h1>Servicio no encontrado</h1>
      <p>Slug recibido: {servicio}</p>
      <p>
        Slugs disponibles:{" "}
        {JSON.stringify(
          [
            "legalizacion-documentos-notariales",
            "apostilla-de-documentos",
            "legalizacion-consular-documentos",
            "certificacion-autenticacion-documentos",
            "legalizacion-documentos-academicos",
            "legalizacion-documentos-comerciales-societarios",
            "documentos-para-uso-en-el-extranjero",
            "traduccion-y-formalizacion-documental",
          ],
          null,
          2
        )}
      </p>
    </div>
  );
}

  return (
  <FamilyServiceDetailPage
    service={service}
    areaName="Legalización de Documentos"
  />
);
}