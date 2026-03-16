export interface DiscoveryQuestion {
  id: string;
  text: string;
  options: {
    label: string;
    value: string;
  }[];
}

export const discoveryQuestions: DiscoveryQuestion[] = [
  {
    id: "social-reflection",
    text: "Orang paling sering mengatakan kamu:",
    options: [
      { label: "Sulit digeser dari pendirianmu", value: "A" },
      { label: "Mudah membaca situasi", value: "B" },
      { label: "Sering mendorong orang lain bergerak", value: "C" },
      { label: "Membuat suasana menjadi tenang", value: "D" }
    ]
  },
  {
    id: "stress-pattern",
    text: "Ketika situasi menjadi kacau kamu biasanya:",
    options: [
      { label: "Diam dan mengamati dulu", value: "A" },
      { label: "Langsung mengambil tindakan", value: "B" },
      { label: "Mencoba menyatukan orang-orang", value: "C" },
      { label: "Mencari pola di balik masalah", value: "D" }
    ]
  },
  {
    id: "natural-strategy",
    text: "Ketika menghadapi masalah besar kamu lebih sering:",
    options: [
      { label: "Membangun sistem agar masalah tidak terulang", value: "A" },
      { label: "Menggunakan relasi dan pengaruh", value: "B" },
      { label: "Mencoba pendekatan kreatif", value: "C" },
      { label: "Menunggu waktu yang tepat untuk bergerak", value: "D" }
    ]
  }
];
