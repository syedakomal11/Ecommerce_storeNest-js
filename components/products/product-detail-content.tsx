"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Heart,
  Star,
  Package,
  Tag,
  Calendar,
  TrendingDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Product } from "@/lib/types";
import { formatPrice, formatDate, getDiscountedPrice } from "@/lib/utils";
import {
  useAppDispatch,
  useAppSelector,
  toggleFavorite,
  selectIsFavorite,
} from "@/lib/store";
import { useHydrateFavorites } from "@/lib/hooks";
import { ErrorState } from "@/components/error-state";

interface Props {
  product: Product | null;
  error: string | null;
}

export function ProductDetailContent({ product, error }: Props) {
  const dispatch = useAppDispatch();
  useHydrateFavorites();

  const isFavorite = useAppSelector(
    product ? selectIsFavorite(product.id) : () => false
  );

  const [selectedImage, setSelectedImage] = useState(0);
  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <BackButton />
        <ErrorState message={error || "Product not found"} />
      </div>
    );
  }

  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage
  );
  const images =
    product.images?.length > 0 ? product.images : [product.thumbnail];

  return (
    <div className="container mx-auto px-4 py-8">
      <BackButton />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
        {/* ── Image gallery ────────────────────────────────────────────── */}
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="relative aspect-square">
              <Image
                src={images[selectedImage]}
                alt={product.title}
                fill
                sizes="(max-width:1024px) 100vw,50vw"
                className="object-cover"
                priority
              />
            </div>
          </Card>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative h-16 w-16 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx
                      ? "border-indigo-500 ring-2 ring-indigo-500/20"
                      : "border-border hover:border-indigo-300"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.title} – ${idx + 1}`}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Product info ─────────────────────────────────────────────── */}
        <div className="space-y-5">
          {/* Category & brand */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="uppercase text-[10px]">
              {product.category}
            </Badge>
            {product.brand && (
              <Badge variant="outline" className="text-[10px]">
                {product.brand}
              </Badge>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating.toFixed(1)}
            </span>
          </div>

          {/* Price */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold">
                {formatPrice(discountedPrice)}
              </span>
              {product.discountPercentage > 0 && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
            {product.discountPercentage > 0 && (
              <p className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                <TrendingDown className="h-4 w-4" />
                Save {Math.round(product.discountPercentage)}% (
                {formatPrice(product.price - discountedPrice)})
              </p>
            )}
          </div>

          <Separator />

          {/* Description */}
          <div className="space-y-1.5">
            <h2 className="text-base font-semibold">Description</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator />

          {/* Meta details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <MetaItem
              icon={<Package className="h-4 w-4" />}
              label="Stock"
              value={
                product.stock > 0
                  ? `${product.stock} available`
                  : "Out of stock"
              }
            />
            <MetaItem
              icon={<Tag className="h-4 w-4" />}
              label="Category"
              value={product.category}
            />
            <MetaItem
              icon={<Star className="h-4 w-4" />}
              label="Rating"
              value={`${product.rating} / 5`}
            />
            <MetaItem
              icon={<Calendar className="h-4 w-4" />}
              label="Date Added"
              value={formatDate(product.dateAdded)}
            />
          </div>

          <Separator />

          {/* Favorite action */}
          <Button
            onClick={() => dispatch(toggleFavorite(product.id))}
            variant={isFavorite ? "default" : "outline"}
            size="lg"
            className={`w-full gap-2 ${
              isFavorite
                ? "bg-red-500 hover:bg-red-600 text-white border-red-500"
                : ""
            }`}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
            {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Small helper components (private to this file) ─────────────────────────

function BackButton() {
  return (
    <Link href="/">
      <Button variant="ghost" className="gap-2 -ml-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Button>
    </Link>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-muted-foreground mt-0.5">{icon}</span>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium capitalize">{value}</p>
      </div>
    </div>
  );
}
