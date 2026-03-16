"use client";

import { useDiscovery } from "@/context/DiscoveryContext";
import { THEME_COLORS } from "@/../lib/theme";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const ThemeWrapper = ({ children }: { children: React.ReactNode }) => {
  const { state } = useDiscovery();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen w-full bg-transparent text-[#F0F0F0] flex flex-col items-center justify-center p-6 md:p-12 transition-colors duration-1000">
        {children}
      </div>
    );
  }


  const currentThemeColors = THEME_COLORS[state.currentTheme] || THEME_COLORS.void;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`min-h-screen w-full ${currentThemeColors.bg} ${currentThemeColors.text} flex flex-col items-center justify-center p-6 md:p-12 transition-colors duration-1000 ease-in-out`}
    >
        <div className="w-full max-w-2xl mx-auto flex flex-col gap-12">
          {children}
        </div>
    </motion.div>
  );
};
