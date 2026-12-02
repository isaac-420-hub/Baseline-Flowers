import type { Metadata } from "next";
import {
  PRODUCTS,
  getProductById,
  getRelatedProducts,
  type Product,
} from "@/data/products";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import ProductNotFound from "@/components/product/ProductNotFound";

type Props = { params: Promise<{ id: string }> };

// This page depends on dynamic `params` and must be rendered at request time.
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Product Not Found — Baseline Flowers" };
  }
  return {
    title: `${product.name} — Baseline Flowers`,
    description: product.description,
    openGraph: {
      title: `${product.name} — Baseline Flowers`,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) return <ProductNotFound />;

  let related: Product[] = getRelatedProducts(id, 3);
  if (related.length < 3) {
    const extra = PRODUCTS.filter(
      (p) => p.id !== id && !related.some((r) => r.id === p.id)
    ).slice(0, 3 - related.length);
    related = [...related, ...extra];
  }

  return <ProductDetailClient product={product} related={related} />;
}