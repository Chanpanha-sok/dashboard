import ModalProductDialog from "./ModalProductDialog";

export default async function ModalProduct({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  return <ModalProductDialog id={id} />;
}
