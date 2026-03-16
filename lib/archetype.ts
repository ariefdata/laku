import { archetypes, Archetype } from "./archetypes";

/**
 * Maps Gregorian days to Energy styles
 */
export const HARI_TO_ENERGY: Record<string, string> = {
  Sunday: "Radiant",
  Monday: "Reflective",
  Tuesday: "Driven",
  Wednesday: "Adaptive",
  Thursday: "Expansive",
  Friday: "Harmonizing",
  Saturday: "Grounded",
};

/**
 * Maps Javanese Pasaran to Core Motivations
 */
export const PASARAN_TO_MOTIVATION: Record<string, string> = {
  Legi: "Harmony",
  Pahing: "Power",
  Pon: "Creation",
  Wage: "Adaptation",
  Kliwon: "Insight",
};

/**
 * Determines the final archetype based on Hari and Pasaran.
 */
export const getArchetype = (hari: string, pasaran: string): Archetype | undefined => {
  const energy = HARI_TO_ENERGY[hari];
  const motivation = PASARAN_TO_MOTIVATION[pasaran];
  const archetype = archetypes.find((a) => a.energy === energy && a.motivation === motivation);
  
  console.log("Resolved archetype input:", { hari, pasaran, mappedEnergy: energy, mappedMotivation: motivation });
  if (!archetype) {
    console.error("Archetype not found for:", { hari, pasaran, mappedEnergy: energy, mappedMotivation: motivation });
  } else {
    console.log("Resolved archetype:", archetype);
  }
  
  return archetype;
};

/**
 * Calculates candidate archetypes for a given birthdate (Current Day vs Next Day).
 * This is used before boundary calibration.
 */
export const getCandidateArchetypes = (birthdate: Date) => {
  const { calculateWeton, getNextDayWeton } = require("./weton"); // Lazy load to avoid circular issues

  const currentWeton = calculateWeton(birthdate);
  const nextWeton = getNextDayWeton(birthdate);

  const currentArchetype = getArchetype(currentWeton.hari, currentWeton.pasaran);
  const nextArchetype = getArchetype(nextWeton.hari, nextWeton.pasaran);

  console.log("Candidate weton:", { currentWeton, nextWeton });
  console.log("Candidate archetypes:", { currentArchetype, nextArchetype });

  const result = {
    currentDay: currentWeton,
    nextDay: nextWeton,
    currentArchetype,
    nextArchetype
  };
  
  return result;
};

/**
 * Logic to map 3 questions into a choice between Current Day and Next Day
 * For the MVP, if the user answers mostly 'A', they lean towards current day.
 * If 'B', they lean towards next day. This is a simplified boundary calibration.
 */
export const calibrateBoundary = (answers: ("A" | "B")[]): "current" | "next" => {
    let score = 0;
    answers.forEach(a => {
        if (a === "A") score++;
        else score--;
    });
    
    console.log("Alignment score:", score);
    
    // If score >= 0 -> user leans to currentDay (A)
    // If score < 0 -> user leans to nextDay (B)
    return score >= 0 ? "current" : "next";
}
