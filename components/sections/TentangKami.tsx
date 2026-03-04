"use client";

import { Users, Star, Sneaker, Clock } from "@phosphor-icons/react";
import RevealOnScroll from "@/components/RevealOnScroll";
import MagneticButton from "@/components/MagneticButton"; // Pastikan path import benar

const stats = [
  { icon: Users, num: "300+", label: "Pelanggan Puas" },
  { icon: Sneaker, num: "1000+", label: "Sepatu Dicuci" },
  { icon: Star, num: "4.9", label: "Rating Bintang" },
  { icon: Clock, num: "2 Jam", label: "Estimasi Selesai" },
];

const team = [
  {
    name: "Budi",
    role: "Founder & Head Cleaner",
    desc: "Berpengalaman 5 tahun di bidang perawatan sepatu premium.",
    color: "bg-brand-yellow",
    img: "/team/budi.jpg",
  },
  {
    name: "Rina",
    role: "Quality Control",
    desc: "Memastikan setiap sepatu yang keluar memenuhi standar kualitas tertinggi.",
    color: "bg-brand-pink",
    img: "/team/rina.jpg",
  },
  {
    name: "Fadil",
    role: "Customer Service",
    desc: "Siap membantu lo 24/7 dengan pelayanan yang ramah dan responsif.",
    color: "bg-brand-cyan",
    img: "/team/agus.jpg",
  },
];

export default function TentangKami() {
  return (
    <section id="tentang" className="bg-brand-cream py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        <RevealOnScroll>
          <div className="mb-16">
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark mb-6">
              Tentang Kami
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-brand-dark leading-none">
              Dedikasi Kami untuk 
              <br />
              <span className="text-brand-orange">Menjaga Langkah Anda</span>
            </h2>
          </div>
        </RevealOnScroll>

        {/* About text + stats */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <RevealOnScroll delay={0.1}>
            <div className="flex flex-col gap-6">
              <p className="text-brand-dark/70 text-lg leading-relaxed">
                CleanKicks lahir dari passion anak muda Bekasi yang peduli sama penampilan. Kita percaya sepatu bersih bukan cuma soal estetika — itu soal rasa percaya diri.
              </p>
              <p className="text-brand-dark/70 text-lg leading-relaxed">
                Dengan teknik pembersihan profesional dan produk berkualitas, kita pastiin setiap sepatu yang keluar dari tangan kita balik ke kondisi terbaik.
              </p>
              
              {/* FIXED: Ditambahkan MagneticButton dan tag <a> yang benar */}
              <div className="pt-2">
                <MagneticButton
                  href="#order"
                  className="inline-flex items-center gap-2 bg-brand-dark text-brand-cream font-bold px-8 py-4 rounded-full border-2 border-brand-dark shadow-[4px_4px_0px] shadow-brand-dark cursor-pointer hover:bg-brand-orange transition-colors"
                >
                  Mulai Order Sekarang
                </MagneticButton>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <RevealOnScroll key={s.label} delay={i * 0.1}>
                  <div className="bg-brand-dark h-full rounded-3xl border-2 border-brand-dark shadow-[6px_6px_0px] shadow-brand-orange p-6 flex flex-col gap-3">
                    <div className="w-10 h-10 bg-brand-yellow rounded-xl flex items-center justify-center">
                      <Icon size={20} weight="fill" className="text-brand-dark" />
                    </div>
                    <div>
                      <p className="font-heading text-3xl text-brand-yellow">{s.num}</p>
                      <p className="text-brand-cream/60 text-sm font-semibold">{s.label}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* Team */}
        <RevealOnScroll>
          <h3 className="font-heading text-3xl text-brand-dark mb-8">
            Tim <span className="text-brand-orange">Kami</span>
          </h3>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 0.1}>
              <div className={`${t.color} h-full rounded-3xl border-2 border-brand-dark shadow-[6px_6px_0px] shadow-brand-dark overflow-hidden hover:-translate-y-2 transition-all group`}>
                {/* foto placeholder */}
                <div className="w-full h-56 bg-brand-dark/10 flex items-center justify-center border-b-2 border-brand-dark overflow-hidden">
                   {/* Kamu bisa ganti ini dengan <img src={t.img} /> jika filenya sudah ada */}
                   <Users size={60} weight="duotone" className="text-brand-dark/20 group-hover:scale-110 transition-transform duration-500" />
                </div>
                {/* info */}
                <div className="p-6 flex flex-col gap-2">
                  <p className="font-heading text-xl text-brand-dark">{t.name}</p>
                  <p className="text-brand-dark font-bold text-xs uppercase tracking-wider">{t.role}</p>
                  <p className="text-brand-dark/70 text-sm leading-relaxed mt-1">{t.desc}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}