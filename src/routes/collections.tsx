import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-1.jpg";
import a from "@/assets/campaign.jpg";
import b from "@/assets/lookbook-1.jpg";
import c from "@/assets/studio.jpg";
import d from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/collections")({
  head: () => ({ meta: [
    { title: "Collections — Pacific Dust" },
    { name: "description", content: "Four quarterly chapters. Twelve pieces each. Explore Pacific Dust collections — Brume, Terraza, Ossa and Alba." },
  ]}),
  component: Collections,
});

const chapters = [
  { n:"04", title:"Brume", season:"Autumn / Winter 26", desc:"A study in fog and weight. Undyed cashmere, dense wool.", img: hero },
  { n:"03", title:"Terraza", season:"Spring / Summer 26", desc:"Cotton, air, and long shadow. Cut wider, worn lighter.", img: a },
  { n:"02", title:"Ossa", season:"Autumn / Winter 25", desc:"Bone and structure. Tailoring reduced to its geometry.", img: b },
  { n:"01", title:"Alba", season:"Spring / Summer 25", desc:"The first chapter. Whites, salt, first hours of light.", img: c },
];

export default function Page(){return null}
function Collections() {
  return (
    <main>
      <section className="pt-40 pb-24 px-6 md:px-10 border-b border-line">
        <p className="eyebrow">The House · Four chapters a year</p>
        <h1 className="font-display text-6xl md:text-[10rem] leading-[0.9] mt-8 max-w-5xl">
          Collections<br/><em className="italic font-light">as chapters</em>,<br/>not seasons.
        </h1>
      </section>

      <div className="divide-y divide-line">
        {chapters.map((ch, i) => (
          <section key={ch.n} className="grid md:grid-cols-2 min-h-[80vh] group">
            <div className={`relative overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
              <img src={ch.img} alt={ch.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] group-hover:scale-105"/>
            </div>
            <div className="flex items-center p-10 md:p-20 bg-background">
              <div className="max-w-md">
                <p className="eyebrow">Chapter N° {ch.n} · {ch.season}</p>
                <h2 className="font-display text-6xl md:text-8xl mt-6 italic font-light">{ch.title}</h2>
                <p className="mt-8 text-ink-muted leading-relaxed">{ch.desc}</p>
                <div className="mt-10 flex gap-4">
                  <Link to="/shop" className="btn-ink">Shop the chapter</Link>
                  <Link to="/lookbook" className="btn-ghost">Lookbook</Link>
                </div>
                <p className="mt-8 text-xs text-ink-muted">12 pieces · Made in Portugal & Italy</p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="py-32 px-6 md:px-10 bg-surface text-center">
        <p className="eyebrow">Coming Winter 27</p>
        <h2 className="font-display text-5xl md:text-7xl mt-6">Chapter 05 — <em className="italic font-light">Vela</em></h2>
        <p className="mt-6 text-ink-muted">Register to be first.</p>
        <img src={d} alt="" className="mt-16 mx-auto max-w-3xl w-full aspect-[4/3] object-cover" loading="lazy"/>
      </section>
    </main>
  );
}
