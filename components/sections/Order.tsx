"use client";

import { useState } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import RevealOnScroll from "@/components/RevealOnScroll";

const layananOptions = ["Fast Cleaning", "Deep Cleaning", "Unyellowing", "Whitening"];
const pengirimanOptions = ["Antar Jemput", "Drop Off"];

export default function Order() {
  const [form, setForm] = useState({
    nama: "",
    hp: "",
    layanan: "",
    pengiriman: "",
    alamat: "",
    catatan: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const msg = `Halo CleanKicks! Saya mau order:%0A%0A
Nama: ${form.nama}%0A
No HP: ${form.hp}%0A
Layanan: ${form.layanan}%0A
Pengiriman: ${form.pengiriman}%0A
${form.pengiriman === "Antar Jemput" ? `Alamat: ${form.alamat}%0A` : ""}
${form.catatan ? `Catatan: ${form.catatan}` : ""}`;

    window.open(`https://wa.me/6281234567890?text=${msg}`, "_blank");
  };

  const isValid = form.nama && form.hp && form.layanan && form.pengiriman;

  return (
    <section id="order" className="bg-brand-cream py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <RevealOnScroll>
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-cream font-bold px-4 py-2 rounded-full text-sm uppercase tracking-wide border-2 border-brand-dark shadow-[3px_3px_0px] shadow-brand-dark mb-6">
              Order Sekarang
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-brand-dark leading-none">
              Cuci Sepatu
              <br />
              <span className="text-brand-orange">Gampang Banget</span>
            </h2>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="bg-brand-dark rounded-3xl border-2 border-brand-dark shadow-[8px_8px_0px] shadow-brand-orange p-8 flex flex-col gap-6">

            {/* Nama */}
            <div className="flex flex-col gap-2">
              <label className="font-heading text-brand-cream uppercase text-sm tracking-wide">Nama Lengkap</label>
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Dimas Rachmadika"
                className="bg-brand-cream text-brand-dark font-semibold px-4 py-3 rounded-2xl border-2 border-brand-dark focus:outline-none focus:border-brand-yellow transition-colors"
              />
            </div>

            {/* No HP */}
            <div className="flex flex-col gap-2">
              <label className="font-heading text-brand-cream uppercase text-sm tracking-wide">No WhatsApp</label>
              <input
                name="hp"
                value={form.hp}
                onChange={handleChange}
                placeholder="08xxxxxxxxxx"
                className="bg-brand-cream text-brand-dark font-semibold px-4 py-3 rounded-2xl border-2 border-brand-dark focus:outline-none focus:border-brand-yellow transition-colors"
              />
            </div>

            {/* Layanan */}
            <div className="flex flex-col gap-2">
              <label className="font-heading text-brand-cream uppercase text-sm tracking-wide">Pilih Layanan</label>
              <select
                name="layanan"
                value={form.layanan}
                onChange={handleChange}
                className="bg-brand-cream text-brand-dark font-semibold px-4 py-3 rounded-2xl border-2 border-brand-dark focus:outline-none focus:border-brand-yellow transition-colors cursor-pointer"
              >
                <option value="">-- Pilih Layanan --</option>
                {layananOptions.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {/* Pengiriman */}
            <div className="flex flex-col gap-2">
              <label className="font-heading text-brand-cream uppercase text-sm tracking-wide">Metode Pengiriman</label>
              <div className="flex gap-4">
                {pengirimanOptions.map((p) => (
                  <button
                    key={p}
                    onClick={() => setForm({ ...form, pengiriman: p })}
                    className={`flex-1 py-3 rounded-2xl border-2 border-brand-dark font-heading uppercase text-sm tracking-wide transition-colors cursor-pointer ${
                      form.pengiriman === p
                        ? "bg-brand-yellow text-brand-dark shadow-[3px_3px_0px] shadow-brand-yellow"
                        : "bg-transparent text-brand-cream hover:bg-white/10"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Alamat - kondisional */}
            {form.pengiriman === "Antar Jemput" && (
              <div className="flex flex-col gap-2">
                <label className="font-heading text-brand-cream uppercase text-sm tracking-wide">Alamat Lengkap</label>
                <textarea
                  name="alamat"
                  value={form.alamat}
                  onChange={handleChange}
                  placeholder="Jl. Contoh No. 123, Bekasi..."
                  rows={3}
                  className="bg-brand-cream text-brand-dark font-semibold px-4 py-3 rounded-2xl border-2 border-brand-dark focus:outline-none focus:border-brand-yellow transition-colors resize-none"
                />
              </div>
            )}

            {/* Catatan */}
            <div className="flex flex-col gap-2">
              <label className="font-heading text-brand-cream uppercase text-sm tracking-wide">Catatan (Opsional)</label>
              <textarea
                name="catatan"
                value={form.catatan}
                onChange={handleChange}
                placeholder="Kondisi sepatu, warna, dll..."
                rows={2}
                className="bg-brand-cream text-brand-dark font-semibold px-4 py-3 rounded-2xl border-2 border-brand-dark focus:outline-none focus:border-brand-yellow transition-colors resize-none"
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!isValid}
              className={`flex items-center justify-center gap-3 py-4 rounded-2xl border-2 border-brand-dark font-heading text-lg uppercase tracking-wide transition-all cursor-pointer ${
                isValid
                  ? "bg-brand-yellow text-brand-dark shadow-[4px_4px_0px] shadow-brand-yellow hover:-translate-y-1 hover:shadow-[6px_6px_0px]"
                  : "bg-brand-cream/20 text-brand-cream/40 cursor-not-allowed"
              }`}
            >
              <WhatsappLogo size={24} weight="fill" />
              Order via WhatsApp
            </button>

          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}