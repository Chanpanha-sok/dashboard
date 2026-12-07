'use client';

import { useRouter } from "next/navigation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import ProductDetailUseSWRComponent from "@/components/products/detail/ProductDetailUseSWRComponent";

export default function ModalProductDialog({ id }: { id: number }) {
  const router = useRouter();

  return (
    <Dialog
      open
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          router.back();
        }
      }}
    >
      <DialogContent className="sm:max-w-sm">
        <ProductDetailUseSWRComponent proId={id} />
      </DialogContent>
    </Dialog>
  );
}
