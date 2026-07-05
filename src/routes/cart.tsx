import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, X, Truck } from "lucide-react";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Bag — Pacific Dust" }, { name: "description", content: "Your Pacific Dust shopping bag." }]}),
  component: Cart,
});

function Cart() {
  const items = products.slice(0,2);
  const subtotal = items.reduce((s,p) => s + p.price, 0);
  const shipping = subtotal > 300 ? 0 : 25;
  const progress = Math.min(100, (subtotal / 300) * 100);

  return (
    <main className="pt-32 px-6 md:px-10">
      <div className="flex items-baseline justify-between border-b border-line pb-8">
        <h1 className="font-display text-5xl md:text-8xl">Your bag<span className="text-ink-muted italic font-light"> — {items.length}</span></h1>
        <Link to="/shop" className="link-underline text-xs tracking-[0.18em] uppercase">Continue shopping →</Link>
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-16 mt-16">
        {/* Items */}
        <div className="divide-y divide-line">
          {items.map(p => (
            <div key={p.slug} className="grid grid-cols-[140px_1fr_auto] gap-6 py-8 items-start">
              <img src={p.img} alt={p.alt} className="w-full aspect-[4/5] object-cover bg-surface"/>
              <div>
                <p className="eyebrow">{p.category}</p>
                <p className="font-display text-2xl mt-2">{p.name}</p>
                <p className="text-xs text-ink-muted mt-1">Size M · {p.colors[0]}</p>
                <div className="mt-6 flex items-center gap-2 border border-line rounded-full w-fit">
                  <button className="size-9 grid place-items-center"><Minus className="size-3"/></button>
                  <span className="w-6 text-center text-sm">1</span>
                  <button className="size-9 grid place-items-center"><Plus className="size-3"/></button>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm tabular-nums">€{p.price}</div>
                <button className="mt-6 text-ink-muted hover:text-ink"><X className="size-4"/></button>
              </div>
            </div>
          ))}
        </div>

        {/* Sticky summary */}
        <aside className="lg:sticky lg:top-32 lg:self-start bg-surface p-8 rounded-sm shadow-soft">
          <p className="eyebrow">Summary</p>

          {/* Shipping progress */}
          <div className="mt-6">
            <p className="text-xs flex items-center gap-2 text-ink-muted"><Truck className="size-3.5"/> {shipping === 0 ? "Complimentary shipping unlocked" : `€${300 - subtotal} to free shipping`}</p>
            <div className="mt-3 h-px bg-line relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 bg-ink transition-all" style={{width: `${progress}%`}}/>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-ink-muted">Subtotal</span><span className="tabular-nums">€{subtotal}</span></div>
            <div className="flex justify-between"><span className="text-ink-muted">Shipping</span><span className="tabular-nums">{shipping === 0 ? "Free" : `€${shipping}`}</span></div>
            <div className="flex justify-between"><span className="text-ink-muted">VAT</span><span className="tabular-nums">Included</span></div>
          </div>

          <div className="mt-6 pt-6 border-t border-line flex justify-between font-display text-2xl">
            <span>Total</span><span className="tabular-nums">€{subtotal + shipping}</span>
          </div>

          {/* Coupon */}
          <div className="mt-8">
            <label className="eyebrow">Discount</label>
            <div className="mt-3 flex border-b border-line">
              <input placeholder="Code" className="flex-1 bg-transparent py-2 outline-none text-sm"/>
              <button className="text-[11px] uppercase tracking-[0.18em]">Apply</button>
            </div>
          </div>

          <Link to="/checkout" className="btn-ink w-full mt-8">Proceed to checkout →</Link>
          <p className="mt-4 text-[11px] text-ink-muted text-center tracking-[0.12em]">Secure payment · Klarna · Apple Pay · Card</p>
        </aside>
      </div>

      {/* Cross-sell */}
      <section className="mt-32 pb-16">
        <p className="eyebrow mb-8">Consider adding</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
          {products.slice(4,8).map(p => <ProductCard key={p.slug} product={p}/>)}
        </div>
      </section>
    </main>
  );
}
