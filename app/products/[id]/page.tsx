import { ProductDetailContent } from "@/components/products/product-detail-content";
import { fetchProduct } from "@/lib/api";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await fetchProduct(Number(id));
    return {
      title: `${product.title} | ShopVault`,
      description: product.description,
    };
  } catch {
    return { title: "Product Not Found | ShopVault" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  let product = null;
  let error: string | null = null;

  try {
    product = await fetchProduct(Number(id));
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load product";
  }

  return <ProductDetailContent product={product} error={error} />;
}
