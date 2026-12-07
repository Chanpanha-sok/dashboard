
import { NextRequest, NextResponse } from "next/server";
import { getProductBaseUrl } from "@/lib/product-api";

export async function GET(
  _req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: number | string }>;
  }
) {
  const { id } = await params;
  const baseUrl = getProductBaseUrl();
  const response = await fetch(`${baseUrl}/products/${id}`, { cache: "no-store" });

  if (!response.ok) {
    return NextResponse.json(
      { error: `Product ${id} not found` },
      { status: response.status }
    );
  }

  const product = await response.json();
  return NextResponse.json(product);
}