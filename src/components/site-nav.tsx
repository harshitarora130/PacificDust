import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Heart, User, ShoppingBag } from "lucide-react";

const navLinks = [
  { to: "/shop", label: "Shop" },
  { to: "/collections", label: "Collections" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/journal", label: "Journal" },
  { to: "/about", label: "About" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-ink text-background text-[11px] tracking-[0.22em] uppercase py-2.5 text-center relative overflow-hidden">
        <div className="flex marquee-track whitespace-nowrap gap-16">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 shrink-0">
              <span>Complimentary shipping over €300</span>
              <span>·</span>
              <span>New Arrivals — Autumn / Winter 26</span>
              <span>·</span>
              <span>Atelier Milano now open by appointment</span>
              <span>·</span>
              <span>Handcrafted in Portugal & Italy</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>

      <header className={`fixed top-9 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass-nav" : ""}`}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 px-6 md:px-10 py-5">
          <nav className="hidden md:flex items-center gap-8 text-[13px]">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="link-underline hover:text-ink transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
          <Link to="/" className="justify-self-center font-display text-xl md:text-2xl tracking-[-0.02em]">
            Pacific&nbsp;Dust
          </Link>
          <div className="justify-self-end flex items-center gap-5 text-ink">
            <Link to="/search" aria-label="Search" className="hover:opacity-60 transition-opacity"><Search className="size-[18px]" strokeWidth={1.25} /></Link>
            <Link to="/account" aria-label="Account" className="hover:opacity-60 transition-opacity hidden sm:block"><User className="size-[18px]" strokeWidth={1.25} /></Link>
            <Link to="/wishlist" aria-label="Wishlist" className="hover:opacity-60 transition-opacity hidden sm:block"><Heart className="size-[18px]" strokeWidth={1.25} /></Link>
            <Link to="/cart" aria-label="Cart" className="relative hover:opacity-60 transition-opacity">
              <ShoppingBag className="size-[18px]" strokeWidth={1.25} />
              <span className="absolute -top-1.5 -right-2 text-[9px] tracking-normal bg-ink text-background rounded-full size-4 grid place-items-center">2</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
