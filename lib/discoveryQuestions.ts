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
    id: "social-style",
    text: "Di dalam kelompok kamu biasanya terlihat sebagai orang yang:",
    options: [
      {
        label: "Punya pendirian kuat dan tidak mudah ikut arus",
        value: "A"
      },
      {
        label: "Cepat membaca situasi dan menyesuaikan diri",
        value: "B"
      },
      {
        label: "Mendorong orang lain untuk segera bergerak",
        value: "C"
      },
      {
        label: "Membuat suasana jadi lebih tenang dan nyaman",
        value: "D"
      }
    ]
  },
  {
    id: "problem-response",
    text: "Ketika situasi mulai kacau kamu biasanya:",
    options: [
      {
        label: "Diam sebentar dan mengamati dulu",
        value: "A"
      },
      {
        label: "Langsung bergerak memperbaiki keadaan",
        value: "B"
      },
      {
        label: "Mencoba menenangkan dan menyatukan orang",
        value: "C"
      },
      {
        label: "Mencari pola masalahnya sebelum bertindak",
        value: "D"
      }
    ]
  },
  {
    id: "natural-approach",
    text: "Ketika menghadapi masalah besar kamu lebih sering:",
    options: [
      {
        label: "Membangun sistem agar masalah itu tidak terulang",
        value: "A"
      },
      {
        label: "Menggunakan relasi atau koneksi yang kamu punya",
        value: "B"
      },
      {
        label: "Mencoba pendekatan baru atau ide kreatif",
        value: "C"
      },
      {
        label: "Menunggu momen yang tepat sebelum bergerak",
        value: "D"
      }
    ]
  }
];