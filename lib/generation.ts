export type Generation = "genx" | "millennial" | "genz" | "alpha";

export function getGenerationFromBirthYear(year: number): Generation {
  if (year >= 1970 && year <= 1980) return "genx";
  if (year >= 1981 && year <= 1996) return "millennial";
  if (year >= 1997 && year <= 2012) return "genz";
  if (year >= 2013) return "alpha";
  
  // Fallback to millennial if outside range for any reason, 
  // though input is restricted to 1970-2020 currently
  if (year < 1970) return "genx";
  return "genz";
}
