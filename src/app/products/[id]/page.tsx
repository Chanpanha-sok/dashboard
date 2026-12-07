
import ProductDetailDisplayComponent from "@/components/products/detail/ProductDetailDisplayComponent";
import ProductDetailUseSWRComponent from "@/components/products/detail/ProductDetailUseSWRComponent";
import { getProductBaseUrl } from "@/lib/product-api";

const getSingleProduct = async (proId: number) => {
  const baseUrl = getProductBaseUrl();

  const response = await fetch(`${baseUrl}/products/${proId}`, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Failed to fetch product ${proId}`);
  }

  return response.json();
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;
  const singleProduct = await getSingleProduct(id);

  return (
    <ProductDetailDisplayComponent product={singleProduct} />

    // <ProductDetailUseSWRComponent proId={id}/>
  );
}
