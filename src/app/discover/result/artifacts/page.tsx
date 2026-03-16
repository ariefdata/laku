"use client";

import { useDiscovery } from "@/context/DiscoveryContext";
import { artifacts, Artifact } from "../../../../../lib/artifacts";
import { THEME_COLORS } from "../../../../../lib/theme";
import { Theme } from "../../../../../lib/archetypes";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

export default function ArtifactVariationsPage() {
  const router = useRouter();
  const { state } = useDiscovery();
  const { result, artifactData } = state;
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!result || !artifactData) {
      router.push("/discover/result");
    } else {
      setIsReady(true);
    }
  }, [result, artifactData, router]);

  // Force scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  if (!isReady || !result || !artifactData) return null;

  const themeColors = THEME_COLORS[result.theme as Theme] || THEME_COLORS.void;

  // Only show artifacts from the same family
  const familyArtifacts = artifacts.filter(
    (a: Artifact) =>
      a.family === result.artifact_family &&
      a.id !== artifactData.id
  );

  return (
    <main className="min-h-screen w-full text-[#EDEAE3] py-16 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-16 relative z-10">

        {/* Header */}
        <header className="space-y-6">
          <Link
            href="/discover/result"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Kembali ke Hasil
          </Link>

          <div className="space-y-3">
            <h1 className="font-serif text-4xl md:text-5xl tracking-wide">
              Variasi Artefak
            </h1>

            <p className="text-sm text-gray-500 uppercase tracking-widest font-sans">
              Untuk Arketipe:{" "}
              <span className="text-gray-300">{result.name}</span>
            </p>

            <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
              Setiap arketipe memiliki keluarga simbol tertentu.
              Artefak yang kamu lihat di halaman ini berasal dari keluarga
              simbol yang sama dengan arketipemu.
            </p>
          </div>
        </header>

        {/* Primary Artifact */}
        <section className="space-y-6 border border-white/10 bg-white/[0.03] p-8 md:p-10 rounded-sm">
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-gray-500">
              Artefak yang muncul pada hasilmu
            </h3>

            <h2 className="font-serif text-3xl">{artifactData.name}</h2>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 text-center">
            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-gray-500">
                Batu
              </div>
              <div className="text-sm text-gray-300">{artifactData.stone}</div>
            </div>

            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-gray-500">
                Tali
              </div>
              <div className="text-sm text-gray-300">{artifactData.cord}</div>
            </div>

            <div className="space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-gray-500">
                Pola
              </div>
              <div className="text-sm text-gray-300">{artifactData.pattern}</div>
            </div>
          </div>

          <p className="font-serif italic text-gray-400 leading-relaxed">
            "{artifactData.meaning}"
          </p>
        </section>

        {/* Artifact Variations */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {familyArtifacts.map((art, idx) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              className="p-8 border border-white/5 bg-white/[0.02] rounded-sm flex flex-col gap-6 hover:bg-white/[0.05] transition-all duration-500 group"
            >
              <div className="flex justify-between items-start">
                <h4 className="font-serif text-2xl group-hover:text-white transition-colors">
                  {art.name}
                </h4>

                <span className="text-[9px] uppercase tracking-[0.2em] px-2 py-1 border border-white/10 text-gray-600 rounded-sm">
                  {art.family}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/5">
                <div className="space-y-1">
                  <div className="text-[8px] uppercase tracking-widest text-gray-600">
                    Batu
                  </div>
                  <div className="text-[11px] font-sans text-gray-300">
                    {art.stone}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[8px] uppercase tracking-widest text-gray-600">
                    Tali
                  </div>
                  <div className="text-[11px] font-sans text-gray-300">
                    {art.cord}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[8px] uppercase tracking-widest text-gray-600">
                    Pola
                  </div>
                  <div className="text-[11px] font-sans text-gray-300">
                    {art.pattern}
                  </div>
                </div>
              </div>

              <p className="text-sm font-serif italic text-gray-400 leading-relaxed">
                "{art.meaning}"
              </p>
            </motion.div>
          ))}
        </section>

        {/* Footer */}
        <footer className="text-center pt-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-600">
            Simbol ini sering dipilih oleh orang dengan arketipe seperti milikmu
          </p>
        </footer>
      </div>
    </main>
  );
}