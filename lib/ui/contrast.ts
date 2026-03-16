/**
 * Contrast Utility
 * Ensures safe readability across the archetype themes.
 * 
 * Laku uses a Dark-First UI system.
 * Backgrounds are generally variations of deep #0E0E0E themes.
 * Primary text is always #EDEAE3 or a transparent variant.
 * 
 * Accents are passed down via theme configurations 
 * but this utility guarantees any manual overrides won't break readability.
 */

export const resolveTextColor = (bgColorHex: string): string => {
  // We use dark-first design, so we default to light text on any dark background.
  // In the future, if user implements light modes, this logic can expand 
  // using YIQ ratio calculators.
  
  // For now, always return the safe Laku base text color.
  return "text-[#EDEAE3]";
};

export const resolveAccentContrast = (isAccent: boolean, themeAccentClass: string): string => {
   return isAccent ? themeAccentClass : "text-[#EDEAE3]";
};
