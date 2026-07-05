import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { LayoutGrid, Rows3, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [
    { title: "Shop — Pacific Dust" },
    { name: "description", content: "The full Pacific Dust wardrobe. Outerwear, knitwear, trousers and complete looks in natural fibres." },
  ]}),
  component: Shop,
});

const colors = [["#F5EFE4","Ivory"],["#D9CFBD","Sand"],["#B7B0A2","Stone"],["#877C6C","Beige"],["#2A2A2A","Charcoal"]];
const sizes = ["XS","S","M","L","XL"];

function Shop() {
  const [view, setView] = useState<"grid"|"list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(true);
  return (
    <main className="pt-40">
      {/* Editorial header */}
      <header className="px-6 md:px-10 pb-16 border-b border-line">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <p className="eyebrow">All Pieces — 48</p>
            <h1 className="font-display text-6xl md:text-9xl mt-6 leading-[0.9]">The <em className="italic font-light">shop</em>.</h1>
          </div>
          <p className="md:col-span-4 text-ink-muted text-sm leading-relaxed">A living archive of every piece we currently make. Ordered by quiet, weight, and season.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
        {/* Sticky filters */}
        <aside className={`lg:sticky lg:top-32 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto px-6 md:px-10 py-10 border-r border-line ${filtersOpen ? "" : "hidden lg:block"}`}>
          <div className="flex items-center justify-between mb-8">
            <p className="eyebrow">Refine</p>
            <button className="lg:hidden" onClick={() => setFiltersOpen(false)}><X className="size-4"/></button>
          </div>
          <FilterBlock title="Category" options={["Outerwear","Knitwear","Trousers","Shirting","Denim","Accessories"]}/>
          <FilterBlock title="Size" options={sizes}/>
          <div className="py-6 border-t border-line">
            <p className="text-[13px] mb-4">Colour</p>
            <div className="flex flex-wrap gap-2.5">
              {colors.map(([hex, name]) => (
                <button key={name} title={name} className="size-7 rounded-full border border-line hover:ring-2 ring-ink transition-all" style={{background:hex}}/>
              ))}
            </div>
          </div>
          <div className="py-6 border-t border-line">
            <p className="text-[13px] mb-4">Price</p>
            <div className="relative pt-2 pb-6">
              <div className="h-px bg-line"/>
              <div className="absolute top-2 left-[15%] right-[20%] h-px bg-ink"/>
              <div className="absolute top-1.5 left-[15%] size-2 rounded-full bg-ink"/>
              <div className="absolute top-1.5 right-[20%] size-2 rounded-full bg-ink"/>
              <div className="mt-6 flex justify-between text-xs tabular-nums text-ink-muted"><span>€120</span><span>€1,900</span></div>
            </div>
          </div>
          <FilterBlock title="Material" options={["Virgin Wool","Cashmere","Cotton","Silk","Linen"]}/>
        </aside>

        <div>
          {/* Toolbar */}
          <div className="sticky top-24 z-30 glass-nav flex items-center justify-between px-6 md:px-10 py-4 border-b border-line">
            <button onClick={() => setFiltersOpen(v => !v)} className="lg:hidden flex items-center gap-2 text-sm">
              <SlidersHorizontal className="size-4"/> Filter
            </button>
            <p className="text-xs text-ink-muted hidden lg:block">Showing 48 pieces</p>
            <div className="flex items-center gap-4">
              <select className="bg-transparent text-xs tracking-[0.18em] uppercase outline-none cursor-pointer">
                <option>Newest</option><option>Price · low</option><option>Price · high</option><option>Alphabetical</option>
              </select>
              <div className="hidden md:flex items-center gap-1 border border-line rounded-full p-1">
                <button onClick={() => setView("grid")} className={`size-8 grid place-items-center rounded-full ${view==="grid"?"bg-ink text-background":""}`}><LayoutGrid className="size-3.5"/></button>
                <button onClick={() => setView("list")} className={`size-8 grid place-items-center rounded-full ${view==="list"?"bg-ink text-background":""}`}><Rows3 className="size-3.5"/></button>
              </div>
            </div>
          </div>

          <div className="px-6 md:px-10 py-16">
            {view === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 md:gap-x-8 gap-y-16">
                {[...products, ...products].map((p, i) => <ProductCard key={p.slug+i} product={p}/>)}
              </div>
            ) : (
              <div className="divide-y divide-line">
                {[...products, ...products].map((p, i) => (
                  <Link key={p.slug+i} to="/product/$slug" params={{slug:p.slug}} className="grid grid-cols-[120px_1fr_auto] gap-6 py-6 items-center group">
                    <img src={p.img} alt={p.alt} className="w-full aspect-square object-cover bg-surface"/>
                    <div>
                      <p className="eyebrow">{p.category}</p>
                      <p className="font-display text-2xl mt-2">{p.name}</p>
                      <p className="text-xs text-ink-muted mt-1">{p.colors.join(" · ")}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm tabular-nums">€{p.price}</div>
                      <span className="mt-3 inline-block text-[11px] tracking-[0.18em] uppercase link-underline">View →</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="mt-24 flex items-center justify-center gap-4 text-sm">
              <button className="link-underline">← Previous</button>
              <span className="text-ink-muted">01 · 02 · 03</span>
              <button className="link-underline">Next →</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function FilterBlock({ title, options }: { title: string; options: string[] }) {
  return (
    <details open className="py-6 border-t border-line group">
      <summary className="flex items-center justify-between cursor-pointer list-none text-[13px]">
        {title}<span className="text-ink-muted group-open:rotate-45 transition-transform">+</span>
      </summary>
      <ul className="mt-4 space-y-2.5">
        {options.map(o => (
          <li key={o}><label className="flex items-center gap-3 text-sm text-ink-muted hover:text-ink cursor-pointer">
            <span className="size-3.5 border border-line rounded-sm"/> {o}
          </label></li>
        ))}
      </ul>
    </details>
  );
}
