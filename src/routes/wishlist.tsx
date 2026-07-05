import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, X } from "lucide-react";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Pacific Dust" }, { name: "description", content: "Pieces you're considering, kept quietly." }]}),
  component: Wishlist,
});

function Wishlist() {
  const items = products.slice(0,4);
  return (
    <main className="pt-40 px-6 md:px-10 min-h-screen">
      <div className="grid md:grid-cols-2 gap-8 items-end pb-16 border-b border-line">
        <div>
          <p className="eyebrow">Held for later · {items.length}</p>
          <h1 className="font-display text-6xl md:text-9xl mt-6">Wishlist.</h1>
        </div>
        <p className="text-ink-muted md:justify-self-end max-w-sm">A quiet holding room. Pieces are saved to your account and appear here across devices.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-x-8 gap-y-12 mt-16">
        {items.map(p => (
          <div key={p.slug} className="grid grid-cols-[160px_1fr] md:grid-cols-[220px_1fr] gap-6 py-6 border-b border-line group">
            <Link to="/product/$slug" params={{slug:p.slug}}><img src={p.img} alt={p.alt} className="w-full aspect-[4/5] object-cover bg-surface"/></Link>
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex justify-between">
                  <p className="eyebrow">{p.category}</p>
                  <button aria-label="Remove" className="text-ink-muted hover:text-ink"><X className="size-4"/></button>
                </div>
                <Link to="/product/$slug" params={{slug:p.slug}}><h3 className="font-display text-3xl mt-3">{p.name}</h3></Link>
                <p className="text-xs text-ink-muted mt-2">{p.colors.join(" · ")}</p>
                <p className="text-sm tabular-nums mt-4">€{p.price}</p>
              </div>
              <div className="flex gap-3 mt-6">
                <button className="btn-ink !py-3 !px-5">Add to bag</button>
                <button className="btn-ghost !py-3 !px-5">Move all →</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="py-32 text-center">
          <Heart className="size-6 mx-auto text-ink-muted" strokeWidth={1.25}/>
          <p className="font-display text-3xl mt-6">Nothing saved yet.</p>
          <Link to="/shop" className="btn-ink mt-8">Discover the collection</Link>
        </div>
      )}
    </main>
  );
}
