
"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { memo } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";
import { formatPrice, formatDateShort, getDiscountedPrice } from "@/lib/utils";
import {
  useAppDispatch,
  useAppSelector,
  toggleFavorite,
  selectIsFavorite,
} from "@/lib/store";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = memo(function ProductCard({
  product,
}: ProductCardProps) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(product.id));
  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage
  );

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image wrapper */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Link href={`/products/${product.id}`} aria-label={`View ${product.title}`}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Favorite toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm hover:bg-background/90"
          onClick={() => dispatch(toggleFavorite(product.id))}
          aria-label={
            isFavorite ? "Remove from favorites" : "Add to favorites"
          }
        >
          <Heart
            className={
              isFavorite
                ? "h-4 w-4 fill-red-500 text-red-500 transition-colors"
                : "h-4 w-4 text-muted-foreground transition-colors hover:text-red-400"
            }
          />
        </Button>

        {/* Discount tag */}
        {product.discountPercentage > 10 && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white hover:bg-red-600 text-[10px]">
            -{Math.round(product.discountPercentage)}%
          </Badge>
        )}
      </div>

      {/* Details */}
      <CardContent className="p-3 space-y-1.5">
        <Link href={`/products/${product.id}`}>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
            {product.category}
          </p>
          <h3 className="text-sm font-semibold line-clamp-1 group-hover:text-indigo-500 transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-xs text-muted-foreground">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-base font-bold">
              {formatPrice(discountedPrice)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Added {formatDateShort(product.dateAdded)}
          </p>
        </Link>
      </CardContent>
    </Card>
  );
});
