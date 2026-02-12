// ============================================================================
// Footer – simple centered copyright bar.
// ============================================================================

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto flex h-12 items-center justify-center px-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} ShopVault — Built with Next.js, shadcn/ui
          &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
