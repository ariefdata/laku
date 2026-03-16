import { Generation } from "../generation";
import { genXCopy } from "./genx";
import { millennialCopy } from "./millennial";
import { genZCopy } from "./genz";
import { alphaCopy } from "./alpha";

export function getCopyByGeneration(generation: Generation | null) {
  switch (generation) {
    case "genx":
      return genXCopy;
    case "millennial":
      return millennialCopy;
    case "genz":
      return genZCopy;
    case "alpha":
      return alphaCopy;
    default:
      return genZCopy; // Fallback to Gen Z
  }
}
