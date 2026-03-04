"use client";

import { useState } from "react";
import { Plus, Minus } from "@phosphor-icons/react";
import RevealOnScroll from "@/components/RevealOnScroll";

const faqs = [
  {
    q: "Berapa lama proses cuci sepatu?",
    a: "Fast Cleaning 2-3 jam, Deep Cleaning 1 hari, Unyellowing & Whitening 1-2 hari tergantung kondisi sepatu.",
  },
  {
    q: "Apakah ada layanan antar jemput?",
    a: "Ada! Lo bisa pilih antar jemput waktu order. Area Bekasi gratis ongkir, luar Bekasi menyesuaikan jarak.",
  },
  {
    q: "Sepatu apa saja yang bisa dicuci?",
    a: "Semua jenis sepatu — sneakers, boots, formal, sandal, hingga sepatu anak. Konsultasikan dulu kalau lo ragu.",
  },
  {
    q: "Apakah sepatu aman dari kerusakan?",
    a: "100% aman. Kita pake produk khusus yang aman untuk semua material sepatu dan ditangani oleh tenaga profesional.",
  },
  {
    q: "Bagaimana cara cek status order saya?",
    a: "Masuk ke section Tracking di website ini, input kode order yang lo terima via WhatsApp setelah order.",
  },
  {
    q: "Metode pembayaran apa yang tersedia?",
    a: "Transfer bank, QRIS, GoPay, OVO, dan cash untuk yang drop off langsung.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-brand-dark py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-yellow text-brand-dark font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark mb-6">
              FAQ
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-brand-cream leading-none">
              Pertanyaan
              <br />
              <span className="text-brand-yellow">Yang Sering Ditanya</span>
            </h2>
          </div>
        </RevealOnScroll>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <RevealOnScroll key={i} delay={i * 0.05}>
              <div
                className={`rounded-2xl border-2 border-brand-cream/20 overflow-hidden transition-all duration-300 ${
                  open === i ? "bg-brand-yellow border-brand-dark shadow-[4px_4px_0px] shadow-brand-yellow" : "bg-brand-cream/5 hover:bg-brand-cream/10"
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                >
                  <span className={`font-heading text-lg uppercase tracking-wide ${open === i ? "text-brand-dark" : "text-brand-cream"}`}>
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ml-4 transition-colors ${
                    open === i ? "bg-brand-dark border-brand-dark" : "bg-transparent border-brand-cream/40"
                  }`}>
                    {open === i
                      ? <Minus size={16} weight="bold" className="text-brand-yellow" />
                      : <Plus size={16} weight="bold" className="text-brand-cream" />
                    }
                  </div>
                </button>
                {open === i && (
                  <div className="px-6 pb-5">
                    <p className="text-brand-dark/80 text-base leading-relaxed font-semibold">{faq.a}</p>
                  </div>
                )}
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}