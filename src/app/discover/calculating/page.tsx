"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useDiscovery } from "@/context/DiscoveryContext";
import { getCandidateArchetypes, calibrateBoundary, getArchetype } from "../../../../lib/archetype";
import { wuku } from "../../../../lib/wuku";
import { artifacts, resolveArtifact } from "../../../../lib/artifacts";

export default function CalculatingPage() {
  const router = useRouter();
  const { state, setTheme, setResultData } = useDiscovery();
  const calculatedRef = useRef(false);

  useEffect(() => {
    // 1. Calculate Results eagerly when the page mounts
    // Use a ref to ensure we only calculate and set state ONCE per component mount,
    // avoiding issues with React StrictMode and dependency arrays.
    if (!calculatedRef.current && state.birthdate && state.alignmentAnswers.length === 3) {
      calculatedRef.current = true;
      const candidates = getCandidateArchetypes(state.birthdate);
      const finalChoice = calibrateBoundary(state.alignmentAnswers);
      const selectedLogic = finalChoice === "current" ? candidates.currentDay : candidates.nextDay;
      const finalArchetype = getArchetype(selectedLogic.hari, selectedLogic.pasaran);
      
      if (finalArchetype) {
        setTheme(finalArchetype.theme);
        
        const wukuIndex = wuku.findIndex(w => w.id === selectedLogic.wuku);
        const userWuku = wuku[wukuIndex];
        const recommendedArtifact = resolveArtifact(finalArchetype, wukuIndex !== -1 ? wukuIndex : 0);

        const rawWeton = {
          hari: selectedLogic.hari,
          pasaran: selectedLogic.pasaran,
          wuku: userWuku!.name
        };

        setResultData(finalArchetype, userWuku, recommendedArtifact, rawWeton);
        
        // Save to sessionStorage as a fallback if Context gets lost during navigation
        const resultPayload = {
          archetype: finalArchetype,
          wuku: userWuku,
          artifact: recommendedArtifact,
          theme: finalArchetype.theme,
          rawWeton
        };
        sessionStorage.setItem("laku_result", JSON.stringify(resultPayload));
        console.log("Saved result to sessionStorage:", sessionStorage.getItem("laku_result"));
      }
    }

    // Navigate to result after 3 seconds
    const timer = setTimeout(() => {
      router.push("/discover/result");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router, state.birthdate, state.alignmentAnswers, setTheme, setResultData]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="flex flex-col items-center gap-6"
      >
        {/* Subtle pulsing symbol */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-4 h-4 rounded-full bg-white/80 mb-8"
        />

        <h2 className="font-serif text-2xl md:text-3xl tracking-wide">
          Menemukan arketipemu...
        </h2>
        
        <p className="text-sm text-gray-400 font-sans tracking-widest uppercase">
          Sistem Laku sedang membaca pola waktumu.
        </p>

        {/* Minimal Progress Indicator */}
        <div className="w-32 h-[1px] bg-white/10 mt-12 relative overflow-hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{
              duration: 2.5,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="absolute top-0 left-0 h-full w-1/2 bg-white/40"
          />
        </div>
      </motion.div>
    </div>
  );
}
