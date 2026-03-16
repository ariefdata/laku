"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useDiscovery } from "@/context/DiscoveryContext";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";


const HARI_MAP: Record<string, string> = {
  Sunday: "Minggu",
  Monday: "Senin",
  Tuesday: "Selasa",
  Wednesday: "Rabu",
  Thursday: "Kamis",
  Friday: "Jumat",
  Saturday: "Sabtu"
};

import { THEME_COLORS } from "../../../../lib/theme";
import { Theme } from "../../../../lib/archetypes";
import { resolveAccentContrast } from "../../../../lib/ui/contrast";

export default function ResultPage() {
  const router = useRouter();
  const { state, setResultData, setTheme } = useDiscovery();
  const { result, wukuData, artifactData, rawWeton } = state;
  const [copied, setCopied] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!result) {
      // Try to recover from sessionStorage
      const saved = sessionStorage.getItem("laku_result");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setResultData(parsed.archetype, parsed.wuku, parsed.artifact, parsed.rawWeton);
          setTheme(parsed.theme);
        } catch (e) {
          console.error("Failed to parse saved result", e);
          router.push("/discover/birthdate");
        }
      } else {
        // Both context and session storage are empty
        router.push("/discover/birthdate");
      }
    }
    // Only set ready when we either have the result or have checked session storage
    // We intentionally don't set it to false again to avoid flickering
    requestAnimationFrame(() => setIsReady(true));
  }, [result, router, setResultData, setTheme]);

  const handleCopy = () => {
    if (result) {
      const shareUrl = typeof window !== "undefined" ? window.location.origin : "https://laku.studio";
      const text = `Aku baru menemukan arketipeku di Laku: ${result.name}.\n"${result.identity_hook}"\n\nCek arketipe hidupmu di: ${shareUrl}`;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };



  useEffect(() => {
    if (result || wukuData || artifactData || rawWeton) {
      console.log("Archetype result from context:", { result, wukuData, artifactData });
      if (rawWeton) {
        console.log("Result weton:", { hari: rawWeton.hari, pasaran: rawWeton.pasaran, wuku: rawWeton.wuku });
      }
    }
  }, [result, wukuData, artifactData, rawWeton]);

  if (!isReady || !result || !wukuData || !artifactData || !rawWeton) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center text-neutral-400 font-sans tracking-wide">
        Memuat hasil arketipe...
      </div>
    );
  }

  const themeColors = THEME_COLORS[result.theme as Theme] || THEME_COLORS.void;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-2xl mx-auto py-16 px-6 flex flex-col gap-16 font-sans"
    >
      <motion.header variants={itemVariants} className="text-center space-y-4">
        <h3 className={`uppercase tracking-[0.25em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-70`}>Arketipe Terungkap</h3>
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-serif italic text-[#EDEAE3]/80">{result.identity_hook}</h2>
          <h1 className="font-serif text-5xl md:text-6xl tracking-wide uppercase">{result.name}</h1>
        </div>
      </motion.header>

      {/* Behavioral Trigger - Life Experience Memory */}
      <motion.section variants={itemVariants} className="text-center mt-[-2rem]">
        <p className="text-lg md:text-xl font-serif italic text-[#EDEAE3]/90 max-w-sm mx-auto leading-relaxed">
          &ldquo;{result.behavioral_trigger}&rdquo;
        </p>
      </motion.section>

      {/* Recognition Moment - Social Dialog (Perception vs Reality) */}
      <motion.section variants={itemVariants} className="text-center mt-[-1rem]">
        <p className="text-base md:text-lg font-serif italic text-[#EDEAE3]/50 max-w-md mx-auto leading-relaxed px-4">
          {result.recognition_moment}
        </p>
      </motion.section>

      <div className="space-y-16 mt-8">
        
        {/* 2. Mirror Insight */}
        <motion.section variants={itemVariants} className="text-center">
            <p className="text-lg md:text-xl font-serif leading-relaxed tracking-wide text-[#EDEAE3]/90 max-w-xl mx-auto italic">
              "{result.mirror_narrative}"
            </p>
        </motion.section>

        {/* Divider */}
        <motion.div variants={itemVariants} className="w-12 h-[1px] bg-[#EDEAE3]/10 mx-auto" />

        {/* 2b. Discovery Reflection */}
        {state.discoveryAnswers && state.discoveryAnswers.length > 0 && (
          <motion.section variants={itemVariants} className="text-center space-y-6 px-6">
            <h3 className={`uppercase tracking-[0.2em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-60`}>Refleksi Jawabanmu</h3>
            
            <div className="space-y-4 max-w-md mx-auto relative group">
              <div className="absolute -inset-4 bg-white/[0.02] rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative">
                <p className="text-[#EDEAE3]/90 text-sm md:text-base font-serif italic leading-relaxed">
                  "Dari jawabanmu terlihat bahwa {
                    (() => {
                      const a1 = state.discoveryAnswers[0];
                      const a2 = state.discoveryAnswers[1];
                      const a3 = state.discoveryAnswers[2];
                      
                      let text = "";
                      if (a1 === "A") text += "kamu memiliki pendirian yang sangat teguh pada prinsipmu sendiri. ";
                      else if (a1 === "B") text += "kamu sangat peka dalam membaca situasi sosial di sekitarmu. ";
                      else if (a1 === "C") text += "kamu adalah penggerak yang tidak suka menunggu lama untuk bertindak. ";
                      else if (a1 === "D") text += "kehadiranmu cenderung membawa ketenangan bagi orang lain. ";

                      if (a2 === "A") text += "Saat situasi mulai kacau, kamu memilih untuk tenang dan mengamati pola sebelum mengambil keputusan. ";
                      else if (a2 === "B") text += "Dalam tekanan, kamu justru semakin termotivasi untuk langsung beraksi nyata. ";
                      else if (a2 === "C") text += "Fokus utamamu adalah menjaga agar tim tetap solid meski dalam krisis. ";
                      else if (a2 === "D") text += "Matamu sangat jeli melihat celah logika yang bisa diperbaiki di tengah kebingungan. ";

                      if (a3 === "A") text += "Strategi terbaikmu adalah membangun pondasi yang kuat agar tidak mudah goyah.";
                      else if (a3 === "B") text += "Kamu paling lihai menggunakan jaringan pertemanan untuk membuka pintu peluang.";
                      else if (a3 === "C") text += "Kamu selalu punya cara kreatif yang di luar kotak pikiran orang kebanyakan.";
                      else if (a3 === "D") text += "Ketekunanmu menunggu waktu yang tepat adalah senjata rahasia keberhasilanmu.";

                      return text;
                    })()
                  }"
                </p>
                <p className="text-[#EDEAE3]/40 text-[10px] tracking-widest uppercase font-sans pt-6">
                  Pola perilaku ini mengarah pada arketipe <span className="text-[#EDEAE3]/80 font-bold">{result.name}</span>.
                </p>
              </div>
            </div>
          </motion.section>
        )}

        {/* Divider */}
        <motion.div variants={itemVariants} className="w-12 h-[1px] bg-[#EDEAE3]/10 mx-auto" />

        {/* 3. Weton Identity */}
        <motion.section variants={itemVariants} className="text-center space-y-8">
          <h3 className={`uppercase tracking-[0.2em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-60`}>Identitas Waktu</h3>
          <div className="flex justify-center gap-12 md:gap-20">
            <div className="space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#EDEAE3]/40">Hari</div>
              <div className="text-xl font-serif text-[#EDEAE3]/90">{HARI_MAP[rawWeton.hari] || rawWeton.hari}</div>
            </div>
            <div className="space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#EDEAE3]/40">Pasaran</div>
              <div className="text-xl font-serif text-[#EDEAE3]/90">{rawWeton.pasaran}</div>
            </div>
            <div className="space-y-3">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#EDEAE3]/40">Wuku</div>
              <div className="text-xl font-serif text-[#EDEAE3]/90">{rawWeton.wuku}</div>
            </div>
          </div>
        </motion.section>

        {/* Divider */}
        <motion.div variants={itemVariants} className="w-12 h-[1px] bg-[#EDEAE3]/10 mx-auto" />

        {/* 4. Life Motion (Wuku Phase) */}
        <motion.section variants={itemVariants} className="space-y-8 text-center">
          <h3 className={`uppercase tracking-[0.2em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-60`}>Fase Gerak Kehidupanmu</h3>
          <div className="flex flex-col items-center gap-3">
            <h4 className="font-serif text-3xl">{wukuData.name}</h4>
            <span className="inline-block px-3 py-1 bg-[#EDEAE3]/5 border border-[#EDEAE3]/10 text-[10px] tracking-widest uppercase rounded-sm mb-2 text-[#EDEAE3]/60">
                {wukuData.life_motion}
            </span>
            <p className="font-sans text-sm leading-relaxed text-[#EDEAE3]/70 max-w-md">
                {wukuData.description}
            </p>
          </div>
        </motion.section>

        {/* 5. Potensi, Dinamika, Arah */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left pt-6">
            <div className="space-y-4">
                <h4 className={`font-sans uppercase tracking-[0.15em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-70`}>Sinyal Identitas</h4>
                <p className="font-serif text-sm leading-relaxed text-[#EDEAE3]/80">{result.identity_signal}</p>
            </div>
            <div className="space-y-4">
                <h4 className={`font-sans uppercase tracking-[0.15em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-70`}>Ketegangan Internal</h4>
                <p className="font-serif text-sm leading-relaxed text-[#EDEAE3]/80">{result.inner_tension}</p>
            </div>
            <div className="space-y-4">
                <h4 className={`font-sans uppercase tracking-[0.15em] text-[10px] ${resolveAccentContrast(true, themeColors.accent)} opacity-70`}>Arah Berkembang</h4>
                <p className="font-serif text-sm leading-relaxed text-[#EDEAE3]/80">{result.growth_direction}</p>
            </div>
        </motion.section>

        {/* Divider */}
        <motion.div variants={itemVariants} className="w-12 h-[1px] bg-[#EDEAE3]/10 mx-auto mt-8" />

        {/* 6. Artifact Symbol */}
        <motion.section variants={itemVariants} className="space-y-8 pt-4 pb-12">
            <div className="text-center">
                <h3 className="uppercase tracking-[0.2em] text-[10px] text-[#EDEAE3]/40 mb-3">Simbol Identitas</h3>
            </div>
            
            <div className="flex flex-col items-center p-8 md:p-10 border border-[#EDEAE3]/10 rounded-sm bg-gradient-to-b from-white/[0.02] to-transparent relative overflow-hidden">
                <h4 className="font-serif text-3xl mb-8">{artifactData.name}</h4>
                
                <div className="grid grid-cols-3 gap-6 w-full max-w-sm mb-8 text-center divide-x divide-white/10">
                    <div className="space-y-2">
                        <div className="text-[#EDEAE3]/40 uppercase text-[9px] tracking-widest">Batu</div>
                        <div className="text-sm font-sans text-[#EDEAE3]/80">{artifactData.stone}</div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-[#EDEAE3]/40 uppercase text-[9px] tracking-widest">Tali</div>
                        <div className="text-sm font-sans text-[#EDEAE3]/80">{artifactData.cord}</div>
                    </div>
                    <div className="space-y-2">
                        <div className="text-[#EDEAE3]/40 uppercase text-[9px] tracking-widest">Pola</div>
                        <div className="text-sm font-sans text-[#EDEAE3]/80">{artifactData.pattern}</div>
                    </div>
                </div>
                
                <p className="font-serif text-sm md:text-base leading-relaxed text-[#EDEAE3]/70 italic text-center max-w-md">
                    "{artifactData.meaning}"
                </p>
            </div>

            {/* 7. Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col justify-center gap-4 pt-8 max-w-xs mx-auto">
                <Link 
                  href="/discover/result/artifacts" 
                  className="flex items-center justify-center py-4 bg-[#EDEAE3] text-[#0E0E0E] hover:bg-gray-200 transition-colors rounded-sm text-xs tracking-[0.1em] uppercase font-sans font-medium"
                >
                    Lihat Variasi Artefak
                </Link>
                <button 
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 py-4 border border-[#EDEAE3]/20 hover:bg-[#EDEAE3]/5 transition-colors rounded-sm text-xs tracking-[0.1em] uppercase font-sans text-[#EDEAE3]/80"
                >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Hasil Disalin" : "Bagikan Hasil"}
                </button>
            </motion.div>
        </motion.section>
      </div>

    </motion.div>
  );
}
