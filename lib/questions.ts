import { Archetype } from "./archetypes";

export interface AlignmentQuestion {
  id: string;
  text: string;
  options: { value: "A" | "B"; label: string }[];
}

export const generateAlignmentQuestions = (
  A: Archetype,
  B: Archetype
): AlignmentQuestion[] => {
  const result: AlignmentQuestion[] = [
    {
      id: "q1",
      text: "Ketika berada di lingkungan baru kamu biasanya:",
      options: [
        {
          value: "A",
          label: `lebih sering ${A.identity_signal}`
        },
        {
          value: "B",
          label: `lebih sering ${B.identity_signal}`
        }
      ]
    },
    {
      id: "q2",
      text: "Ketika kamu punya ide tentang sesuatu:",
      options: [
        {
          value: "A",
          label: `biasanya kamu ${A.expression_style}`
        },
        {
          value: "B",
          label: `biasanya kamu ${B.expression_style}`
        }
      ]
    },
    {
      id: "q3",
      text: "Saat menghadapi masalah yang cukup rumit:",
      options: [
        {
          value: "A",
          label: `kamu cenderung ${A.decision_pattern}`
        },
        {
          value: "B",
          label: `kamu cenderung ${B.decision_pattern}`
        }
      ]
    }
  ];

  return result;
};