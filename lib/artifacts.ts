import { Archetype } from "./archetypes";

export type ArtifactFamily = "anchor" | "balance" | "flow" | "signal" | "force" | "craft";

export interface Artifact {
  id: string;
  name: string;
  family: ArtifactFamily;
  stone: string;
  cord: string;
  pattern: string;
  meaning: string;
}

export const artifacts: Artifact[] = [
  // ANCHOR FAMILY (Untuk stabilitas dan pondasi, cocok untuk theme Ground/Fire)
  {
    id: "obsidian-anchor",
    name: "Obsidian Ground",
    family: "anchor",
    stone: "Black Obsidian",
    cord: "Black",
    pattern: "Simpul tunggal padat",
    meaning: "Obsidian terbentuk dari lava yang mendingin cepat, padat dan tak tertembus cahaya. Banyak orang dengan pola Grounded merasa relevan dengan kemampuannya menahan tekanan diam-diam."
  },
  {
    id: "onyx-pillar",
    name: "Onyx Foundation",
    family: "anchor",
    stone: "Black Onyx",
    cord: "Dark Brown",
    pattern: "Simpul rajut lurus",
    meaning: "Karakter Onyx yang solid menahan goresan menjadikannya cerminan daya tahan. Sering dikaitkan dengan mereka yang sanggup berjalan konsisten di rute panjang tanpa perlu banyak deklarasi."
  },
  {
    id: "tigereye-root",
    name: "Tiger Eye Resolve",
    family: "anchor",
    stone: "Tiger Eye",
    cord: "Deep Red",
    pattern: "Ikatan silang kuat",
    meaning: "Pola serat Tiger Eye memantulkan fokus yang tajam. Sering jadi simbol bagi mereka yang secara natural mengamati dengan tenang sebelum mengambil langkah presisi dari bayang-bayang."
  },

  // BALANCE FAMILY (Untuk keseimbangan dan penyelarasan, cocok untuk theme Ground/Flow)
  {
    id: "agate-equilibrium",
    name: "Agate Equilibrium",
    family: "balance",
    stone: "Moss Agate",
    cord: "Sand",
    pattern: "Simpul ganda melingkar",
    meaning: "Lapisan Moss Agate tumbuh perlahan seiring waktu. Ini mencerminkan kecenderungan beberapa orang yang membangun struktur hidupnya setahap demi setahap, sering kali membaur dengan ritme alam."
  },
  {
    id: "hematite-core",
    name: "Hematite Core",
    family: "balance",
    stone: "Hematite",
    cord: "Ash Grey",
    pattern: "Talian sejajar",
    meaning: "Bobot fisik Hematite memberi sensasi kebumian yang nyata. Sering dipakai untuk mengingatkan diri agar kembali berpegang pada fakta di saat ruang narasi di kepala mulai terlalu riuh."
  },
  {
    id: "jade-axis",
    name: "Jade Axis",
    family: "balance",
    stone: "Olive Jade",
    cord: "Deep Green",
    pattern: "Anyaman bertingkat",
    meaning: "Suhu Jade yang selalu sejuk di kulit sering direlasikan dengan kemampuan meredam gesekan. Banyak individu dengan peran penengah merasa simbol ini cocok mewakili gaya komunikasi mereka."
  },

  // FLOW FAMILY (Untuk kelancaran dan ruang penerimaan, cocok untuk theme Flow/Void)
  {
    id: "labradorite-stream",
    name: "Labradorite Stream",
    family: "flow",
    stone: "Labradorite",
    cord: "Navy Blue",
    pattern: "Ikatan riak gelombang",
    meaning: "Spektrum warna Labradorite berubah tergantung sudut datang cahaya. Ini sering diasosiasikan dengan karakter yang adaptif, mudah membaca konteks dari dua sudut pandang berbeda."
  },
  {
    id: "moonstone-tide",
    name: "Moonstone Tide",
    family: "flow",
    stone: "Moonstone",
    cord: "Cream",
    pattern: "Rajutan longgar",
    meaning: "Warna Moonstone yang buram namun tembus pandang sering dilihat sebagai metafora batasan diri yang permeabel, memungkinkan mereka menyerap emosi sekitar tanpa hancur."
  },
  {
    id: "aqua-current",
    name: "Aqua Current",
    family: "flow",
    stone: "Aquamarine",
    cord: "Light Blue",
    pattern: "Tali lilit spiral",
    meaning: "Sifat tembus cahaya Aquamarine dianalogikan seperti kejujuran. Mereka dengan pola ini sering kali mengekspresikan pikiran secara jernih, mengalirkan informasi dari hulu ke hilir tanpa filter berlebih."
  },

  // SIGNAL FAMILY (Untuk pencerahan, inspirasi, kesadaran, cocok untuk theme Air/Fire/Void)
  {
    id: "amethyst-beacon",
    name: "Amethyst Insight",
    family: "signal",
    stone: "Amethyst",
    cord: "Purple Deep",
    pattern: "Simpul mahkota tajam",
    meaning: "Struktur prisma Amethyst yang presisi menjadikannya metafora akurasi. Ini sering terhubung dengan kecenderungan menangkap detail sinyal kecil jauh sebelum sisipan informasi utamanya tiba."
  },
  {
    id: "citrine-spark",
    name: "Citrine Affirmation",
    family: "signal",
    stone: "Citrine",
    cord: "Golden Yellow",
    pattern: "Ikatan berpendar ke luar",
    meaning: "Pigmen kuning hangat Citrine mengisyaratkan sifat ekspansif. Sering mewakili mereka yang memancarkan dorongan optimisme secara asertif ketika berada di ruangan penuh keraguan."
  },
  {
    id: "quartz-clarity",
    name: "Quartz Intention",
    family: "signal",
    stone: "Clear Quartz",
    cord: "White",
    pattern: "Simpul minimalis transparan",
    meaning: "Quartz transparan memantulkan apa yang ada di baliknya. Sering disandingkan dengan karakter reflektif yang merangkum cerita dan menyampaikannya kembali secara lebih tertata."
  },

  // FORCE FAMILY (Eksekusi, ketegasan - Power)
  {
    id: "garnet-drive",
    name: "Garnet Drive",
    family: "force",
    stone: "Red Garnet",
    cord: "Crimson",
    pattern: "Simpul ganda melintang",
    meaning: "Kepadatan struktur Garnet membuatnya sukar dilengkai. Material ini sering merepresentasikan kemauan keras untuk membenturkan ide langsung ke realitas lapangan seketika itu juga."
  },
  {
    id: "lava-impact",
    name: "Lava Impact",
    family: "force",
    stone: "Volcanic Lava",
    cord: "Black Charcoal",
    pattern: "Talian kasar bertumpuk",
    meaning: "Lava yang telah membatu memiliki rongga terekspos sisa pelepasan gas ekstrem. Batu ini simbolik bagi daya ledak eksekusi yang sering muncul tiba-tiba untuk memecah kebuntuan proyek."
  },
  {
    id: "pyrite-strike",
    name: "Pyrite Strike",
    family: "force",
    stone: "Pyrite",
    cord: "Dark Gold",
    pattern: "Rajut logam padat",
    meaning: "Pyrite terbentuk dari tekanan tinggi dengan struktur metalik. Banyak orang berpola Power memiliki kualitas serupa: tampak stabil padat namun sanggup menimbulkan percikan saat ditekan perlahan."
  },

  // CRAFT FAMILY (Kreativitas, imajinasi - Creation)
  {
    id: "carnelian-forge",
    name: "Carnelian Forge",
    family: "craft",
    stone: "Carnelian",
    cord: "Rust Orange",
    pattern: "Simpul anyaman terbuka",
    meaning: "Materi Carnelian yang liat menantang proses ukir. Layaknya proses membongkar ide kompleks secara paksa, batu ini sering terhubung dengan keinginan merakit ulang suatu konsep baku."
  },
  {
    id: "amazonite-weaver",
    name: "Amazonite Weaver",
    family: "craft",
    stone: "Amazonite",
    cord: "Teal",
    pattern: "Tali saling silang",
    meaning: "Sifat fisis Amazonite yang bersinar saat diasah perlahan mewakili kebiasaan arsitektekstural: menyusun potongan imajinasi kecil hingga membentuk rancangan purwarupa utuh nan logis."
  },
  {
    id: "fluorite-blueprint",
    name: "Fluorite Blueprint",
    family: "craft",
    stone: "Rainbow Fluorite",
    cord: "Pale Lilac",
    pattern: "Simpul pola dinamis",
    meaning: "Fluorite memiliki formasi kubus natural di alam. Sangat selaras mewakili kelompok eksekutor yang secara alamiah mengkotak-kotakkan rentetan gagasan acak menjadi hierarki struktur rencana yang teratur."
  }
];

export const resolveArtifact = (archetype: Archetype, wukuIndex: number): Artifact => {
  const familyArtifacts = artifacts.filter(
    a => a.family === archetype.artifact_family
  );
  
  if (familyArtifacts.length === 0) {
    return artifacts[0];
  }

  // Choose an artifact based on the wuku cycle
  const artifactIndex = wukuIndex % familyArtifacts.length;
  
  return familyArtifacts[artifactIndex];
};
