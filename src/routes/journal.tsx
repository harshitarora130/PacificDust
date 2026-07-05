import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/studio.jpg";
import a from "@/assets/hero-2.jpg";
import b from "@/assets/lookbook-2.jpg";
import c from "@/assets/campaign.jpg";
import d from "@/assets/lookbook-1.jpg";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [
    { title: "The Journal — Pacific Dust" },
    { name: "description", content: "Notes from the atelier, essays on quiet dressing, and portraits of the makers behind Pacific Dust." },
  ]}),
  component: Journal,
});

const articles = [
  { t:"The weight of an overcoat", cat:"Craft", read:"6 min", img:a },
  { t:"Notes from Biella", cat:"Ateliers", read:"4 min", img:b },
  { t:"Dressing for the room, not the season", cat:"Essay", read:"8 min", img:c },
  { t:"Why we don't do sales", cat:"House Notes", read:"3 min", img:d },
];

function Journal() {
  return (
    <main>
      {/* Masthead */}
      <section className="pt-40 pb-16 px-6 md:px-10 border-b border-line">
        <div className="flex items-baseline justify-between">
          <p className="eyebrow">The Journal · Volume 07</p>
          <p className="text-xs text-ink-muted">Updated monthly</p>
        </div>
        <h1 className="font-display text-6xl md:text-[11rem] mt-8 leading-[0.88]">Slow reading,<br/><em className="italic font-light">on cloth.</em></h1>
      </section>

      {/* Featured */}
      <section className="grid md:grid-cols-12 gap-10 px-6 md:px-10 py-24 border-b border-line">
        <div className="md:col-span-7"><img src={hero} alt="Featured article" className="w-full aspect-[16/10] object-cover"/></div>
        <article className="md:col-span-5 flex flex-col justify-end">
          <p className="eyebrow">Essay · October 2026</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 leading-[0.98]">The architecture of a wardrobe.</h2>
          <p className="mt-6 text-ink-muted leading-relaxed">Íris on why a well-built cupboard is the beginning of every well-built collection — and how weight, light and air are the true materials of dressing.</p>
          <Link to="/journal" className="btn-ghost mt-8 w-fit">Read the essay →</Link>
        </article>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-10 py-24">
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-16">
          {articles.map((a, i) => (
            <article key={a.t} className="group">
              <div className="overflow-hidden">
                <img src={a.img} alt={a.t} className={`w-full ${i%2 ? "aspect-[4/3]":"aspect-[16/10]"} object-cover transition-transform duration-[1400ms] group-hover:scale-105`}/>
              </div>
              <div className="mt-6 flex items-baseline justify-between">
                <p className="eyebrow">{a.cat}</p>
                <p className="text-xs text-ink-muted">{a.read}</p>
              </div>
              <h3 className="font-display text-3xl md:text-4xl mt-3 leading-tight link-underline">{a.t}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-surface py-32 px-6 md:px-10 text-center">
        <p className="eyebrow">Subscribe</p>
        <p className="font-display text-4xl md:text-6xl mt-6 max-w-3xl mx-auto leading-tight">The journal, delivered by post. Twelve times a year.</p>
        <form className="mt-10 max-w-md mx-auto flex border-b border-ink pb-2">
          <input type="email" placeholder="your@address.com" className="flex-1 bg-transparent outline-none py-2 text-sm"/>
          <button className="text-[11px] uppercase tracking-[0.22em]">Subscribe →</button>
        </form>
      </section>
    </main>
  );
}
