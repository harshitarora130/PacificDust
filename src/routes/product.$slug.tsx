import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Minus, Plus, Truck, RotateCcw, Ruler } from "lucide-react";
import { findProduct, products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const p = findProduct(params.slug);
    if (!p) throw notFound();
    return { product: p };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.product.name} — Pacific Dust` },
      { name: "description", content: `${loaderData.product.name}. ${loaderData.product.category} by Pacific Dust. €${loaderData.product.price}.` },
      { property: "og:title", content: `${loaderData.product.name} — Pacific Dust` },
      { property: "og:image", content: `https://id-preview--2cd711ab-9c1b-4557-a0e8-5ba3fab715bf.lovable.app${loaderData.product.img}` },
    ] : [{ title: "Unavailable" },{ name:"robots", content:"noindex" }],
  }),
  component: Product,
});

function Product() {
  const { product } = Route.useLoaderData();
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colors[0]);

  const gallery = [product.img, product.img, product.img, product.img];

  return (
    <main className="pt-32">
      {/* Breadcrumb */}
      <div className="px-6 md:px-10 text-xs text-ink-muted tracking-[0.18em] uppercase mb-8">
        <Link to="/shop" className="link-underline">Shop</Link> / <Link to="/category/$category" params={{category:product.category.toLowerCase()}} className="link-underline">{product.category}</Link> / <span className="text-ink">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_460px] gap-10 px-6 md:px-10">
        {/* Gallery */}
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {gallery.map((img, i) => (
            <div key={i} className={`bg-surface overflow-hidden group ${i === 0 ? "col-span-2" : ""}`}>
              <img src={img} alt={product.alt} className="w-full aspect-[4/5] object-cover transition-transform duration-[1200ms] group-hover:scale-105"/>
            </div>
          ))}
        </div>

        {/* Sticky purchase panel */}
        <aside className="lg:sticky lg:top-32 lg:self-start lg:h-fit">
          <div className="pt-4">
            <p className="eyebrow">{product.category} · Collection Brume</p>
            <h1 className="font-display text-4xl md:text-6xl mt-4 leading-[0.95]">{product.name}</h1>
            <div className="mt-6 flex items-baseline gap-3">
              <p className="text-lg tabular-nums">€{product.price}</p>
              <p className="text-xs text-ink-muted">incl. VAT · free shipping</p>
            </div>

            <p className="mt-8 text-sm text-ink-muted leading-relaxed">
              An oversized silhouette in dense, dry-touch fabric. Hand-finished
              seams, drop shoulder, ribbed cuffs. Made in Porto in an atelier
              of twelve.
            </p>

            {/* Color */}
            <div className="mt-10">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                <span>Colour</span><span className="text-ink-muted normal-case tracking-normal">{color}</span>
              </div>
              <div className="mt-3 flex gap-3">
                {product.colors.map((c: string) => (
                  <button key={c} onClick={() => setColor(c)} className={`px-4 py-2 border text-xs rounded-sm transition-all ${color===c ? "border-ink bg-ink text-background":"border-line hover:border-ink"}`}>{c}</button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                <span>Size</span>
                <button className="normal-case tracking-normal text-ink-muted flex items-center gap-1.5 link-underline"><Ruler className="size-3"/> Size guide</button>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {["XS","S","M","L","XL"].map(s => (
                  <button key={s} onClick={() => setSize(s)} className={`py-3 border text-sm transition-all ${size===s?"border-ink bg-ink text-background":"border-line hover:border-ink"}`}>{s}</button>
                ))}
              </div>
            </div>

            {/* Qty + CTA */}
            <div className="mt-8 flex items-stretch gap-3">
              <div className="flex items-center border border-line rounded-full">
                <button onClick={() => setQty(Math.max(1, qty-1))} className="size-11 grid place-items-center"><Minus className="size-3.5"/></button>
                <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
                <button onClick={() => setQty(qty+1)} className="size-11 grid place-items-center"><Plus className="size-3.5"/></button>
              </div>
              <button className="btn-ink flex-1">Add to bag</button>
              <button className="size-11 rounded-full border border-line grid place-items-center hover:bg-surface" aria-label="Wishlist"><Heart className="size-4" strokeWidth={1.25}/></button>
            </div>

            <div className="mt-6 flex flex-wrap gap-6 text-xs text-ink-muted">
              <span className="flex items-center gap-2"><Truck className="size-3.5"/> Free EU shipping</span>
              <span className="flex items-center gap-2"><RotateCcw className="size-3.5"/> 30-day returns</span>
            </div>

            {/* Accordions */}
            <div className="mt-10 divide-y divide-line border-y border-line">
              {[
                { t:"Fabric & Care", c:"92% virgin wool, 8% cashmere. Woven in Biella. Dry clean only." },
                { t:"Fit & Sizing", c:"Model is 183cm and wears M. Cut for a relaxed, oversized fit — size down for a slimmer silhouette." },
                { t:"Shipping", c:"Complimentary express shipping across the EU. Global delivery within 5 working days." },
                { t:"Returns", c:"30-day returns on unworn pieces, including tags. Alterations available at our ateliers." },
              ].map(a => (
                <details key={a.t} className="py-5 group">
                  <summary className="flex justify-between items-center cursor-pointer list-none text-sm">
                    {a.t}<span className="text-ink-muted group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-xs text-ink-muted leading-relaxed">{a.c}</p>
                </details>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Reviews strip */}
      <section className="mt-40 bg-surface py-24 px-6 md:px-10">
        <div className="grid md:grid-cols-4 gap-8 items-start">
          <div>
            <p className="eyebrow">Words on this piece</p>
            <p className="font-display text-6xl mt-4">4.9<span className="text-2xl align-top text-ink-muted">/5</span></p>
            <p className="text-xs text-ink-muted mt-2">From 128 owners</p>
          </div>
          {[
            {q:"Dense, warm, sculptural.", a:"Elena · Verified"},
            {q:"The one coat I'll keep for a decade.", a:"Kenji · Verified"},
            {q:"Fits exactly as described. Beautifully cut.", a:"Anaïs · Verified"},
          ].map(r => (
            <blockquote key={r.a}>
              <p className="font-display text-xl leading-snug italic font-light">"{r.q}"</p>
              <footer className="mt-4 text-xs uppercase tracking-[0.18em] text-ink-muted">— {r.a}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="py-24 px-6 md:px-10">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-4xl md:text-5xl">You may also consider</h2>
          <Link to="/shop" className="link-underline text-xs tracking-[0.18em] uppercase">All pieces →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
          {products.slice(0,4).map(p => <ProductCard key={p.slug} product={p}/>)}
        </div>
      </section>

      {/* Recently viewed */}
      <section className="pb-24 px-6 md:px-10">
        <p className="eyebrow mb-8">Recently viewed</p>
        <div className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.slice(2,7).map(p => (
            <div key={p.slug} className="shrink-0 w-52"><ProductCard product={p}/></div>
          ))}
        </div>
      </section>
    </main>
  );
}
