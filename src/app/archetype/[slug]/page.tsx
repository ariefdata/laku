"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { archetypes, Archetype } from "../../../../lib/archetypes";
import { THEME_COLORS } from "../../../../lib/theme";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ShareableArchetypePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [result, setResult] = useState<Archetype | null>(null);

  useEffect(() => {
    if (slug) {
      const found = archetypes.find(a => a.id === slug);
      setResult(found || null);
    }
  }, [slug]);

  if (!result) return (
      <div className="min-h-screen w-full bg-black text-white flex items-center justify-center p-6 text-center">
          <p className="font-sans tracking-wide">Arketipe tidak ditemukan.</p>
      </div>
  );

  const themeColors = THEME_COLORS[result.theme] || THEME_COLORS.void;

  return (
    <main className={`min-h-screen w-full ${themeColors.bg} ${themeColors.text} flex flex-col items-center p-6 md:p-12 transition-colors duration-1000 ease-in-out`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="w-full max-w-3xl mx-auto py-12 flex flex-col gap-16"
      >
        <header className="text-center space-y-4">
          <h3 className="uppercase tracking-[0.2em] text-xs font-sans text-white/50">Arketipe Terungkap</h3>
          <h1 className="font-serif text-5xl md:text-6xl tracking-wide">{result.name}</h1>
        </header>

        {/* 2. Mirror Insight */}
        <section className="text-center">
            <p className="text-base md:text-lg font-sans leading-relaxed tracking-wide text-white/60 max-w-2xl mx-auto italic">
              "{result.mirror_narrative}"
            </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
                <h4 className="font-sans uppercase tracking-[0.15em] text-xs text-white/50">Sinyal Identitas</h4>
                <p className="font-sans text-sm leading-relaxed text-white/80">{result.identity_signal}</p>
            </div>
            <div className="space-y-3">
                <h4 className="font-sans uppercase tracking-[0.15em] text-xs text-white/50">Ketegangan Internal</h4>
                <p className="font-sans text-sm leading-relaxed text-white/80">{result.inner_tension}</p>
            </div>
            <div className="space-y-3">
                <h4 className="font-sans uppercase tracking-[0.15em] text-xs text-white/50">Arah Berkembang</h4>
                <p className="font-sans text-sm leading-relaxed text-white/80">{result.growth_direction}</p>
            </div>
        </section>

        <div className="w-16 h-[1px] bg-white/20 mx-auto" />

        <section className="text-center space-y-6 pb-12">
            <p className="font-sans text-sm tracking-wide text-white/50 uppercase">
                Temukan arketipe hidupmu sendiri
            </p>
            <Link 
              href="/"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-all duration-300 rounded-sm font-medium tracking-wider text-sm uppercase"
            >
              Mulai Laku
              <ArrowRight className="w-4 h-4" />
            </Link>
        </section>
      </motion.div>
    </main>
  );
}
