"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Theme } from "@/../lib/archetypes";
import { Generation, getGenerationFromBirthYear } from "@/../lib/generation";


interface DiscoveryState {
  birthdate: Date | null;
  alignmentAnswers: ("A" | "B")[];
  currentTheme: Theme;
  result: any | null; // Archetype
  wukuData: any | null; // Wuku
  artifactData: any | null; // Artifact
    rawWeton: { hari: string; pasaran: string; wuku: string } | null;
  discoveryAnswers: string[];
  generation: Generation | null;
}

interface DiscoveryContextType {
  state: DiscoveryState;
  setBirthdate: (date: Date) => void;
  addAnswer: (answer: "A" | "B") => void;
  resetAnswers: () => void;
  setTheme: (theme: Theme) => void;
  setResultData: (result: any, wukuData: any, artifactData: any, rawWeton?: any) => void;
  addDiscoveryAnswer: (answer: string) => void;
  removeLastAnswer: () => void;
  removeLastDiscoveryAnswer: () => void;
}



const initialState: DiscoveryState = {
  birthdate: null,
  alignmentAnswers: [],
  currentTheme: "void", // Default theme before discovery
  result: null,
  wukuData: null,
    artifactData: null,
  rawWeton: null,
  discoveryAnswers: [],
  generation: null,
};

const DiscoveryContext = createContext<DiscoveryContextType | undefined>(undefined);

export const DiscoveryProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<DiscoveryState>(initialState);

  // Debug log for mounts
  useEffect(() => {
    console.log("DiscoveryProvider mounted");
  }, []);

  const setBirthdate = (date: Date) => {
    const gen = getGenerationFromBirthYear(date.getFullYear());
    setState((prev) => ({ 
      ...prev, 
      birthdate: date,
      generation: gen
    }));
  };


  const addAnswer = (answer: "A" | "B") => {
    setState((prev) => ({
      ...prev,
      alignmentAnswers: [...prev.alignmentAnswers, answer],
    }));
  };

  const resetAnswers = () => {
    setState((prev) => ({ ...prev, alignmentAnswers: [] }));
  };

  const setTheme = (theme: Theme) => {
    setState((prev) => ({ ...prev, currentTheme: theme }));
  };

  const setResultData = (newResult: any, newWukuData: any, newArtifactData: any, newRawWeton?: any) => {
    setState((prev) => {
      // Only update if there's an actual change to avoid trigger loops
      if (
        prev.result?.id === newResult?.id &&
        prev.wukuData?.id === newWukuData?.id &&
        prev.artifactData?.id === newArtifactData?.id &&
        (!newRawWeton || prev.rawWeton?.hari === newRawWeton?.hari)
      ) {
        return prev;
      }
      return {
        ...prev,
        result: newResult,
        wukuData: newWukuData,
        artifactData: newArtifactData,
        rawWeton: newRawWeton || prev.rawWeton
      };
    });
  };

  const addDiscoveryAnswer = (answer: string) => {
    setState((prev) => ({
      ...prev,
      discoveryAnswers: [...prev.discoveryAnswers, answer],
    }));
  };

  const removeLastAnswer = () => {
    setState((prev) => ({
      ...prev,
      alignmentAnswers: prev.alignmentAnswers.slice(0, -1),
    }));
  };

  const removeLastDiscoveryAnswer = () => {
    setState((prev) => ({
      ...prev,
      discoveryAnswers: prev.discoveryAnswers.slice(0, -1),
    }));
  };

  return (
    <DiscoveryContext.Provider value={{ state, setBirthdate, addAnswer, resetAnswers, setTheme, setResultData, addDiscoveryAnswer, removeLastAnswer, removeLastDiscoveryAnswer }}>
      {children}
    </DiscoveryContext.Provider>
  );
};



export const useDiscovery = () => {
  const context = useContext(DiscoveryContext);
  if (context === undefined) {
    throw new Error("useDiscovery must be used within a DiscoveryProvider");
  }
  return context;
};
