import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-1.jpg";
import studio from "@/assets/studio.jpg";
import campaign from "@/assets/campaign.jpg";
import stack from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "The House — Pacific Dust" },
    { name: "description", content: "Founded in Lisbon in 2019, Pacific Dust is a small house crafting architecturally-considered clothing from natural fibres. Our story, philosophy and ateliers." },
  ]}),
  component: About,
});

function About() {
  return (
    <main>
      {/* Hero */}
      <section className="pt-40 pb-32 px-6 md:px-10">
        <p className="eyebrow">The House · Est. Lisbon, 2019</p>
        <h1 className="font-display text-[13vw] md:text-[10rem] mt-10 leading-[0.88]">
          Cloth<br/>as <em className="italic font-light">quiet</em><br/>architecture.
        </h1>
      </section>

      {/* Mission */}
      <section className="grid md:grid-cols-12 gap-10 px-6 md:px-10 pb-32 items-start">
        <p className="eyebrow md:col-span-3">Mission</p>
        <p className="md:col-span-9 font-display text-3xl md:text-5xl leading-[1.15]">
          We make fewer things, more slowly. Every garment we release is built to sit
          inside a wardrobe for a decade — considered as an object, worn as a
          companion. <em className="italic font-light text-ink-muted">The house exists to prove that restraint can still be luxurious.</em>
        </p>
      </section>

      {/* Big image */}
      <img src={hero} alt="Atelier portrait" className="w-full h-[100vh] object-cover" loading="lazy"/>

      {/* Two column philosophy */}
      <section className="grid md:grid-cols-2 gap-16 px-6 md:px-10 py-32 max-w-6xl">
        <div>
          <p className="eyebrow">Vision</p>
          <p className="mt-6 text-ink-muted leading-relaxed">
            The wardrobe as a room. Every piece a wall, a floor, a beam — engineered
            to hold, to shelter, to age well. We believe clothing should behave like
            architecture: felt more than seen.
          </p>
        </div>
        <div>
          <p className="eyebrow">Materials</p>
          <p className="mt-6 text-ink-muted leading-relaxed">
            Only natural, only traceable. Wool from Biella, cashmere from Inner
            Mongolia, cotton from the Nile Delta, silk from Como. Every mill is
            visited. Every fibre is named.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface py-32 px-6 md:px-10">
        <p className="eyebrow">A short chronology</p>
        <div className="mt-16 divide-y divide-line">
          {[
            ["2019","Founded in a Lisbon apartment. Chapter 01, twelve pieces, sold from a single email list."],
            ["2021","Opened the first atelier in Porto. Introduced Monolith outerwear."],
            ["2023","Moved cashmere production to a family mill outside Ulaanbaatar."],
            ["2024","Opened Atelier Milano — appointment only."],
            ["2026","Twelve chapters released. Still refusing wholesale."],
          ].map(([y, t]) => (
            <div key={y} className="grid grid-cols-[100px_1fr] md:grid-cols-[200px_1fr] gap-8 py-8">
              <p className="font-display text-3xl md:text-5xl tabular-nums">{y}</p>
              <p className="text-ink-muted leading-relaxed max-w-2xl md:pt-3">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Studio grid */}
      <section className="grid md:grid-cols-3 gap-4 md:gap-6 px-6 md:px-10 py-32">
        <div className="md:col-span-2 md:row-span-2"><img src={studio} alt="Studio detail" className="w-full h-full object-cover aspect-[4/3]" loading="lazy"/></div>
        <img src={stack} alt="" className="w-full aspect-square object-cover" loading="lazy"/>
        <img src={campaign} alt="" className="w-full aspect-square object-cover" loading="lazy"/>
      </section>

      {/* Closing */}
      <section className="py-32 px-6 md:px-10 text-center max-w-4xl mx-auto">
        <p className="eyebrow">Founders</p>
        <p className="font-display text-3xl md:text-5xl mt-8 italic font-light leading-tight">
          "We do not want to dress everyone. We want to dress a few people, properly, for a long time."
        </p>
        <p className="mt-6 text-sm text-ink-muted tracking-[0.18em] uppercase">— Íris & Matias, Founders</p>
      </section>
    </main>
  );
}
