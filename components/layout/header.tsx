
"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAppSelector, selectFavoritesCount } from "@/lib/store";

export function Header() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const favoritesCount = useAppSelector(selectFavoritesCount);
  const isDark = resolvedTheme === "dark";
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <ShoppingBag className="h-5 w-5 text-indigo-500 transition-transform group-hover:scale-110" />
          <span className="text-lg font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            ShopVault
          </span>
        </Link>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Favorites link */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" asChild aria-label="View favorites">
                <Link href="/" className="relative">
                  <Heart className="h-[18px] w-[18px]" />
                  {favoritesCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-1.5 -right-1.5 h-4 min-w-4 flex items-center justify-center p-0 text-[10px] leading-none"
                    >
                      {favoritesCount}
                    </Badge>
                  )}
                </Link>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Favorites ({favoritesCount})</p>
            </TooltipContent>
          </Tooltip>

          {/* Theme toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                {mounted ? (
                  isDark ? (
                    <Sun className="h-[18px] w-[18px]" />
                  ) : (
                    <Moon className="h-[18px] w-[18px]" />
                  )
                ) : (
                  <div className="h-[18px] w-[18px]" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </header>
  );
}
