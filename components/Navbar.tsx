"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { List, X, Sneaker } from "@phosphor-icons/react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import MagneticButton from "./MagneticButton";

const navLinks = [
  { label: "Beranda", href: "#" },
  { label: "Layanan", href: "#layanan" },
  { label: "Paket & Harga", href: "#paket" },
  { label: "Order Online", href: "#order" },
  { label: "Tracking", href: "#tracking" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    // Add small delay for mobile sheet to close before jumping
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
        scrolled ? "bg-brand-orange shadow-lg py-2" : "bg-brand-orange py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
       <Link href="/" className="flex items-center gap-2 font-heading text-3xl text-brand-cream tracking-tight">
  <div className="w-9 h-9 bg-brand-yellow rounded-xl border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark flex items-center justify-center">
    <Sneaker size={20} weight="fill" className="text-brand-dark" />
  </div>
  Clean<span className="text-brand-yellow">Kicks</span>
</Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.label}>
              <MagneticButton>
                <a
                  href={link.href}
                  className="text-sm text-brand-cream hover:text-brand-yellow transition-colors duration-300 ease-in-out font-heading uppercase tracking-wide cursor-pointer px-2 py-1"
                >
                  {link.label}
                </a>
              </MagneticButton>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <MagneticButton
            href="#order"
            className="bg-brand-yellow text-brand-dark font-bold px-6 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark hover:bg-brand-cream transition-colors duration-300 ease-in-out inline-block cursor-pointer"
          >
            Cuci Sekarang
          </MagneticButton>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <button className="text-brand-cream cursor-pointer p-2">
              <List size={28} weight="bold" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full bg-brand-orange border-none [&>button]:hidden">
            <div className="flex flex-col gap-8 mt-8 px-4">

              {/* Mobile Header */}
              <div className="flex justify-between items-center">
                <span className="font-heading text-2xl text-brand-cream">
                  Clean<span className="text-brand-yellow">Kicks</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 bg-brand-yellow text-brand-dark rounded-full border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark flex items-center justify-center hover:bg-brand-cream transition-colors cursor-pointer"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-2xl font-heading text-brand-cream hover:text-brand-yellow transition-colors duration-300 ease-in-out uppercase tracking-wide text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <button
                onClick={() => handleNavClick("#order")}
                className="bg-brand-yellow text-brand-dark font-bold px-6 py-4 rounded-full text-base uppercase tracking-wide border-2 border-brand-dark shadow-[4px_4px_0px] shadow-brand-dark hover:bg-brand-cream transition-all active:translate-y-[2px] active:shadow-none text-center cursor-pointer"
              >
                Cuci Sekarang
              </button>

            </div>
          </SheetContent>
        </Sheet>

      </div>
    </nav>
  );
}