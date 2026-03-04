"use client";

import { useState } from "react";
import { MagnifyingGlass, Package, Wrench, CheckCircle, Truck } from "@phosphor-icons/react";
import RevealOnScroll from "@/components/RevealOnScroll";

const dummyOrders: Record<string, { status: number; nama: string; layanan: string }> = {
  "CK001": { status: 0, nama: "Budi Santoso", layanan: "Fast Cleaning" },
  "CK002": { status: 1, nama: "Rina Dewi", layanan: "Deep Cleaning" },
  "CK003": { status: 2, nama: "Ahmad Fauzi", layanan: "Unyellowing" },
  "CK004": { status: 3, nama: "Sari Indah", layanan: "Whitening" },
};

const steps = [
  { icon: Package, label: "Order Diterima" },
  { icon: Wrench, label: "Sedang Dicuci" },
  { icon: CheckCircle, label: "Selesai" },
  { icon: Truck, label: "Siap Diambil" },
];

export default function Tracking() {
  const [input, setInput] = useState("");
  // Fixed state type to handle the "notfound" string correctly
  const [result, setResult] = useState<typeof dummyOrders[string] | null | "notfound">(null);
  const [lastCheckedId, setLastCheckedId] = useState("");

  const handleTrack = () => {
    if (!input.trim()) return;
    const order = dummyOrders[input.toUpperCase()];
    setResult(order ?? "notfound");
    setLastCheckedId(input.toUpperCase());
  };

  return (
    <section id="tracking" className="bg-brand-orange py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-dark text-brand-cream font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark mb-6">
              Cek Status
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-brand-cream leading-none">
              Tracking
              <br />
              <span className="text-brand-yellow">Order Lo</span>
            </h2>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="flex gap-3 mb-8">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              placeholder="Masukkan kode order (contoh: CK001)"
              className="flex-1 bg-brand-cream text-brand-dark font-semibold px-5 py-4 rounded-2xl border-2 border-brand-dark focus:outline-none focus:border-brand-yellow transition-colors"
            />
            <button
              onClick={handleTrack}
              className="bg-brand-yellow text-brand-dark font-bold px-6 py-4 rounded-2xl border-2 border-brand-dark shadow-[4px_4px_0px] shadow-brand-dark hover:-translate-y-1 active:translate-y-0 transition-all cursor-pointer flex items-center gap-2"
            >
              <MagnifyingGlass size={20} weight="bold" />
              Cek
            </button>
          </div>
        </RevealOnScroll>

        {result && result !== "notfound" && (
          <RevealOnScroll>
            <div className="bg-brand-dark rounded-3xl border-2 border-brand-cream shadow-[8px_8px_0px] shadow-brand-yellow p-8 flex flex-col gap-8">
              <div>
                <p className="text-brand-cream/60 text-sm font-semibold uppercase tracking-wide">Order ID</p>
                <p className="font-heading text-brand-yellow text-2xl">{lastCheckedId}</p>
                <p className="text-brand-cream font-semibold mt-1">{result.nama} — {result.layanan}</p>
              </div>

              {/* Progress Tracker with Line */}
              <div className="relative flex items-center justify-between gap-2">
                {/* Visual Line Background */}
                <div className="absolute top-6 left-0 w-full h-0.5 bg-brand-cream/10 -z-0" />
                
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  const isActive = i === result.status;
                  const isDone = i < result.status;
                  
                  return (
                    <div key={step.label} className="relative z-10 flex flex-col items-center gap-3 flex-1">
                      <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                        isActive ? "bg-brand-yellow border-brand-dark scale-110 shadow-[0_0_15px_rgba(255,230,0,0.3)]" :
                        isDone ? "bg-green-500 border-brand-dark" : "bg-brand-dark border-brand-cream/20"
                      }`}>
                        <Icon 
                          size={22} 
                          weight={isActive || isDone ? "bold" : "regular"} 
                          className={isActive || isDone ? "text-brand-dark" : "text-brand-cream/40"} 
                        />
                      </div>
                      <p className={`text-[10px] md:text-xs font-bold text-center uppercase tracking-tighter md:tracking-wide ${
                        isActive ? "text-brand-yellow" : isDone ? "text-green-500" : "text-brand-cream/40"
                      }`}>
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        )}

        {result === "notfound" && (
          <RevealOnScroll>
            <div className="bg-brand-dark rounded-3xl border-2 border-brand-yellow p-8 text-center shadow-[8px_8px_0px] shadow-brand-dark">
              <p className="font-heading text-brand-yellow text-2xl">Order Gak Ada, Sob!</p>
              <p className="text-brand-cream/60 mt-2">Coba cek lagi kodenya, siapa tahu typo.</p>
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}