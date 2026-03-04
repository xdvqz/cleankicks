"use client";

import { Lightning, SealCheck, Tag, Sneaker } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import TextScramble from "@/components/TextScramble";
import MagneticButton from "../MagneticButton";

const stats = [
  { num: "300+", label: "Pelanggan Puas" },
  { num: "1000+", label: "Sepatu Dicuci" },
  { num: "4.9", label: "Rating" },
];

export default function Hero() {
  return (
    <section className="min-h-screen bg-brand-orange pt-16 flex items-center overflow-hidden relative">
      <div className="absolute top-20 left-10 w-32 h-32 bg-brand-yellow rounded-full opacity-40 blur-2xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-brand-pink rounded-full opacity-30 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-brand-cyan rounded-full opacity-20 blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full py-20">

        {/* Left */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex w-fit items-center gap-2 bg-brand-yellow text-brand-dark font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark"
          >
            #1 Laundry Sepatu Bekasi
          </motion.div>

          <h1 className="font-heading text-6xl md:text-7xl text-brand-cream leading-none tracking-tight">
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Bikin
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Sepatu
            </motion.span>
            <motion.span
              className="block text-brand-yellow"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <TextScramble text="Lo Kinclong!" delay={0.4} />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-brand-cream text-lg font-semibold max-w-md opacity-90"
          >
            Dibersihkan dengan teknik khusus biar sepatu lo tetap fresh, nyaman, dan tahan lama. Dijamin puas!
          </motion.p>

      <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.7 }}
  className="flex flex-wrap gap-4 mt-2"
>
  <MagneticButton
    href="#order"
    className="bg-brand-yellow text-brand-dark font-bold px-8 py-4 rounded-full text-lg uppercase tracking-wide border-2 border-brand-dark shadow-[4px_4px_0px] shadow-brand-dark hover:-translate-y-1 transition-all inline-block"
  >
    Cuci Sekarang
  </MagneticButton>
  <MagneticButton
    href="#tracking"
    className="bg-transparent text-brand-cream font-bold px-8 py-4 rounded-full text-lg uppercase tracking-wide border-2 border-brand-cream hover:bg-white/10 transition-all inline-block"
  >
    Cek Status
  </MagneticButton>
</motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="flex gap-8 mt-4"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-brand-yellow font-heading text-2xl">{s.num}</p>
                <p className="text-brand-cream text-xs font-semibold opacity-80">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 }}
          className="relative flex justify-center items-center"
        >
          <div className="w-80 h-80 md:w-96 md:h-96 bg-brand-yellow rounded-full border-4 border-brand-dark shadow-[8px_8px_0px] shadow-brand-dark flex items-center justify-center">
            <Sneaker size={180} weight="fill" className="text-brand-dark" />
          </div>

          <div className="absolute -top-4 -right-4 bg-brand-pink text-brand-dark font-bold text-xs px-3 py-2 rounded-full border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark rotate-12 flex items-center gap-1">
            <Lightning size={14} weight="fill" />
            FAST
          </div>
          <div className="absolute bottom-8 -left-4 bg-brand-cyan text-brand-dark font-bold text-xs px-3 py-2 rounded-full border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark -rotate-6 flex items-center gap-1">
            <SealCheck size={14} weight="fill" />
            TRUSTED
          </div>
          <div className="absolute top-1/2 -right-8 bg-brand-green text-brand-dark font-bold text-xs px-3 py-2 rounded-full border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark rotate-6 flex items-center gap-1">
            <Tag size={14} weight="fill" />
            MURAH
          </div>
        </motion.div>

      </div>
    </section>
  );
}