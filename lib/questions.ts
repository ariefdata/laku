import { Archetype } from "./archetypes";

export interface AlignmentQuestion {
  id: string;
  text: string;
  options: { value: "A" | "B"; label: string }[];
}

export const generateAlignmentQuestions = (A: Archetype, B: Archetype): AlignmentQuestion[] => {
  const result: AlignmentQuestion[] = [
    {
      id: "q1",
      text: "Kalau menghadapi sesuatu yang baru kamu lebih sering:",
      options: [
        { value: "A", label: A.identity_signal },
        { value: "B", label: B.identity_signal }
      ]
    },
    {
      id: "q2",
      text: "Saat punya ide kamu biasanya:",
      options: [
        { value: "A", label: A.expression_style },
        { value: "B", label: B.expression_style }
      ]
    },
    {
      id: "q3",
      text: "Kalau ada masalah kamu cenderung:",
      options: [
        { value: "A", label: A.stress_pattern },
        { value: "B", label: B.stress_pattern }
      ]
    }
  ];
  
  console.log("Alignment candidates:", {
    current: A.name,
    next: B.name
  });
  console.log("Generated questions:", result);
  return result;
};
