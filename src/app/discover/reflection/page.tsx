"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDiscovery } from "@/context/DiscoveryContext";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { discoveryQuestions } from "@/../lib/discoveryQuestions";

export default function ReflectionFlow() {
  const router = useRouter();
  const { addDiscoveryAnswer, removeLastDiscoveryAnswer, state } = useDiscovery();
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // If user navigated directly here without a birthdate, send them back
  if (!state.birthdate) {
    if (typeof window !== "undefined") router.push("/discover/birthdate");
    return null;
  }

  const QUESTIONS = discoveryQuestions;

  const handleBack = () => {
    if (currentQuestion > 0) {
      removeLastDiscoveryAnswer();
      setCurrentQuestion((prev) => prev - 1);
    } else {
      router.push("/discover/questions");
    }
  };

  const handleSelect = (answerValue: string) => {
    addDiscoveryAnswer(answerValue);
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      router.push("/discover/calculating");
    }
  };

  const question = QUESTIONS[currentQuestion];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full flex flex-col justify-center min-h-[70vh] max-w-md mx-auto px-6 overflow-hidden relative"
    >
      <div className="mb-12 flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="text-xs tracking-widest uppercase text-gray-500 hover:text-white transition-colors duration-300 flex items-center gap-2"
        >
          ← Kembali
        </button>
        <div className="font-sans tracking-[0.3em] uppercase text-[10px] text-[#EDEAE3]/40">
          Refleksi {currentQuestion + 1} / {QUESTIONS.length}
        </div>
      </div>


      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-12"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#EDEAE3]/30">Perjalanan Batin</h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#EDEAE3]/40 font-sans italic">
                Tidak ada jawaban benar atau salah. <br />
                Pilih yang paling terasa mirip dengan dirimu.
              </p>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl tracking-wide leading-tight text-[#EDEAE3]/90">
              {question.text}
            </h2>
          </div>


          <div className="flex flex-col gap-4">
            {question.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className="group relative w-full text-left p-6 md:p-8 border border-white/5 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 rounded-sm"
              >
                <div className="flex justify-between items-center w-full">
                  <span className="font-sans text-base md:text-lg tracking-wide text-[#EDEAE3]/60 group-hover:text-[#EDEAE3]/90 transition-colors duration-500">
                    {opt.label}
                  </span>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500 text-[#EDEAE3]/40" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

