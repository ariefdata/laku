"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-6 md:p-12 text-[#F0F0F0] relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto space-y-16 text-center"
      >
        {/* HERO SECTION */}
        <section className="space-y-6">
          <h1 className="font-serif text-4xl md:text-5xl tracking-wide leading-tight">
            Tidak Semua Orang Bergerak dengan Cara yang Sama
          </h1>
          <p className="text-sm md:text-base text-gray-400 font-sans tracking-wide leading-relaxed max-w-md mx-auto">
            Laku adalah sistem identity discovery berbasis kalender Jawa yang membantu kamu melihat pola bagaimana kamu bergerak di dalam hidup.
          </p>
        </section>

        <div className="laku-divider" />

        {/* CONTEXT SECTION */}
        <section className="space-y-6">
          <p className="text-sm md:text-base text-gray-300 font-sans tracking-wide leading-relaxed">
            Sistem ini terinspirasi dari ilmu titen dalam tradisi Jawa yang mengamati pola waktu dan kecenderungan manusia selama ratusan tahun.
          </p>
          <p className="text-sm md:text-base text-gray-400 font-sans tracking-wide leading-relaxed italic opacity-80">
            Bukan untuk meramal masa depan, melainkan untuk memahami bagaimana kamu bergerak di dalam hidup.
          </p>
        </section>

        <div className="laku-divider" />

        {/* CTA SECTION */}
        <div className="pt-4 flex flex-col items-center space-y-6">
          <Link 
            href="/discover/birthdate"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-[#F0F0F0] text-black hover:bg-white transition-all duration-500 rounded-sm font-medium tracking-[0.2em] text-xs uppercase"
          >
            Mulai Menemukan Pola Dirimu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 font-sans">
            Sebuah Perjalanan Refleksi
          </p>
        </div>
      </motion.div>
    </main>
  );
}


