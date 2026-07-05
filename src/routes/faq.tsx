import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [
    { title: "Frequently Asked — Pacific Dust" },
    { name: "description", content: "Answers on shipping, returns, sizing, alterations and the philosophy of the house." },
  ]}),
  component: Faq,
});

const groups = [
  { title: "Orders & Shipping", items: [
    ["When will my order arrive?","EU orders arrive within 3–5 working days via DHL Express. Global delivery takes 4–7 working days."],
    ["Is shipping free?","Complimentary shipping across the EU on orders above €300. Global express from €35."],
    ["Can I amend my address?","Yes, within one hour of ordering. Reach concierge@pacificdust.com."],
  ]},
  { title: "Returns & Alterations", items: [
    ["Can I return a piece?","Yes — within 30 days, unworn, with the linen bag and tags."],
    ["Do you alter garments?","Complimentary alterations for life at any of our three ateliers."],
    ["Do you repair?","Yes. We repair every piece we've made, for a small fee. Send us a photograph."],
  ]},
  { title: "Sizing & Fit", items: [
    ["How do your pieces fit?","Cut relaxed and long. Size down if you prefer a slimmer silhouette."],
    ["Do you offer a size guide?","On every product page — with model measurements and body dimensions."],
  ]},
  { title: "The House", items: [
    ["Where do you make your clothing?","In small ateliers across Portugal and Northern Italy. Every mill named on the product page."],
    ["Do you sell wholesale?","No. Only through pacificdust.com and by appointment in our three ateliers."],
    ["Why don't you do sales?","Because we don't overproduce. We make what we can sell at fair, full price."],
  ]},
];

function Faq() {
  return (
    <main>
      <section className="pt-40 pb-24 px-6 md:px-10 border-b border-line">
        <p className="eyebrow">Answers · Support</p>
        <h1 className="font-display text-6xl md:text-[10rem] mt-8 leading-[0.88]">Everything,<br/><em className="italic font-light">explained.</em></h1>
      </section>

      <section className="grid lg:grid-cols-[280px_1fr] gap-16 px-6 md:px-10 py-24">
        {/* Sticky nav */}
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-6">In this page</p>
          <ul className="space-y-3 text-sm">
            {groups.map(g => (
              <li key={g.title}><a href={`#${g.title.replace(/\s+/g,'-').toLowerCase()}`} className="link-underline">{g.title}</a></li>
            ))}
          </ul>
          <div className="mt-12 p-6 bg-surface rounded-sm">
            <p className="eyebrow">Still curious?</p>
            <p className="font-display text-2xl mt-3">The concierge answers, personally.</p>
            <Link to="/contact" className="btn-ghost mt-6 !py-2.5 !px-4 !text-[10px]">Write to us →</Link>
          </div>
        </aside>

        <div className="space-y-24">
          {groups.map(g => (
            <div key={g.title} id={g.title.replace(/\s+/g,'-').toLowerCase()} className="scroll-mt-32">
              <h2 className="font-display text-4xl md:text-6xl">{g.title}</h2>
              <div className="mt-10 divide-y divide-line border-y border-line">
                {g.items.map(([q, a]) => (
                  <details key={q} className="py-6 group">
                    <summary className="cursor-pointer list-none flex items-center justify-between text-lg">
                      <span className="pr-8">{q}</span>
                      <span className="text-xl leading-none text-ink-muted group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <p className="mt-4 text-ink-muted max-w-2xl leading-relaxed">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
