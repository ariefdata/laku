"use client";

import { motion } from "framer-motion";

interface ReflectionPromptProps {
  energy: string;
}

export const ReflectionPrompt = ({ energy }: ReflectionPromptProps) => {
  // Mapping of energy type to a reflective question
  const prompts: Record<string, string> = {
    Radiant: "aksi apa yang sebenarnya sudah kamu tahu perlu dilakukan, tapi kamu tunda karena terlalu mementingkan perasaan orang lain?",
    Reflective: "apa ide cemerlang di kepalamu saat ini yang butuh disuarakan sebelum hilang perlahan?",
    Driven: "apa ambisi yang selama ini kamu simpan rapat, tapi terus-menerus minta diwujudkan?",
    Adaptive: "dalam situasi mana kamu lebih sering mengorbankan batasan dirimu demi kedamaian palsu?",
    Expansive: "ide gila mana yang hari ini bisa kau mulai dengan satu langkah logika terkecil?",
    Harmonizing: "kapan terakhir kali kamu membangun sistem untuk dirimu sendiri, bukan untuk orang lain?",
    Grounded: "keyakinan mana yang sebenarnya membatasimu untuk mencoba cara bergerak yang sedikit berbeda?"
  };

  const promptText = prompts[energy] || "apa satu hal kecil hari ini yang ingin kamu syukuri dalam diam?";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className="w-full max-w-sm mx-auto mt-6 mb-12 p-6 border border-white/10 bg-white/5 rounded-sm text-center"
    >
      <div className="text-[10px] uppercase tracking-widest text-white/40 mb-4">
        Journal Prompt
      </div>
      <p className="font-serif text-sm leading-relaxed text-white/80 italic">
        "Untuk seseorang dengan pola energi {energy}: <br/><br/> {promptText}"
      </p>
    </motion.div>
  );
};
