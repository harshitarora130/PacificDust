import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/catalog";

export function ProductCard({ product, aspect = "portrait" }: { product: Product; aspect?: "portrait" | "tall" }) {
  return (
    <div className="group">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block product-hover relative bg-surface">
        <div className={aspect === "tall" ? "aspect-[3/4.4]" : "aspect-[4/5]"}>
          <img src={product.img} alt={product.alt} className="w-full h-full object-cover" loading="lazy" />
        </div>
        <button aria-label="Save"
          className="absolute top-3 right-3 size-9 grid place-items-center rounded-full bg-background/70 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-background">
          <Heart className="size-4" strokeWidth={1.25} />
        </button>
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          <div className="bg-background/85 backdrop-blur px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase text-center rounded-sm">
            Quick add
          </div>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">{product.category}</p>
          <h3 className="font-display text-lg mt-1.5 truncate">{product.name}</h3>
          <p className="text-xs text-ink-muted mt-1">{product.colors.join(" · ")}</p>
        </div>
        <div className="text-sm tabular-nums shrink-0">€{product.price}</div>
      </div>
    </div>
  );
}
