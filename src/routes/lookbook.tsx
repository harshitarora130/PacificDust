import { createFileRoute } from "@tanstack/react-router";
import h from "@/assets/hero-1.jpg";
import c from "@/assets/campaign.jpg";
import l1 from "@/assets/lookbook-1.jpg";
import l2 from "@/assets/lookbook-2.jpg";
import s from "@/assets/studio.jpg";
import stack from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/lookbook")({
  head: () => ({ meta: [
    { title: "Lookbook — Pacific Dust AW26" },
    { name: "description", content: "The Autumn/Winter 26 lookbook. Editorial photography of the Brume collection, shot across concrete and cashmere." },
    { property: "og:image", content: "https://id-preview--2cd711ab-9c1b-4557-a0e8-5ba3fab715bf.lovable.app/src/assets/lookbook-1.jpg" },
  ]}),
  component: Lookbook,
});

function Lookbook() {
  return (
    <main>
      {/* Magazine cover */}
      <section className="pt-32 px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-4">
            <p className="eyebrow">Issue N° 04</p>
            <h1 className="font-display text-6xl md:text-9xl mt-6 leading-[0.88]">Brume<br/><em className="italic font-light">— a lookbook.</em></h1>
            <p className="mt-8 text-sm text-ink-muted max-w-sm">Photographed by Ana Ribeiro across the Alhambra and studios of Porto. October, twenty-twenty-six.</p>
          </div>
          <div className="md:col-span-8">
            <img src={l1} alt="Lookbook cover" className="w-full aspect-[4/5] object-cover" width={1408} height={1760}/>
          </div>
        </div>
      </section>

      {/* Editorial spread 1 */}
      <section className="mt-32 grid md:grid-cols-12 gap-6 px-6 md:px-10">
        <div className="md:col-span-7"><img src={c} alt="" className="w-full aspect-[16/10] object-cover" loading="lazy"/></div>
        <div className="md:col-span-5 flex items-end">
          <div>
            <p className="eyebrow">Look 01 — Colonnade</p>
            <p className="font-display text-3xl md:text-4xl mt-4 italic font-light">"The line the body draws when the room is quiet."</p>
          </div>
        </div>
      </section>

      {/* Full-bleed */}
      <section className="mt-32 relative">
        <img src={h} alt="" className="w-screen h-[110vh] object-cover" loading="lazy"/>
      </section>

      {/* Text spread */}
      <section className="py-40 px-6 md:px-10 max-w-5xl mx-auto">
        <p className="eyebrow">Editor's Note</p>
        <p className="font-display text-3xl md:text-5xl mt-8 leading-[1.15]">
          <em className="italic font-light">Brume</em> is Portuguese for the mist that settles over the Douro in October — thick, quiet, weightless.
          This chapter dresses the body the way that mist dresses the river.
        </p>
      </section>

      {/* Broken grid */}
      <section className="grid md:grid-cols-6 gap-4 md:gap-6 px-6 md:px-10">
        <div className="md:col-span-3 md:col-start-2"><img src={l2} alt="" className="w-full aspect-[3/4] object-cover" loading="lazy"/></div>
        <div className="md:col-span-2"><img src={stack} alt="" className="w-full aspect-square object-cover mt-24" loading="lazy"/></div>
        <div className="md:col-span-4 md:col-start-2 mt-16"><img src={s} alt="" className="w-full aspect-[16/9] object-cover" loading="lazy"/></div>
      </section>

      {/* Two column caption */}
      <section className="mt-40 grid md:grid-cols-2 gap-16 px-6 md:px-10 max-w-5xl mx-auto">
        <p className="eyebrow">Credits</p>
        <div className="text-sm text-ink-muted space-y-3 leading-relaxed">
          <p>Creative direction · Studio Pacific Dust</p>
          <p>Photography · Ana Ribeiro</p>
          <p>Styling · Léa Marchand</p>
          <p>Cast · Iman K., Théo M., Kaia S.</p>
          <p>Location · Porto & Grenada, September 2026</p>
        </div>
      </section>
    </main>
  );
}
