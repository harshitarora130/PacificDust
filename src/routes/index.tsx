import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Plus } from "lucide-react";
import hero from "@/assets/hero-1.jpg";
import stack from "@/assets/hero-2.jpg";
import campaign from "@/assets/campaign.jpg";
import look1 from "@/assets/lookbook-1.jpg";
import look2 from "@/assets/lookbook-2.jpg";
import studio from "@/assets/studio.jpg";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main className="overflow-hidden">
      {/* 1. HERO */}
      <section className="relative min-h-screen">
        <img src={hero} alt="A model in an oatmeal wool coat in a concrete corridor" className="absolute inset-0 w-full h-full object-cover" width={1600} height={1920}/>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />
        <div className="relative z-10 min-h-screen flex flex-col justify-end pb-24 px-6 md:px-10 pt-48 text-background">
          <div className="max-w-5xl">
            <p className="eyebrow text-background/70 reveal">Autumn / Winter Twenty-Six</p>
            <h1 className="font-display text-[13vw] md:text-[9.5rem] leading-[0.88] mt-8 reveal" style={{animationDelay:".15s"}}>
              A Quiet<br/><em className="italic font-light">Architecture</em><br/>of Cloth.
            </h1>
            <div className="mt-12 flex flex-wrap items-center gap-4 reveal" style={{animationDelay:".3s"}}>
              <Link to="/collections" className="btn-ink !bg-background !text-ink hover:!bg-ink hover:!text-background">Discover the collection <ArrowRight className="size-4"/></Link>
              <Link to="/lookbook" className="link-underline text-sm text-background/90">View lookbook</Link>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 right-8 md:right-10 z-10 flex items-center gap-3 text-background/80 text-[11px] tracking-[0.22em] uppercase writing-mode-vertical">
          <span className="rotate-90 origin-center">Scroll</span>
          <div className="w-px h-14 bg-background/60 relative overflow-hidden">
            <span className="absolute top-0 left-0 w-px h-6 bg-background animate-[reveal-up_1.6s_ease-in-out_infinite]" />
          </div>
        </div>
        {/* Floating card */}
        <div className="hidden lg:block absolute top-40 right-10 z-10 w-72 p-6 bg-background/85 backdrop-blur-xl rounded-sm shadow-float float-slow">
          <p className="eyebrow">Featured Piece</p>
          <p className="font-display text-xl mt-3 leading-tight">Monolith Overcoat</p>
          <p className="text-xs text-ink-muted mt-2">Hand-finished virgin wool. Made in Biella.</p>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="tabular-nums">€1,290</span>
            <Link to="/product/$slug" params={{slug:"monolith-overcoat"}} className="link-underline text-xs uppercase tracking-[0.18em]">Explore</Link>
          </div>
        </div>
      </section>

      {/* 2. NEW ARRIVALS — asymmetric editorial */}
      <section className="px-6 md:px-10 py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-10 items-end mb-16">
          <div className="md:col-span-4">
            <p className="eyebrow">Newly Arrived — 04</p>
          </div>
          <div className="md:col-span-6">
            <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">Considered<br/><em className="italic font-light">weights</em> for<br/>the season ahead.</h2>
          </div>
          <div className="md:col-span-2 md:justify-self-end">
            <Link to="/shop" className="link-underline text-sm uppercase tracking-[0.18em] flex items-center gap-2">All new <ArrowUpRight className="size-4"/></Link>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-16">
          {products.slice(0,4).map(p => <ProductCard key={p.slug} product={p}/>)}
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY — bento */}
      <section className="px-6 md:px-10 pb-32">
        <p className="eyebrow mb-10">Wardrobe · Categories</p>
        <div className="grid grid-cols-6 grid-rows-2 gap-4 md:gap-6 h-[80vh] min-h-[640px]">
          <CategoryTile className="col-span-6 md:col-span-4 row-span-2" title="Outerwear" count="24 pieces" img={hero}/>
          <CategoryTile className="col-span-3 md:col-span-2 row-span-1" title="Knitwear" count="18 pieces" img={stack}/>
          <CategoryTile className="col-span-3 md:col-span-2 row-span-1" title="Trousers" count="12 pieces" img={studio}/>
        </div>
      </section>

      {/* 4. FEATURED COLLECTION — split with sticky-feel */}
      <section className="relative bg-surface py-32 px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 md:sticky md:top-32">
            <p className="eyebrow">Collection N°04 — Brume</p>
            <h2 className="font-display text-5xl md:text-7xl mt-6 leading-[0.95]">The <em className="italic font-light">softness</em> of stone.</h2>
            <p className="mt-8 text-ink-muted max-w-md leading-relaxed">
              Brume is a study in weight and quiet — twelve pieces cut from
              virgin wool, undyed cashmere and heavy Portuguese loopback
              cotton. Every seam considered, nothing left ornamental.
            </p>
            <Link to="/collections" className="btn-ghost mt-10">Enter Brume</Link>
          </div>
          <div className="md:col-span-7">
            <div className="relative">
              <img src={campaign} alt="Two models walking through a colonnade" width={1920} height={1200} className="w-full h-[70vh] object-cover" loading="lazy"/>
              <div className="absolute -bottom-8 -left-6 md:-left-16 w-52 p-5 bg-background rounded-sm shadow-float">
                <p className="eyebrow">Chapter One</p>
                <p className="font-display text-lg mt-2 leading-snug">Foundational outerwear, in three tones.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SEASONAL CAMPAIGN — full-bleed with overlaid caption */}
      <section className="relative h-[90vh] min-h-[600px]">
        <img src={look1} alt="Model in an ivory trench in a sunlit gallery" className="absolute inset-0 w-full h-full object-cover" loading="lazy"/>
        <div className="relative z-10 h-full flex items-end justify-between p-8 md:p-16 text-background">
          <div>
            <p className="eyebrow text-background/60">Campaign — AW26</p>
            <p className="font-display text-4xl md:text-6xl mt-4 max-w-xl leading-tight italic font-light">
              "Silence is the last luxury."
            </p>
          </div>
          <Link to="/lookbook" className="hidden md:inline-flex btn-ink !bg-background/95 !text-ink">View campaign</Link>
        </div>
      </section>

      {/* 6. BEST SELLERS — horizontal scroll */}
      <section className="py-32">
        <div className="px-6 md:px-10 flex items-end justify-between mb-12">
          <div>
            <p className="eyebrow">Enduring — House Best Sellers</p>
            <h2 className="font-display text-4xl md:text-6xl mt-4">The permanent<br/>collection.</h2>
          </div>
          <Link to="/shop" className="link-underline text-sm uppercase tracking-[0.18em]">See all →</Link>
        </div>
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-6 px-6 md:px-10 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.slice(0,6).map(p => (
            <div key={p.slug} className="snap-start shrink-0 w-[75vw] sm:w-[42vw] md:w-[26vw] lg:w-[22vw]">
              <ProductCard product={p}/>
            </div>
          ))}
        </div>
      </section>

      {/* 7. EDITORIAL STORY */}
      <section className="bg-ink text-background py-40 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <p className="eyebrow text-background/50">The House · Since 2019</p>
          <p className="font-display text-4xl md:text-7xl leading-[1.05] mt-10">
            We do not chase seasons.<br/>
            <em className="italic font-light text-background/70">We build a wardrobe as one builds a room — with air,</em><br/>
            <em className="italic font-light text-background/70">with weight, with time.</em>
          </p>
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-sm text-background/70">
            <p>Cut in ateliers across Northern Italy and Portugal, from mills that have supplied Europe's most exacting houses for six generations.</p>
            <p>We work with virgin wool, undyed cashmere, Egyptian cotton and Japanese denim — always natural, always traceable.</p>
            <p>Fewer garments, made more slowly. Each piece is designed to sit inside your wardrobe for a decade, not a season.</p>
          </div>
          <Link to="/about" className="mt-16 inline-flex link-underline text-background text-sm uppercase tracking-[0.18em] items-center gap-3">Read our philosophy <ArrowRight className="size-4"/></Link>
        </div>
      </section>

      {/* 8. ARCHITECTURAL SPLIT */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-[80vh] group overflow-hidden">
          <img src={look2} alt="Coat detail in warm light" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] group-hover:scale-[1.04]" loading="lazy"/>
          <div className="absolute inset-0 flex flex-col justify-end p-10 text-background">
            <p className="eyebrow text-background/70">Studio 01</p>
            <p className="font-display text-4xl mt-4">Ateliers of Porto</p>
          </div>
        </div>
        <div className="bg-surface-2 flex items-center p-10 md:p-20">
          <div>
            <p className="eyebrow">Made Slowly</p>
            <h3 className="font-display text-4xl md:text-6xl mt-6 leading-[0.95]">Fifty pairs<br/>of hands.<br/><em className="italic font-light">One garment.</em></h3>
            <p className="mt-8 text-ink-muted max-w-md leading-relaxed">Every Monolith Overcoat passes through fifty hands over three weeks — from loom to lining to the final press.</p>
            <Link to="/about" className="btn-ghost mt-10">Inside the atelier</Link>
          </div>
        </div>
      </section>

      {/* 9. SHOP THE LOOK */}
      <section className="py-32 px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 relative">
            <img src={campaign} alt="Full look" className="w-full h-[85vh] object-cover" loading="lazy"/>
            {[
              { top:"22%", left:"32%", label:"01" },
              { top:"55%", left:"38%", label:"02" },
              { top:"70%", left:"70%", label:"03" },
            ].map(dot => (
              <button key={dot.label}
                className="absolute size-8 rounded-full bg-background/90 backdrop-blur border border-line grid place-items-center text-[11px] tracking-widest shadow-float hover:bg-background transition-all animate-pulse"
                style={{top:dot.top, left:dot.left}}>
                <Plus className="size-3.5" strokeWidth={1.5}/>
              </button>
            ))}
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">Shop The Look</p>
            <h3 className="font-display text-4xl md:text-5xl mt-4">Look 07 — Porto</h3>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {products.slice(0,3).map((p, i) => (
                <div key={p.slug} className="flex items-center gap-4 py-5">
                  <span className="eyebrow w-6">0{i+1}</span>
                  <img src={p.img} alt={p.alt} className="size-16 object-cover bg-surface"/>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-lg truncate">{p.name}</p>
                    <p className="text-xs text-ink-muted">{p.colors[0]}</p>
                  </div>
                  <div className="text-sm tabular-nums">€{p.price}</div>
                  <button className="btn-ghost !px-4 !py-2 !text-[10px]">Add</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. TRENDING */}
      <section className="bg-surface py-32 px-6 md:px-10">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="eyebrow">Trending — This Week</p>
            <h2 className="font-display text-4xl md:text-6xl mt-4">Currently<br/>coveted.</h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-14">
          {products.slice(2,6).map(p => <ProductCard key={p.slug} product={p}/>)}
        </div>
      </section>

      {/* 11. HORIZONTAL COLLECTION GALLERY */}
      <section className="py-32">
        <div className="px-6 md:px-10 mb-12 grid grid-cols-1 md:grid-cols-2 items-end gap-6">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95]">Chapters<br/><em className="italic font-light">of the year.</em></h2>
          <p className="text-ink-muted md:justify-self-end md:text-right max-w-sm">Four collections. Twelve pieces each. Released quarterly, kept for years.</p>
        </div>
        <div className="flex gap-4 md:gap-6 overflow-x-auto px-6 md:px-10 pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { title:"Brume", n:"04", img: hero },
            { title:"Terraza", n:"03", img: look1 },
            { title:"Ossa", n:"02", img: campaign },
            { title:"Alba", n:"01", img: studio },
          ].map((c, i) => (
            <Link to="/collections" key={c.title} className="snap-start shrink-0 relative group w-[80vw] md:w-[42vw] h-[65vh]">
              <img src={c.img} alt={c.title} className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"/>
              <div className="absolute inset-0 p-8 flex flex-col justify-between text-background">
                <span className="eyebrow text-background/70">N° {c.n}</span>
                <div>
                  <p className="font-display text-6xl md:text-7xl italic font-light">{c.title}</p>
                  <p className="mt-2 text-sm text-background/80">Explore chapter {i+1} →</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 12. REVIEWS */}
      <section className="bg-surface-2 py-32 px-6 md:px-10">
        <p className="eyebrow text-center">Words · Journal of the House</p>
        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { q: "The most beautifully cut coat I've ever owned. It feels like architecture.", a: "Ines M., Copenhagen" },
            { q: "Pacific Dust has replaced everything in my wardrobe. Quiet, dense, exact.", a: "Marcus K., Kyoto" },
            { q: "A house that understands restraint. I bought once, I still wear it three winters on.", a: "Anaïs D., Paris" },
          ].map(r => (
            <blockquote key={r.a} className="bg-background p-10 rounded-sm shadow-soft">
              <p className="font-display text-2xl leading-snug italic font-light">"{r.q}"</p>
              <footer className="mt-8 text-xs tracking-[0.18em] uppercase text-ink-muted">— {r.a}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 13. INSTAGRAM */}
      <section className="py-24">
        <div className="px-6 md:px-10 flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow">@pacific.dust</p>
            <h3 className="font-display text-3xl md:text-5xl mt-3">The archive, unfolded.</h3>
          </div>
          <a className="link-underline text-sm uppercase tracking-[0.18em]">Follow →</a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-6">
          {[hero, stack, campaign, look1, look2, studio].map((img, i) => (
            <a key={i} className="relative aspect-square overflow-hidden group">
              <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" loading="lazy"/>
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors" />
            </a>
          ))}
        </div>
      </section>

      {/* 14. NEWSLETTER — editorial */}
      <section className="py-40 px-6 md:px-10 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          <p className="eyebrow">Correspondence</p>
          <h2 className="font-display text-5xl md:text-8xl mt-8 leading-[0.9]">Letters,<br/><em className="italic font-light">not marketing.</em></h2>
          <p className="mt-8 text-ink-muted max-w-lg mx-auto">A quiet dispatch, once a month. New chapters, atelier notes, invitations to private previews.</p>
          <form className="mt-12 max-w-lg mx-auto flex items-center border-b border-ink pb-3">
            <input type="email" placeholder="your@address.com" className="flex-1 bg-transparent outline-none text-base py-3 placeholder:text-ink-muted/70"/>
            <button className="text-[11px] tracking-[0.22em] uppercase">Subscribe →</button>
          </form>
        </div>
      </section>
    </main>
  );
}

function CategoryTile({ className = "", title, count, img }: { className?: string; title: string; count: string; img: string }) {
  return (
    <Link to="/shop" className={`${className} relative overflow-hidden group bg-surface-2`}>
      <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105" loading="lazy"/>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"/>
      <div className="absolute inset-0 p-8 flex flex-col justify-between text-background">
        <p className="eyebrow text-background/70">{count}</p>
        <div className="flex items-end justify-between">
          <p className="font-display text-4xl md:text-6xl">{title}</p>
          <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/>
        </div>
      </div>
    </Link>
  );
}
