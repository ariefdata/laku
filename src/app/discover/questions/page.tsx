"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDiscovery } from "@/context/DiscoveryContext";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { getCandidateArchetypes, getArchetype } from "../../../../lib/archetype";
import { generateAlignmentQuestions } from "../../../../lib/questions";

export default function QuestionsFlow() {
  const router = useRouter();
  const { addAnswer, removeLastAnswer, state } = useDiscovery();
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Generate candidates and questions when birthdate exists
  const questionData = (() => {
    if (!state.birthdate) return null;
    
    try {
        const cands = getCandidateArchetypes(state.birthdate);
        
        if (cands.currentArchetype && cands.nextArchetype) {
            return {
                candidates: { currentArchetype: cands.currentArchetype, nextArchetype: cands.nextArchetype },
                questions: generateAlignmentQuestions(cands.currentArchetype, cands.nextArchetype)
            };
        }
    } catch (e) {
        console.error("Failed to generate candidates:", e);
    }
    return null;
  })();

  if (!state.birthdate || !questionData) {
    if (typeof window !== "undefined") router.push("/discover/birthdate");
    return null;
  }

  const QUESTIONS = questionData.questions;

  const handleBack = () => {
    if (currentQuestion > 0) {
      removeLastAnswer();
      setCurrentQuestion((prev) => prev - 1);
    } else {
      router.push("/discover/birthdate");
    }
  };

  const handleSelect = (answerId: "A" | "B") => {
    addAnswer(answerId);
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      router.push("/discover/reflection");
    }
  };

  const question = QUESTIONS[currentQuestion];


  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full flex-1 flex flex-col justify-center min-h-[60vh] max-w-2xl mx-auto px-4 overflow-hidden relative"
    >

      <div className="mb-12 flex items-center justify-between">
        <button 
          onClick={handleBack}
          className="text-xs tracking-widest uppercase text-gray-500 hover:text-white transition-colors duration-300 flex items-center gap-2"
        >
          ← Kembali
        </button>
        <div className="font-sans tracking-widest uppercase text-[10px] text-gray-600">
          Penyelarasan {currentQuestion + 1} / {QUESTIONS.length}
        </div>
      </div>


      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex flex-col gap-12"
        >
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-sans italic opacity-60">
              Tidak ada jawaban benar atau salah. <br />
              Pilih yang paling terasa mirip dengan dirimu.
            </p>
            <h2 className="font-serif text-3xl md:text-4xl tracking-wide leading-tight">
              {question.text}
            </h2>
          </div>



          <div className="flex flex-col gap-4">
            {question.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => handleSelect(opt.value)}
                className="group relative w-full text-left p-6 md:p-8 border border-white/10 hover:border-white/40 bg-transparent transition-all duration-300 rounded-sm"
              >
                <div className="flex justify-between items-center w-full">
                  <span className="font-sans text-base md:text-lg tracking-wide text-gray-300 group-hover:text-white transition-colors duration-300">
                    {opt.label}
                  </span>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 ml-4" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
