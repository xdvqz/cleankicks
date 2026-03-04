"use client";

import { Sneaker, InstagramLogo, WhatsappLogo, TiktokLogo } from "@phosphor-icons/react";
import MagneticButton from "@/components/MagneticButton"; // Kita gunakan lagi agar interaksi seragam

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t-2 border-brand-cream/10 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand & Socials */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-brand-yellow rounded-xl border-2 border-brand-dark flex items-center justify-center">
                  <Sneaker size={20} weight="fill" className="text-brand-dark" />
                </div>
                <span className="font-heading text-2xl text-brand-cream">
                  Clean<span className="text-brand-yellow">Kicks</span>
                </span>
              </div>
              <p className="text-brand-cream/50 text-sm leading-relaxed max-w-xs">
                Layanan perawatan sepatu profesional berbasis di Bekasi. Kami mengutamakan kualitas dan ketelitian untuk setiap pasang langkah Anda.
              </p>
            </div>

            <div className="flex gap-3 mt-2">
              {[
                { icon: InstagramLogo, href: "https://instagram.com" },
                { icon: WhatsappLogo, href: "https://wa.me/yournumber" },
                { icon: TiktokLogo, href: "https://tiktok.com" },
              ].map(({ icon: Icon, href }, i) => (
                <a 
                  key={i} 
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-brand-cream/5 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-brand-dark transition-all text-brand-cream border border-brand-cream/10 hover:border-brand-yellow hover:-translate-y-1"
                >
                  <Icon size={18} weight="fill" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigasi */}
          <div className="flex flex-col gap-4">
            <p className="font-heading text-brand-cream uppercase tracking-wide">Navigasi</p>
            <div className="grid grid-cols-1 gap-2">
              {[
                { label: "Beranda", href: "#" },
                { label: "Layanan", href: "#layanan" },
                { label: "Paket & Harga", href: "#paket" },
                { label: "Order Online", href: "#order" },
                { label: "Tracking", href: "#tracking" },
                { label: "Tentang Kami", href: "#tentang" },
                { label: "FAQ", href: "#faq" },
              ].map((link) => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  className="text-brand-cream/50 hover:text-brand-yellow transition-colors text-sm font-medium w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact & CTA */}
          <div className="flex flex-col gap-4">
            <p className="font-heading text-brand-cream uppercase tracking-wide">Kontak Kami</p>
            <div className="flex flex-col gap-2">
              <p className="text-brand-cream/50 text-sm italic font-medium">Bekasi, Jawa Barat, Indonesia</p>
              <p className="text-brand-cream/50 text-sm hover:text-brand-yellow transition-colors cursor-pointer">0812-xxxx-xxxx</p>
              <p className="text-brand-cream/50 text-sm hover:text-brand-yellow transition-colors cursor-pointer">hello@cleankicks.com</p>
            </div>
            
            <div className="mt-4">
              <MagneticButton
                href="#order"
                className="bg-brand-yellow text-brand-dark font-bold px-6 py-3 rounded-full border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark hover:bg-brand-cream transition-all text-sm uppercase tracking-wide inline-block"
              >
                Mulai Perawatan
              </MagneticButton>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-cream/30 text-xs">© 2026 CleanKicks. Hak Cipta Dilindungi.</p>
          <p className="text-brand-cream/30 text-xs">Handcrafted with Passion in Bekasi ⚡</p>
        </div>
      </div>
    </footer>
  );
}