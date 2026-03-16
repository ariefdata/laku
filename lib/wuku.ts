export type LifeMotion = "awakening" | "exploration" | "building" | "expansion" | "reflection" | "integration";

export interface Wuku {
  id: string;
  name: string;
  life_motion: LifeMotion;
  pattern: string;
  description: string;
}

export const wuku: Wuku[] = [
  // AWAKENING (1 - 5)
  {
    id: "sinta",
    name: "Sinta",
    life_motion: "awakening",
    pattern: "Awal kesadaran diri",
    description: "fase kehidupan di mana bentuk-bentuk baru mulai muncul dari benih laten. Gerak ini terasa seperti hentakan awal yang menggugah, sering memicu dorongan mendadak untuk keluar dari kondisi stagnan menuju pemahaman mandiri."
  },
  {
    id: "landep",
    name: "Landep",
    life_motion: "awakening",
    pattern: "Penajaman tujuan",
    description: "gerakan ini berkaitan dengan mempertajam panca indera dan intuisi. Keadaan di fase ini cenderung mendorong pengenalan arah hidup yang lebih runcing, memaksa pelepasan ilusi yang menghambat pandangan jernih."
  },
  {
    id: "wukir",
    name: "Wukir",
    life_motion: "awakening",
    pattern: "Pengukiran jalan baru",
    description: "fase ini didorong oleh energi membongkar rintangan. Hembusannya sering kali berupa dorongan untuk membabat hutan ketidaktahuan, menciptakan lajur setapak pertama di wilayah yang sebelumnya belum terjamah."
  },
  {
    id: "kurantil",
    name: "Kurantil",
    life_motion: "awakening",
    pattern: "Keterikatan yang menggantung",
    description: "fase transisi awal yang menggantung di antara kebiasaan lama dan pencerahan baru. Gerakan di sini terasa seperti ayunan yang mulai menemukan momentum sebelum memutuskan waktu tepat untuk melepaskan genggaman pertama."
  },
  {
    id: "tolu",
    name: "Tolu",
    life_motion: "awakening",
    pattern: "Kemunculan suara batin",
    description: "gerak yang memperjelas gema dari suara-suara pencarian internal. Pola ini sering ditandai dengan berakhirnya keheningan yang lama, memicu kebutuhan untuk mengartikulasikan bentuk pertama dari kehendak."
  },

  // EXPLORATION (6 - 10)
  {
    id: "gumbreg",
    name: "Gumbreg",
    life_motion: "exploration",
    pattern: "Keberanian melangkah ke luar",
    description: "fase kehidupan yang sering memunculkan dorongan untuk mencoba arah baru. Ada pergeseran sentrifugal di mana ketertarikan pada dunia luar mulai mengambil alih dorongan untuk tetap diam di satu tempat."
  },
  {
    id: "warigalit",
    name: "Warigalit",
    life_motion: "exploration",
    pattern: "Penyebaran jaringan kecil",
    description: "gerak di mana tentakel-tentakel keingintahuan kecil mulai disebar. Pola ini memicu pertukaran informasi dini, menciptakan riak-riak penjelajahan tanpa beban tujuan akhir yang terlalu berat."
  },
  {
    id: "warigagung",
    name: "Warigagung",
    life_motion: "exploration",
    pattern: "Pemetaan teritori luas",
    description: "fase di mana pandangan meluas ke spektrum yang jauh lebih lebar. Energi ini membatalkan rintangan jarak, memicu eksplorasi besar-besaran terhadap potensi apa saja yang dapat disentuh oleh kapasitas seseorang."
  },
  {
    id: "julungwangi",
    name: "Julungwangi",
    life_motion: "exploration",
    pattern: "Pengejaran jejak intuisi",
    description: "gerak yang dituntun oleh isyarat penciuman batin. Jalurnya jarang linear karena lebih mengikuti apa yang terasa menarik atau wangi secara naluriah, memicu penemuan tak terduga dalam eksplorasi acak."
  },
  {
    id: "sungsang",
    name: "Sungsang",
    life_motion: "exploration",
    pattern: "Pembalikan perspektif",
    description: "sebuah pola rotasi di mana dunia seolah dilihat dari posisi terbalik. Gerakan ini mengharuskan pembongkaran persepsi umum untuk melihat sisi lain dari koin kehidupan sebelum masuk ke fase pembangunan nyata."
  },

  // BUILDING (11 - 15)
  {
    id: "galungan",
    name: "Galungan",
    life_motion: "building",
    pattern: "Kemenangan konstruksi awal",
    description: "fase ketika dorongan abstrak mulai mewujud dalam bentuk solid yang pertama. Ada rasa keberhasilan dalam meletakkan batu pertama, memicu tekad kuat untuk mempertahankan apa yang baru saja didirikan."
  },
  {
    id: "kuningan",
    name: "Kuningan",
    life_motion: "building",
    pattern: "Penyepuhan nilai",
    description: "gerak yang memastikan bangunan fisik dilapisi dengan nilai kemuliaan atau makna komunal. Pola in mengikat material dengan spiritual, menghasilkan dorongan untuk merapikan dan memperindah setiap struktur yang dibuat."
  },
  {
    id: "langkir",
    name: "Langkir",
    life_motion: "building",
    pattern: "Peletakan pilar penopang",
    description: "fase yang ditandai oleh kebutuhan akan stabilitas absolut. Gerakannya adalah tentang menancapkan pasak, memastikan tidak ada bangunan kehidupan yang runtuh saat fondasi diuji oleh perubahan musim eksternal."
  },
  {
    id: "mandasiya",
    name: "Mandasiya",
    life_motion: "building",
    pattern: "Penyesuaian tata letak",
    description: "proses perombakan inkremental pada struktur yang sudah berdiri. Energi di fase in mencari celah kelemahan dari struktur hidup dan merapikannya tanpa melakukan pembongkaran besar-besaran."
  },
  {
    id: "julungpujut",
    name: "Julungpujut",
    life_motion: "building",
    pattern: "Pemanjatan struktur",
    description: "gerak penyusunan bertahap, menyatukan kepingan-kepingan terakhir dari puncak. Pola ini menuntut kesabaran tinggi hingga struktur kehidupan mencapai batas kelengkapan kerangkanya."
  },

  // EXPANSION (16 - 20)
  {
    id: "pahang",
    name: "Pahang",
    life_motion: "expansion",
    pattern: "Dorongan mendesak",
    description: "fase yang penuh tekanan untuk segera menembus batas-batas yang sebelumnya membatasi ruang. Gerakannya eksplosif, sering memaksa struktur yang ada untuk meregang hingga batas maksimal fungsinya."
  },
  {
    id: "kuruwelut",
    name: "Kuruwelut",
    life_motion: "expansion",
    pattern: "Perluasan berkelok",
    description: "tidak semua ekspansi berjalan lurus. Pola ini menyusup melalui celah kehidupan seperti akar pohon, meluas secara senyap namun gigih, menempati wilayah-wilayah baru tanpa perlawanan kentara."
  },
  {
    id: "marakeh",
    name: "Marakeh",
    life_motion: "expansion",
    pattern: "Tebaran jangkauan luasan",
    description: "fase penampung segala keanekaragaman. Gerak ini memperlebar cengkeraman bukan untuk menguasai, melainkan untuk memperbanyak kemungkinan-kemungkinan baru agar ikut terintegrasi dalam orbit."
  },
  {
    id: "tambir",
    name: "Tambir",
    life_motion: "expansion",
    pattern: "Penyaringan elemen pendukung",
    description: "gerakan ini berkaitan dengan bagaimana perluasan hidup harus mulai memilah apa yang berharga. Proses ini menampik hal-hal sekunder agar area ekspansi tidak tertimpa beban yang tak diperlukan."
  },
  {
    id: "medangkungan",
    name: "Medangkungan",
    life_motion: "expansion",
    pattern: "Puncak elevasi horizontal",
    description: "fase peregangan makro di mana kapasitas hidup telah menyebar ke titik terjauhnya. Ada kecondongan untuk mempertahankan luasan wilayah, menetapkan tatanan yang mengikat spektrum terlebar."
  },

  // REFLECTION (21 - 25)
  {
    id: "maktal",
    name: "Maktal",
    life_motion: "reflection",
    pattern: "Pemotongan yang usang",
    description: "gerak refleksi pertama yang sering hadir dengan keputusan tegas untuk memangkas aktivitas, relasi, atau tujuan yang tidak lagi melayani pertumbuhan inti batin masa kini."
  },
  {
    id: "wuye",
    name: "Wuye",
    life_motion: "reflection",
    pattern: "Penyerapan hikmah ke dalam",
    description: "fase diam ketika segala ekspansi ditarik maknanya ke pusat batin. Energinya membalik ke arah pencerahan intim, sering membawa ketenangan yang menurunkan tempo kehidupan secara mendadak."
  },
  {
    id: "manahil",
    name: "Manahil",
    life_motion: "reflection",
    pattern: "Pembidikan titik kelemahan",
    description: "periode peninjauan kritis terhadap semua pencapaian. Pola ini menajamkan objektivitas untuk melihat kesalahan di masa lampau tanpa membiarkan ego menutup-nutupi kenyataan."
  },
  {
    id: "prangbakat",
    name: "Prangbakat",
    life_motion: "reflection",
    pattern: "Pertarungan nilai batin",
    description: "refleksi yang tidak selalu damai; ini adalah medan laga kesadaran. Gerakannya menuntut resolusi konflik antara kebenaran dunia sosial dan kebenaran esensial diri yang tak tertandingi."
  },
  {
    id: "bala",
    name: "Bala",
    life_motion: "reflection",
    pattern: "Pengerahan pasukan pelindung batin",
    description: "gerakan ini menarik batasan pertahanan yang kuat demi menjaga keaslian refleksi. Sikap yang diambil sering kali adalah perlindungan atas ruang privat untuk memastikan pemulihan spirit berjalan maksimal."
  },

  // INTEGRATION (26 - 30)
  {
    id: "wugu",
    name: "Wugu",
    life_motion: "integration",
    pattern: "Kebangkitan sistemik",
    description: "fase awal penyatuan di mana seluruh fragmen masa lalu dan asa masa depan bergabung. Geraknya mirip denyut perakitan yang menata ulang diri dengan kesadaran yang jauh lebih utuh dari sebelumnya."
  },
  {
    id: "wayang",
    name: "Wayang",
    life_motion: "integration",
    pattern: "Peran dalam kesatuan semesta",
    description: "gerakan ini menyerupai penerimaan mutlak akan lakon kehidupan. Ada integrasi penuh antara tindakan nyata dan peran spiritual yang melampaui kepentingan diri semata."
  },
  {
    id: "kulawu",
    name: "Kulawu",
    life_motion: "integration",
    pattern: "Penyelarasan abu-abu",
    description: "fase di mana dualitas dan paradoks (hitam-putih) tidak lagi dilawan, melainkan lebur. Pergerakan yang menghasilkan kedamaian pikiran dari penyatuan kontradiksi hidup."
  },
  {
    id: "dukut",
    name: "Dukut",
    life_motion: "integration",
    pattern: "Penyortiran pamungkas",
    description: "seperti angin yang meratakan rumput padang, pola ini menghaluskan semua yang telah terintegrasi. Hal-hal sepele luruh sendirinya menyisakan esensi yang tak terputuskan oleh waktu."
  },
  {
    id: "watugunung",
    name: "Watugunung",
    life_motion: "integration",
    pattern: "Pondasi tak tergoyahkan",
    description: "akhiran dari seluruh gerak kehidupan. Menapak di atas batu karang besar pengetahuan hidup, mengintegrasikan bumi dan langit dalam satu bentuk kestabilan monumental yang memancar diam."
  }
];
