import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import studio from "@/assets/studio.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Ateliers & Contact — Pacific Dust" },
    { name: "description", content: "Visit our ateliers in Lisbon, Porto and Milano. Reach the Pacific Dust concierge for private appointments, alterations and press." },
  ]}),
  component: Contact,
});

function Contact() {
  return (
    <main>
      <section className="pt-40 px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 items-end pb-16 border-b border-line">
          <div>
            <p className="eyebrow">The House · At your service</p>
            <h1 className="font-display text-6xl md:text-[9rem] mt-8 leading-[0.88]">Be<br/>in <em className="italic font-light">touch</em>.</h1>
          </div>
          <p className="text-ink-muted max-w-md md:justify-self-end">Concierge available Monday to Saturday, 09:00–19:00 CET. We reply, personally, within a day.</p>
        </div>
      </section>

      {/* Support cards */}
      <section className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-line border-b border-line">
        {[
          { icon: Mail, label:"Written", value:"concierge@pacificdust.com", note:"Reply within 24h" },
          { icon: Phone, label:"Spoken", value:"+351 219 44 12 08", note:"Mon–Sat 09–19 CET" },
          { icon: Instagram, label:"Public", value:"@pacific.dust", note:"Journal & campaign" },
        ].map(s => (
          <div key={s.label} className="p-10 md:p-14">
            <s.icon className="size-5" strokeWidth={1.25}/>
            <p className="eyebrow mt-6">{s.label}</p>
            <p className="font-display text-2xl mt-3">{s.value}</p>
            <p className="text-xs text-ink-muted mt-2">{s.note}</p>
          </div>
        ))}
      </section>

      {/* Form */}
      <section className="grid md:grid-cols-2 gap-0">
        <div className="p-10 md:p-20">
          <p className="eyebrow">Write to the house</p>
          <h2 className="font-display text-4xl md:text-5xl mt-6">A private line to the studio.</h2>
          <form className="mt-12 space-y-8">
            {[
              { l:"Name", t:"text", p:"Full name" },
              { l:"Address", t:"email", p:"you@address.com" },
              { l:"Subject", t:"text", p:"Order · Press · Appointment · Other" },
            ].map(f => (
              <div key={f.l}>
                <label className="eyebrow">{f.l}</label>
                <input type={f.t} placeholder={f.p} className="mt-3 w-full bg-transparent border-b border-line focus:border-ink outline-none py-3 text-base placeholder:text-ink-muted/60 transition-colors"/>
              </div>
            ))}
            <div>
              <label className="eyebrow">Message</label>
              <textarea rows={5} placeholder="How can we help?" className="mt-3 w-full bg-transparent border-b border-line focus:border-ink outline-none py-3 text-base placeholder:text-ink-muted/60 resize-none transition-colors"/>
            </div>
            <button className="btn-ink w-full md:w-auto">Send letter →</button>
          </form>
        </div>

        {/* Map placeholder */}
        <div className="relative bg-surface min-h-[500px] md:min-h-full">
          <img src={studio} alt="Ateliers" className="absolute inset-0 w-full h-full object-cover opacity-90" loading="lazy"/>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent"/>
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-background grid gap-4">
            {[
              { city:"Lisbon", addr:"Rua da Boavista 84 · Príncipe Real" },
              { city:"Porto", addr:"Rua Miguel Bombarda 221" },
              { city:"Milano", addr:"Via della Spiga 5 · by appointment" },
            ].map(l => (
              <div key={l.city} className="glass-nav !bg-background/15 !border-background/20 backdrop-blur-xl px-5 py-4 rounded-sm flex items-center gap-4">
                <MapPin className="size-4 shrink-0" strokeWidth={1.5}/>
                <div className="min-w-0">
                  <p className="font-display text-lg">{l.city}</p>
                  <p className="text-xs text-background/80 truncate">{l.addr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ mini */}
      <section className="py-32 px-6 md:px-10 bg-surface">
        <p className="eyebrow">Frequently asked</p>
        <div className="mt-12 max-w-3xl divide-y divide-line border-y border-line">
          {[
            ["How do I book a private appointment?","Email concierge@pacificdust.com with your city and preferred date."],
            ["Do you ship worldwide?","Yes — DHL Express to 62 countries. Duties included at checkout."],
            ["Do you offer alterations?","Complimentary alterations for the life of the garment at any of our three ateliers."],
          ].map(([q, a]) => (
            <details key={q} className="py-6 group">
              <summary className="cursor-pointer list-none font-display text-xl flex justify-between items-center">{q}<span className="text-2xl leading-none group-open:rotate-45 transition-transform">+</span></summary>
              <p className="mt-4 text-ink-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
