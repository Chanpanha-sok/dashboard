

import { NextResponse } from "next/server";
import { getProductBaseUrl } from "@/lib/product-api";

export async function GET() {
  const baseUrl = getProductBaseUrl();
  const response = await fetch(`${baseUrl}/products`, { cache: "no-store" });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: response.status }
    );
  }

  const product = await response.json();
  return NextResponse.json(product);
}