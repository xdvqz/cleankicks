"use client";

import { Lightning, Sparkle, Sun, Drop } from "@phosphor-icons/react";
import RevealOnScroll from "@/components/RevealOnScroll";

const layanan = [
  {
    icon: Lightning,
    title: "Fast Cleaning",
    desc: "Pembersihan cepat untuk sepatu agar kembali bersih dan segar dalam waktu singkat.",
    color: "bg-brand-yellow",
  },
  {
    icon: Drop,
    title: "Deep Cleaning",
    desc: "Pembersihan menyeluruh hingga ke setiap bagian sepatu untuk hasil yang lebih maksimal.",
    color: "bg-brand-pink",
  },
  {
    icon: Sparkle,
    title: "Unyellowing",
    desc: "Perawatan khusus untuk menghilangkan warna kuning pada sol sepatu agar kembali putih.",
    color: "bg-brand-cyan",
  },
  {
    icon: Sun,
    title: "Whitening",
    desc: "Layanan pencerahan sepatu putih agar tampak bersih, fresh, dan seperti baru kembali.",
    color: "bg-brand-green",
  },
];

export default function Layanan() {
  return (
    <section id="layanan" className="bg-brand-cream py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark mb-6">
              Layanan Kami
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-brand-dark leading-none">
              Layanan Perawatan
              <br />
              <span className="text-brand-orange">Sepatu Profesional</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {layanan.map((item, i) => {
            const Icon = item.icon;
            return (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <div
                  className={`${item.color} rounded-3xl border-2 border-brand-dark shadow-[6px_6px_0px] shadow-brand-dark p-6 flex flex-col gap-4 hover:-translate-y-2 hover:shadow-[8px_8px_0px] transition-all duration-200 h-full`}
                >
                  <div className="w-12 h-12 bg-brand-dark rounded-2xl flex items-center justify-center">
                    <Icon size={24} weight="fill" className="text-brand-cream" />
                  </div>
                  <h3 className="font-heading text-xl text-brand-dark">{item.title}</h3>
                     <p className="text-brand-dark/70 text-sm leading-relaxed">{item.desc}</p>
                  
                  <a
                    href="#paket"
                    className="mt-auto inline-flex items-center gap-1 text-brand-dark font-bold text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
                  >
                    Cek layanan
                  </a>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}