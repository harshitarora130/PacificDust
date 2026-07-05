import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import campaign from "@/assets/campaign.jpg";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — Pacific Dust" }, { name: "description", content: "Sign in to your Pacific Dust account." }]}),
  component: Account,
});

function Account() {
  const [mode, setMode] = useState<"in"|"up">("in");
  return (
    <main className="pt-24 grid md:grid-cols-2 min-h-screen">
      <div className="relative hidden md:block">
        <img src={campaign} alt="" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-ink/30"/>
        <div className="relative z-10 p-16 h-full flex flex-col justify-end text-background">
          <p className="eyebrow text-background/70">Members of the house</p>
          <p className="font-display text-5xl mt-6 italic font-light leading-tight">"A quieter way to keep your wardrobe."</p>
        </div>
      </div>

      <div className="p-10 md:p-20 flex items-center">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-6 text-xs tracking-[0.18em] uppercase mb-12">
            <button onClick={() => setMode("in")} className={mode==="in"?"link-underline text-ink":"text-ink-muted"}>Sign in</button>
            <button onClick={() => setMode("up")} className={mode==="up"?"link-underline text-ink":"text-ink-muted"}>Create account</button>
          </div>

          <h1 className="font-display text-5xl">{mode === "in" ? "Welcome back." : "Join the house."}</h1>
          <p className="mt-4 text-ink-muted text-sm">{mode === "in" ? "Your saved pieces, orders and appointments." : "Private previews, atelier invitations and slower correspondence."}</p>

          <form className="mt-12 space-y-8">
            {mode === "up" && (
              <div>
                <label className="eyebrow">Name</label>
                <input className="mt-2 w-full border-b border-line focus:border-ink bg-transparent outline-none py-3 transition-colors"/>
              </div>
            )}
            <div>
              <label className="eyebrow">Email</label>
              <input type="email" placeholder="you@address.com" className="mt-2 w-full border-b border-line focus:border-ink bg-transparent outline-none py-3 placeholder:text-ink-muted/50 transition-colors"/>
            </div>
            <div>
              <label className="eyebrow">Password</label>
              <input type="password" placeholder="••••••••" className="mt-2 w-full border-b border-line focus:border-ink bg-transparent outline-none py-3 placeholder:text-ink-muted/50 transition-colors"/>
              {mode === "in" && <p className="mt-3 text-right text-xs"><a className="link-underline text-ink-muted">Forgot?</a></p>}
            </div>

            <button className="btn-ink w-full">{mode === "in" ? "Sign in →" : "Create account →"}</button>

            <div className="relative py-2 text-center">
              <div className="hairline"/>
              <span className="absolute inset-0 -top-2 mx-auto w-fit bg-background px-4 text-[11px] uppercase tracking-[0.22em] text-ink-muted">or</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="btn-ghost !py-3">Apple</button>
              <button className="btn-ghost !py-3">Google</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
