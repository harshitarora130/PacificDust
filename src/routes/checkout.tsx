import { createFileRoute, Link } from "@tanstack/react-router";
import { Lock, Check } from "lucide-react";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Pacific Dust" }, { name: "description", content: "Complete your Pacific Dust order." }]}),
  component: Checkout,
});

function Checkout() {
  const items = products.slice(0,2);
  const subtotal = items.reduce((s,p) => s + p.price, 0);

  return (
    <main className="pt-32">
      {/* Steps */}
      <div className="px-6 md:px-10 pb-10 border-b border-line">
        <div className="flex items-center gap-8 text-xs uppercase tracking-[0.18em]">
          {["Bag","Address","Payment","Review"].map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <span className={`size-6 rounded-full grid place-items-center text-[10px] ${i<2 ? "bg-ink text-background" : "border border-line"}`}>{i<2 ? <Check className="size-3"/> : `0${i+1}`}</span>
              <span className={i>=2 ? "text-ink-muted":""}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_440px]">
        {/* Form */}
        <div className="p-8 md:p-16 max-w-3xl">
          <p className="eyebrow">Step 02 of 04</p>
          <h1 className="font-display text-4xl md:text-6xl mt-4">Delivery & Payment</h1>

          <section className="mt-16">
            <h2 className="eyebrow">Contact</h2>
            <div className="mt-6 space-y-6">
              <Field label="Email" placeholder="you@address.com"/>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="eyebrow">Shipping address</h2>
            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6">
              <Field label="First name"/>
              <Field label="Last name"/>
              <div className="col-span-2"><Field label="Address"/></div>
              <Field label="City"/>
              <Field label="Postal code"/>
              <div className="col-span-2"><Field label="Country" placeholder="Portugal"/></div>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="eyebrow">Delivery method</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {[
                ["Standard","3–5 working days","Free"],
                ["Express","1–2 working days","€25"],
                ["Same-day (Lisbon)","Before 19:00","€40"],
              ].map(([m,d,p], i) => (
                <label key={m} className="flex items-center justify-between py-5 cursor-pointer">
                  <span className="flex items-center gap-4">
                    <span className={`size-4 rounded-full border ${i===0?"border-ink bg-ink ring-4 ring-background ring-offset-1 ring-offset-ink":"border-line"}`}/>
                    <span><p className="text-sm">{m}</p><p className="text-xs text-ink-muted">{d}</p></span>
                  </span>
                  <span className="text-sm tabular-nums">{p}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="eyebrow">Payment</h2>
            <div className="mt-6 flex gap-3 flex-wrap">
              {["Card","Apple Pay","Klarna","PayPal"].map(m => (
                <button key={m} className="px-5 py-3 border border-line hover:border-ink text-sm rounded-sm">{m}</button>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <div className="col-span-2"><Field label="Card number" placeholder="0000 0000 0000 0000"/></div>
              <Field label="Expiry" placeholder="MM / YY"/>
              <Field label="CVC" placeholder="•••"/>
            </div>
          </section>

          <button className="btn-ink w-full mt-16 !py-5"><Lock className="size-3.5"/> Place order · €{subtotal}</button>
        </div>

        {/* Summary */}
        <aside className="bg-surface p-8 md:p-12 lg:sticky lg:top-32 lg:self-start lg:h-fit">
          <p className="eyebrow">Order</p>
          <div className="mt-8 divide-y divide-line">
            {items.map(p => (
              <div key={p.slug} className="flex gap-4 py-4">
                <div className="relative">
                  <img src={p.img} alt={p.alt} className="size-20 object-cover bg-background"/>
                  <span className="absolute -top-2 -right-2 size-5 rounded-full bg-ink text-background text-[10px] grid place-items-center">1</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg truncate">{p.name}</p>
                  <p className="text-xs text-ink-muted mt-1">Size M · {p.colors[0]}</p>
                </div>
                <div className="text-sm tabular-nums">€{p.price}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-line space-y-2 text-sm">
            <div className="flex justify-between text-ink-muted"><span>Subtotal</span><span className="tabular-nums">€{subtotal}</span></div>
            <div className="flex justify-between text-ink-muted"><span>Shipping</span><span>Free</span></div>
          </div>
          <div className="mt-4 pt-4 border-t border-line flex justify-between font-display text-2xl">
            <span>Total</span><span className="tabular-nums">€{subtotal}</span>
          </div>

          <p className="mt-8 text-[11px] text-ink-muted leading-relaxed">By placing your order you agree to Pacific Dust's <Link to="/faq" className="link-underline">terms</Link>.</p>
        </aside>
      </div>
    </main>
  );
}

function Field({ label, placeholder }: { label: string; placeholder?: string }) {
  return (
    <div>
      <label className="eyebrow">{label}</label>
      <input placeholder={placeholder} className="mt-2 w-full bg-transparent border-b border-line focus:border-ink outline-none py-2.5 text-sm transition-colors placeholder:text-ink-muted/60"/>
    </div>
  );
}
