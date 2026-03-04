"use client";

import { Check } from "@phosphor-icons/react";
import RevealOnScroll from "@/components/RevealOnScroll";

const paket = [
  {
    title: "Fast Cleaning",
    price: "Rp25.000",
    desc: "Pembersihan cepat untuk sepatu agar kembali bersih dan segar.",
    features: ["Upper", "Midsole", "Outsole"],
    color: "bg-brand-yellow",
  },
  {
    title: "Deep Cleaning",
    price: "Rp35.000",
    desc: "Pembersihan menyeluruh hingga ke setiap bagian sepatu.",
    features: ["Upper", "Midsole", "Outsole", "Insole"],
    color: "bg-brand-pink",
    popular: true,
  },
  {
    title: "Unyellowing",
    price: "Rp40.000",
    desc: "Perawatan khusus menghilangkan warna kuning pada sol sepatu.",
    features: ["Upper", "Midsole", "Outsole", "Pemutih Upper", "Parfume"],
    color: "bg-brand-cyan",
  },
  {
    title: "Whitening",
    price: "Rp45.000",
    desc: "Pencerahan sepatu putih agar tampak bersih dan seperti baru.",
    features: ["Upper", "Midsole", "Outsole", "Pemutih Upper", "Parfume", "Semir"],
    color: "bg-brand-green",
  },
];

export default function Paket() {
  return (
    <section id="paket" className="bg-brand-dark py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark mb-6">
              Harga Terjangkau
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-brand-cream leading-none">
              Paket Perawatan
              <br />
              <span className="text-brand-yellow">Sepatu Kami</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paket.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.1}>
              <div
                className={`${item.color} rounded-3xl border-2 border-brand-cream shadow-[6px_6px_0px] shadow-brand-yellow p-6 flex flex-col gap-4 hover:-translate-y-2 transition-all duration-200 relative h-full`}
              >
                {item.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-orange text-brand-cream font-bold text-xs px-4 py-1 rounded-full border-2 border-brand-dark uppercase tracking-wide">
                    Terpopuler
                  </div>
                )}

                <div>
                  <h3 className="font-heading text-xl text-brand-dark">{item.title}</h3>
                  <p className="text-3xl font-heading text-brand-dark mt-1">{item.price}</p>
                </div>

                <p className="text-brand-dark/70 text-sm leading-relaxed">{item.desc}</p>

                <ul className="flex flex-col gap-2">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-brand-dark font-semibold">
                      <Check size={16} weight="bold" className="text-brand-dark shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#order"
                  className="mt-auto bg-brand-dark text-brand-cream font-bold px-6 py-3 rounded-full text-center uppercase tracking-wide border-2 border-brand-dark hover:bg-brand-orange transition-colors text-sm"
                >
                  Cuci Sekarang
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}