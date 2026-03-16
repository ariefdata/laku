export type Theme = "ground" | "fire" | "flow" | "air" | "void";

export interface Archetype {
  id: string; // e.g., "radiant-harmony"
  name: string;
  identity_hook: string;
  behavioral_trigger: string;
  recognition_moment: string;
  energy: string;
  motivation: string;
  identity_signal: string;
  mirror_narrative: string;
  inner_tension: string;
  growth_direction: string;
  expression_style: string;
  decision_pattern: string;
  stress_pattern: string;
  artifact_family: string;
  theme: Theme;
}

export const archetypes: Archetype[] = [
  // MINGGU — Radiant Energy (Theme: fire)
  {
    id: "radiant-harmony",
    name: "Radiant Harmony",
    identity_hook: "Penjaga Suasana",
    behavioral_trigger:
      "kamu sering jadi orang yang mencairkan suasana ketika obrolan mulai terasa kaku.",
    recognition_moment:
      "orang kadang mengira kamu haus perhatian, padahal kamu hanya tidak ingin ada orang yang merasa sendirian di ruangan itu.",
    energy: "Radiant",
    motivation: "Harmony",
    identity_signal: "peka terhadap perubahan suasana sosial",
    expression_style: "membantu orang lain merasa nyaman berbicara",
    decision_pattern: "menjaga keseimbangan hubungan dalam kelompok",
    stress_pattern: "terlalu banyak memikirkan perasaan orang lain",
    mirror_narrative:
      "ketika percakapan mulai canggung, kamu biasanya jadi orang yang menghidupkan kembali suasana. banyak orang merasa lebih santai ketika kamu ada di sekitar mereka.",
    inner_tension:
      "karena sering menjaga suasana, kamu kadang merasa harus selalu terlihat ceria. padahal kamu juga butuh ruang untuk diam dan tidak mengurus semua orang.",
    growth_direction:
      "belajar tidak selalu menjadi penjaga suasana akan memberimu ruang bernapas. kamu tetap berarti bagi orang lain bahkan ketika kamu tidak sedang membuat semua orang merasa nyaman.",
    artifact_family: "balance",
    theme: "fire"
  },
  {
    id: "radiant-power",
    name: "Radiant Power",
    identity_hook: "Pemimpin Alami",
    behavioral_trigger:
      "ketika situasi mulai kacau, kamu sering langsung mengambil kendali tanpa diminta.",
    recognition_moment:
      "orang kadang mengira kamu haus kekuasaan, padahal kamu hanya tidak tahan melihat sesuatu berjalan tanpa arah.",
    energy: "Radiant",
    motivation: "Power",
    identity_signal: "memberi arah jelas saat orang lain ragu",
    expression_style: "memimpin dengan keputusan yang tegas",
    decision_pattern: "fokus pada dampak besar dan hasil nyata",
    stress_pattern: "merasa harus selalu memegang kendali",
    mirror_narrative:
      "ketika banyak orang masih ragu mengambil langkah, kamu biasanya sudah bergerak lebih dulu. orang mengikuti karena kamu memberi kejelasan di tengah kebingungan.",
    inner_tension:
      "menjadi orang yang paling kuat sering membuatmu merasa harus selalu terlihat tidak goyah. kadang kamu merasa tidak punya ruang untuk menunjukkan keraguanmu sendiri.",
    growth_direction:
      "menyadari bahwa pemimpin juga boleh terlihat manusiawi akan membuat orang semakin percaya padamu. kekuatan tidak selalu berarti harus selalu terlihat tak tergoyahkan.",
    artifact_family: "force",
    theme: "fire"
  },
  {
    id: "radiant-creation",
    name: "Radiant Creation",
    identity_hook: "Pemantik Ide",
    behavioral_trigger:
      "kamu sering mencoba cara baru bahkan ketika orang lain masih nyaman dengan cara lama.",
    recognition_moment:
      "orang kadang mengira kamu tidak fokus, padahal kamu sedang melihat kemungkinan yang belum terpikirkan oleh mereka.",
    energy: "Radiant",
    motivation: "Creation",
    identity_signal: "suka bereksperimen dengan cara baru",
    expression_style: "mengubah ide menjadi sesuatu yang unik",
    decision_pattern: "berdasarkan intuisi dan imajinasi",
    stress_pattern: "frustrasi ketika ide tidak bisa diwujudkan",
    mirror_narrative:
      "kamu jarang puas dengan hasil yang biasa saja. selalu ada dorongan untuk menambahkan sesuatu yang berbeda agar sebuah ide terasa lebih hidup.",
    inner_tension:
      "kepalamu penuh dengan ide, tapi realitas sering berjalan lebih lambat dari yang kamu bayangkan. itu kadang membuatmu merasa terjebak di antara kreativitas dan keterbatasan.",
    growth_direction:
      "belajar menikmati proses mewujudkan ide sedikit demi sedikit akan membuat karyamu tidak hanya menarik, tetapi juga benar-benar bisa berdampak di dunia nyata.",
    artifact_family: "craft",
    theme: "fire"
  },
  {
    id: "radiant-adaptation",
    name: "Radiant Adaptation",
    identity_hook: "Pembaca Peluang",
    behavioral_trigger:
      "kamu sering mengubah rencana ketika melihat peluang yang lebih menarik muncul.",
    recognition_moment:
      "orang kadang mengira kamu tidak konsisten, padahal kamu hanya tidak ingin terjebak pada sesuatu yang sudah tidak relevan.",
    energy: "Radiant",
    motivation: "Adaptation",
    identity_signal: "cepat membaca peluang dalam situasi baru",
    expression_style: "bergerak cepat mengikuti momentum",
    decision_pattern: "memilih jalur yang paling membuka peluang",
    stress_pattern: "sulit berhenti bergerak",
    mirror_narrative:
      "ketika situasi berubah mendadak, kamu biasanya orang yang paling cepat menyesuaikan diri. kamu melihat perubahan sebagai kesempatan, bukan masalah.",
    inner_tension:
      "karena selalu bergerak mencari peluang baru, kamu kadang merasa sulit benar-benar berhenti dan merasa tenang di satu tempat.",
    growth_direction:
      "memberi dirimu ruang untuk berlabuh sejenak akan membantumu menemukan kedalaman pengalaman, bukan hanya kecepatan perjalanan.",
    artifact_family: "flow",
    theme: "fire"
  },
  {
    id: "radiant-insight",
    name: "Radiant Insight",
    identity_hook: "Pengungkap Inti",
    behavioral_trigger:
      "kamu sering langsung menunjuk inti masalah yang sebenarnya ingin dihindari orang lain.",
    recognition_moment:
      "orang kadang menganggapmu terlalu blak-blakan, padahal kamu hanya mengatakan apa yang sebenarnya sudah jelas terjadi.",
    energy: "Radiant",
    motivation: "Insight",
    identity_signal: "mampu melihat inti masalah dengan cepat",
    expression_style: "menjelaskan hal rumit dengan sederhana",
    decision_pattern: "berdasarkan kejelasan esensi",
    stress_pattern: "terlalu keras pada ketidakjujuran",
    mirror_narrative:
      "ketika orang lain sibuk memperdebatkan detail kecil, kamu biasanya melihat gambaran besarnya. satu kalimatmu kadang cukup untuk membuat semua orang menyadari apa yang sebenarnya terjadi.",
    inner_tension:
      "kejujuranmu kadang terasa terlalu tajam bagi sebagian orang. itu bisa membuatmu terlihat dingin meskipun sebenarnya kamu hanya ingin semuanya jelas.",
    growth_direction:
      "menyampaikan kebenaran dengan cara yang lebih lembut akan membuat wawasanmu lebih mudah diterima tanpa kehilangan kejujurannya.",
    artifact_family: "signal",
    theme: "fire"
  },

  // SENIN — Reflective Energy (Theme: flow)
  {
    id: "reflective-harmony",
    name: "Reflective Harmony",
    identity_hook: "Pembaca Suasana",
    behavioral_trigger:
      "kamu sering lebih banyak diam saat diskusi karena sedang membaca suasana dan perasaan orang lain.",
    recognition_moment:
      "orang kadang mengira kamu pemalu, padahal kamu sebenarnya sedang memperhatikan banyak hal yang tidak mereka sadari.",
    energy: "Reflective",
    motivation: "Harmony",
    identity_signal: "peka terhadap emosi dan suasana sekitar",
    expression_style: "mendengarkan dengan penuh perhatian",
    decision_pattern: "mempertimbangkan perasaan semua orang",
    stress_pattern: "menyerap emosi orang lain terlalu dalam",
    mirror_narrative:
      "kamu sering menjadi orang yang paling peka terhadap perubahan kecil dalam suasana kelompok. bahkan sebelum konflik terlihat jelas, kamu biasanya sudah merasakannya lebih dulu.",
    inner_tension:
      "karena terlalu peka terhadap perasaan orang lain, kamu kadang membawa pulang beban emosi yang sebenarnya bukan milikmu.",
    growth_direction:
      "belajar menjaga batas emosional akan membantumu tetap empatik tanpa harus ikut tenggelam dalam masalah semua orang.",
    artifact_family: "balance",
    theme: "flow"
  },
  {
    id: "reflective-power",
    name: "Reflective Power",
    identity_hook: "Pengamat Strategis",
    behavioral_trigger:
      "kamu sering memperhatikan situasi cukup lama sebelum akhirnya memberi komentar yang langsung mengenai inti.",
    recognition_moment:
      "orang kadang menganggapmu misterius, padahal kamu hanya tidak merasa perlu bicara sebelum memahami situasinya dengan jelas.",
    energy: "Reflective",
    motivation: "Power",
    identity_signal: "membaca situasi sebelum bertindak",
    expression_style: "menggerakkan situasi dengan langkah yang tenang",
    decision_pattern: "berdasarkan pengamatan mendalam",
    stress_pattern: "terlalu menahan diri sebelum bertindak",
    mirror_narrative:
      "kamu jarang berbicara terlalu cepat. tapi ketika akhirnya menyampaikan sesuatu, orang biasanya langsung memperhatikannya karena kamu sudah melihat lebih jauh dari mereka.",
    inner_tension:
      "kamu sering merasa harus selalu terlihat tenang dan terkendali, bahkan ketika sebenarnya kamu juga sedang merasa lelah.",
    growth_direction:
      "membiarkan orang lain melihat sisi manusiawimu akan membuat hubungan terasa lebih hangat, bukan hanya penuh rasa hormat.",
    artifact_family: "force",
    theme: "flow"
  },
  {
    id: "reflective-creation",
    name: "Reflective Creation",
    identity_hook: "Perancang Dalam Diam",
    behavioral_trigger:
      "kamu sering membutuhkan waktu sendirian untuk memikirkan sesuatu sebelum menghasilkan karya terbaikmu.",
    recognition_moment:
      "orang kadang mengira kamu lambat bekerja, padahal kamu sedang menunggu sampai idemu benar-benar matang.",
    energy: "Reflective",
    motivation: "Creation",
    identity_signal: "menciptakan sesuatu dari proses refleksi yang dalam",
    expression_style: "mengubah pengalaman batin menjadi karya",
    decision_pattern: "berdasarkan rasa dan makna",
    stress_pattern: "terlalu lama tenggelam dalam pikiran sendiri",
    mirror_narrative:
      "kamu jarang terburu-buru dalam menciptakan sesuatu. bagi kamu, kualitas dan kedalaman jauh lebih penting daripada sekadar kecepatan.",
    inner_tension:
      "kadang kamu merasa dunia berjalan terlalu cepat sementara prosesmu membutuhkan waktu lebih lama untuk berkembang.",
    growth_direction:
      "belajar membagikan hasil karyamu lebih awal akan membantumu melihat bahwa prosesmu yang dalam justru adalah kekuatan yang tidak dimiliki semua orang.",
    artifact_family: "craft",
    theme: "flow"
  },
  {
    id: "reflective-adaptation",
    name: "Reflective Adaptation",
    identity_hook: "Penyesuai Halus",
    behavioral_trigger:
      "kamu biasanya mengamati dulu dinamika kelompok sebelum benar-benar menunjukkan dirimu.",
    recognition_moment:
      "orang kadang mengira kamu tidak punya pendirian, padahal kamu hanya sedang menyesuaikan diri agar situasi tetap nyaman.",
    energy: "Reflective",
    motivation: "Adaptation",
    identity_signal: "mudah menyesuaikan diri dengan lingkungan baru",
    expression_style: "mengikuti ritme orang lain secara halus",
    decision_pattern: "membaca situasi sebelum mengambil posisi",
    stress_pattern: "kehilangan rasa diri sendiri",
    mirror_narrative:
      "kamu bisa masuk ke lingkungan baru dengan cukup cepat karena kamu peka terhadap bagaimana orang-orang di sana berinteraksi.",
    inner_tension:
      "karena mudah menyesuaikan diri, kamu kadang merasa sulit mengetahui mana bagian dari dirimu yang benar-benar asli.",
    growth_direction:
      "menemukan satu nilai pribadi yang tidak berubah akan membantumu tetap stabil di tengah berbagai lingkungan yang berbeda.",
    artifact_family: "flow",
    theme: "flow"
  },
  {
    id: "reflective-insight",
    name: "Reflective Insight",
    identity_hook: "Pengamat Kedalaman",
    behavioral_trigger:
      "kamu sering memperhatikan detail kecil dalam perilaku orang lain yang biasanya terlewat.",
    recognition_moment:
      "orang kadang menganggapmu terlalu serius, padahal kamu hanya melihat lapisan yang lebih dalam dari apa yang sedang terjadi.",
    energy: "Reflective",
    motivation: "Insight",
    identity_signal: "melihat pola psikologis yang tersembunyi",
    expression_style: "memahami makna di balik perilaku",
    decision_pattern: "berdasarkan pemahaman mendalam",
    stress_pattern: "terlalu tenggelam dalam analisis",
    mirror_narrative:
      "ketika orang lain melihat kejadian biasa, kamu sering melihat cerita yang lebih dalam di baliknya. kamu memahami motif dan emosi yang tidak selalu terlihat di permukaan.",
    inner_tension:
      "melihat terlalu banyak sisi dari suatu hal kadang membuatmu sulit merasa benar-benar ringan.",
    growth_direction:
      "belajar membawa wawasanmu kembali ke percakapan sederhana akan membuat pemahamanmu lebih bermanfaat bagi orang lain.",
    artifact_family: "signal",
    theme: "flow"
  },

  // SELASA — Driven Energy (Theme: fire)
  {
    id: "driven-harmony",
    name: "Driven Harmony",
    identity_hook: "Penggerak Tim",
    behavioral_trigger:
      "kamu sering menjadi orang yang mendorong tim untuk mulai bergerak ketika diskusi terlalu lama tanpa keputusan.",
    recognition_moment:
      "orang kadang merasa kamu terlalu memaksa, padahal kamu hanya ingin memastikan sesuatu benar-benar berjalan.",
    energy: "Driven",
    motivation: "Harmony",
    identity_signal: "menggerakkan orang untuk bertindak bersama",
    expression_style: "mendorong tim agar tidak terjebak dalam wacana",
    decision_pattern: "berdasarkan momentum kelompok",
    stress_pattern: "frustrasi ketika semua berjalan terlalu lambat",
    mirror_narrative:
      "kamu tidak suka melihat ide hanya berhenti di pembicaraan. ketika orang lain masih berdiskusi, kamu biasanya sudah ingin mencoba langkah pertama.",
    inner_tension:
      "energi besarmu sering membuatmu merasa sendirian ketika orang lain tidak memiliki kecepatan yang sama.",
    growth_direction:
      "belajar menyesuaikan ritme dengan orang lain akan membuat energimu lebih mudah diikuti oleh tim.",
    artifact_family: "balance",
    theme: "fire"
  },
  {
    id: "driven-power",
    name: "Driven Power",
    identity_hook: "Pendobrak Jalan",
    behavioral_trigger:
      "ketika menghadapi hambatan besar, kamu justru merasa semakin tertantang untuk menembusnya.",
    recognition_moment:
      "orang kadang menganggapmu keras kepala, padahal kamu hanya tidak mudah menyerah pada tekanan.",
    energy: "Driven",
    motivation: "Power",
    identity_signal: "memiliki daya dorong yang sangat kuat",
    expression_style: "menghadapi tantangan secara langsung",
    decision_pattern: "fokus pada tujuan utama",
    stress_pattern: "terus memaksa diri untuk bergerak",
    mirror_narrative:
      "kamu adalah tipe orang yang tidak berhenti hanya karena jalan terlihat sulit. semakin besar rintangannya, semakin besar doronganmu untuk membuktikan bahwa itu bisa ditembus.",
    inner_tension:
      "dorongan kuat untuk terus maju kadang membuatmu sulit berhenti dan beristirahat.",
    growth_direction:
      "memberi ruang untuk memulihkan energi akan membuat kekuatanmu bertahan jauh lebih lama.",
    artifact_family: "force",
    theme: "fire"
  },
  {
    id: "driven-creation",
    name: "Driven Creation",
    identity_hook: "Builder Tanpa Henti",
    behavioral_trigger:
      "kamu lebih suka langsung mencoba sesuatu daripada terlalu lama merencanakannya.",
    recognition_moment:
      "orang kadang mengira kamu terburu-buru, padahal kamu belajar paling cepat melalui eksperimen langsung.",
    energy: "Driven",
    motivation: "Creation",
    identity_signal: "membangun sesuatu melalui percobaan berulang",
    expression_style: "bereksperimen dan memperbaiki secara cepat",
    decision_pattern: "iterasi melalui aksi",
    stress_pattern: "merasa bersalah ketika tidak produktif",
    mirror_narrative:
      "bagimu ide belum benar-benar hidup sampai kamu mencobanya. kamu lebih suka membuat prototipe dan belajar dari kegagalan daripada menunggu rencana sempurna.",
    inner_tension:
      "dorongan untuk terus bergerak kadang membuatmu merasa tidak boleh berhenti.",
    growth_direction:
      "menyadari bahwa jeda juga bagian dari proses kreatif akan membuat karyamu lebih matang.",
    artifact_family: "craft",
    theme: "fire"
  },
  {
    id: "driven-adaptation",
    name: "Driven Adaptation",
    identity_hook: "Navigator Cepat",
    behavioral_trigger:
      "ketika rencana berubah tiba-tiba, kamu biasanya langsung mencari jalur alternatif tanpa panik.",
    recognition_moment:
      "orang kadang kesulitan mengikuti perubahan strategimu, padahal kamu hanya mencari jalan paling efektif.",
    energy: "Driven",
    motivation: "Adaptation",
    identity_signal: "cepat menyesuaikan strategi",
    expression_style: "mengubah arah dengan cepat",
    decision_pattern: "memanfaatkan peluang situasional",
    stress_pattern: "bergerak terlalu cepat bagi orang lain",
    mirror_narrative:
      "kamu menikmati situasi yang dinamis karena itu memberi ruang untuk berpikir cepat. perubahan mendadak sering justru membuatmu lebih fokus.",
    inner_tension:
      "kecepatanmu bergerak kadang membuat orang lain merasa tertinggal.",
    growth_direction:
      "memberi ruang bagi tim untuk menyesuaikan ritme akan membuat perjalananmu lebih stabil.",
    artifact_family: "flow",
    theme: "fire"
  },
  {
    id: "driven-insight",
    name: "Driven Insight",
    identity_hook: "Pembongkar Sistem",
    behavioral_trigger:
      "kamu sering mempertanyakan cara kerja sebuah sistem sampai menemukan bagian yang sebenarnya tidak efisien.",
    recognition_moment:
      "orang kadang menganggapmu terlalu kritis, padahal kamu hanya ingin sesuatu berjalan lebih benar.",
    energy: "Driven",
    motivation: "Insight",
    identity_signal: "membongkar asumsi yang salah",
    expression_style: "menganalisis dan memperbaiki sistem",
    decision_pattern: "berdasarkan bukti dan logika",
    stress_pattern: "terlalu keras pada ketidakefisienan",
    mirror_narrative:
      "ketika sesuatu dilakukan hanya karena 'sudah biasa', kamu biasanya menjadi orang yang mempertanyakan ulang. kamu melihat celah yang orang lain tidak perhatikan.",
    inner_tension:
      "ketajaman analisismu kadang membuat orang merasa diserang, meskipun tujuanmu sebenarnya memperbaiki sistem.",
    growth_direction:
      "menggabungkan ketajaman logika dengan komunikasi yang lebih empatik akan membuat perubahan yang kamu dorong lebih mudah diterima.",
    artifact_family: "signal",
    theme: "fire"
  },

  // RABU — Adaptive Energy (Theme: air)
  {
    id: "adaptive-harmony",
    name: "Adaptive Harmony",
    identity_hook: "Penjembatan Suasana",
    behavioral_trigger:
      "ketika dua orang mulai berbeda pendapat, kamu sering mencoba mencari titik tengah agar percakapan tetap berjalan.",
    recognition_moment:
      "orang kadang mengira kamu terlalu mudah mengalah, padahal kamu hanya ingin situasi tetap berjalan tanpa konflik yang tidak perlu.",
    energy: "Adaptive",
    motivation: "Harmony",
    identity_signal: "mampu menjembatani sudut pandang berbeda",
    expression_style: "menyelaraskan perbedaan dalam kelompok",
    decision_pattern: "mencari keseimbangan antara banyak kepentingan",
    stress_pattern: "menghindari konfrontasi terlalu lama",
    mirror_narrative:
      "kamu sering menjadi orang yang membuat dua pihak yang berbeda tetap bisa berbicara dengan tenang. banyak konflik kecil selesai karena kamu mampu melihat sudut pandang keduanya.",
    inner_tension:
      "karena terlalu sering menjadi penyeimbang, kamu kadang merasa sulit menunjukkan pendapat pribadimu sendiri.",
    growth_direction:
      "belajar berdiri pada keyakinanmu sendiri akan membuat kemampuan mediasi yang kamu miliki menjadi jauh lebih kuat.",
    artifact_family: "balance",
    theme: "air"
  },
  {
    id: "adaptive-power",
    name: "Adaptive Power",
    identity_hook: "Strategi di Balik Layar",
    behavioral_trigger:
      "kamu sering menyelesaikan banyak hal melalui jaringan dan hubungan tanpa harus tampil di depan.",
    recognition_moment:
      "orang kadang tidak menyadari seberapa besar peranmu dalam sebuah hasil.",
    energy: "Adaptive",
    motivation: "Power",
    identity_signal: "mempengaruhi situasi melalui relasi",
    expression_style: "menggerakkan sesuatu dari balik layar",
    decision_pattern: "menggunakan jaringan dan strategi sosial",
    stress_pattern: "merasa kurang terlihat atau dihargai",
    mirror_narrative:
      "kamu jarang perlu memaksakan sesuatu secara langsung. kamu memahami bagaimana hubungan antar orang bekerja dan menggunakan itu untuk membuat sesuatu berjalan.",
    inner_tension:
      "karena sering bekerja di balik layar, kamu kadang merasa kontribusimu tidak terlihat.",
    growth_direction:
      "sesekali menunjukkan peranmu secara terbuka akan membuat orang lebih memahami nilai dari strategimu.",
    artifact_family: "force",
    theme: "air"
  },
  {
    id: "adaptive-creation",
    name: "Adaptive Creation",
    identity_hook: "Perangkai Ide",
    behavioral_trigger:
      "kamu sering mengambil ide dari berbagai tempat lalu menggabungkannya menjadi sesuatu yang baru.",
    recognition_moment:
      "kamu kadang merasa idemu tidak benar-benar orisinal, padahal kemampuanmu merangkai ide justru yang membuatnya unik.",
    energy: "Adaptive",
    motivation: "Creation",
    identity_signal: "menghubungkan ide dari berbagai sumber",
    expression_style: "mengolah ulang konsep menjadi solusi baru",
    decision_pattern: "kombinasi kreatif dari berbagai inspirasi",
    stress_pattern: "terlalu banyak opsi membuat fokus pecah",
    mirror_narrative:
      "kamu sering melihat hubungan antara hal-hal yang tidak terpikirkan orang lain. ide dari berbagai tempat bisa kamu gabungkan menjadi sesuatu yang terasa segar.",
    inner_tension:
      "karena selalu melihat kemungkinan baru, kamu kadang kesulitan memutuskan kapan sebuah ide benar-benar selesai.",
    growth_direction:
      "menentukan titik selesai pada sebuah karya akan membuat kreativitasmu menghasilkan dampak yang lebih nyata.",
    artifact_family: "craft",
    theme: "air"
  },
  {
    id: "adaptive-adaptation",
    name: "Adaptive Adaptation",
    identity_hook: "Kameleon Sosial",
    behavioral_trigger:
      "kamu biasanya bisa menyesuaikan gaya bicara dan cara berinteraksi dengan cepat ketika berada di lingkungan baru.",
    recognition_moment:
      "orang sering merasa kamu mudah nyambung dengan siapa saja.",
    energy: "Adaptive",
    motivation: "Adaptation",
    identity_signal: "fleksibel dalam berbagai lingkungan sosial",
    expression_style: "menyesuaikan diri dengan cepat",
    decision_pattern: "respons terhadap perubahan situasi",
    stress_pattern: "kebingungan tentang identitas diri",
    mirror_narrative:
      "kamu bisa masuk ke berbagai kelompok sosial tanpa terlihat canggung. kemampuan membaca situasi membuatmu cepat menemukan cara berinteraksi yang tepat.",
    inner_tension:
      "karena terlalu mudah beradaptasi, kamu kadang bertanya-tanya mana bagian dari dirimu yang benar-benar asli.",
    growth_direction:
      "memiliki satu nilai inti yang tidak berubah akan memberimu rasa stabil di tengah berbagai lingkungan.",
    artifact_family: "flow",
    theme: "air"
  },
  {
    id: "adaptive-insight",
    name: "Adaptive Insight",
    identity_hook: "Pembaca Pola",
    behavioral_trigger:
      "kamu sering bisa memprediksi masalah dalam sebuah tim hanya dengan melihat pola komunikasi mereka.",
    recognition_moment:
      "orang kadang menyebutnya firasat, padahal kamu hanya sangat peka membaca dinamika sistem.",
    energy: "Adaptive",
    motivation: "Insight",
    identity_signal: "melihat pola dalam dinamika kelompok",
    expression_style: "menganalisis hubungan antar peristiwa",
    decision_pattern: "berdasarkan pola sistemik",
    stress_pattern: "melihat terlalu banyak kemungkinan",
    mirror_narrative:
      "kamu tidak melihat kejadian sebagai peristiwa tunggal. bagimu semuanya adalah bagian dari pola yang lebih besar.",
    inner_tension:
      "melihat terlalu banyak sisi dari suatu situasi kadang membuatmu sulit memberi jawaban yang sederhana.",
    growth_direction:
      "menyederhanakan wawasanmu menjadi langkah konkret akan membuat ide-idemu lebih mudah diterapkan.",
    artifact_family: "signal",
    theme: "air"
  },

  // KAMIS — Expansive Energy (Theme: air)
  {
    id: "expansive-harmony",
    name: "Expansive Harmony",
    identity_hook: "Pengayom Perspektif",
    behavioral_trigger:
      "ketika banyak orang berbeda pendapat, kamu biasanya mencoba melihat gambaran yang lebih besar agar semua bisa tetap berjalan bersama.",
    recognition_moment:
      "orang sering merasa aman ketika kamu memimpin diskusi karena kamu mempertimbangkan semua sudut pandang.",
    energy: "Expansive",
    motivation: "Harmony",
    identity_signal: "melihat kebutuhan banyak orang sekaligus",
    expression_style: "mengajak orang berkembang bersama",
    decision_pattern: "berdasarkan dampak jangka panjang",
    stress_pattern: "terlalu banyak memikul tanggung jawab",
    mirror_narrative:
      "kamu memiliki cara melihat situasi dari perspektif yang lebih luas. ketika orang lain terjebak pada kepentingan masing-masing, kamu mencoba menemukan solusi yang tetap menguntungkan banyak pihak.",
    inner_tension:
      "karena sering menjadi tempat bergantung banyak orang, kamu kadang merasa kelelahan memikul ekspektasi yang terlalu besar.",
    growth_direction:
      "belajar membagi tanggung jawab dengan orang lain akan membuat visimu tetap berjalan tanpa harus kamu tanggung sendirian.",
    artifact_family: "balance",
    theme: "air"
  },
  {
    id: "expansive-power",
    name: "Expansive Power",
    identity_hook: "Pemimpin Visioner",
    behavioral_trigger:
      "kamu sering melihat potensi besar dalam sebuah ide dan langsung memikirkan bagaimana memperbesarnya.",
    recognition_moment:
      "orang kadang merasa terintimidasi oleh ambisimu, padahal kamu hanya ingin menciptakan dampak yang lebih luas.",
    energy: "Expansive",
    motivation: "Power",
    identity_signal: "mendorong pertumbuhan skala besar",
    expression_style: "membawa orang menuju visi yang lebih besar",
    decision_pattern: "berdasarkan visi masa depan",
    stress_pattern: "tidak sabar pada perkembangan kecil",
    mirror_narrative:
      "kamu jarang puas dengan pencapaian kecil. ketika melihat peluang, kamu langsung membayangkan bagaimana hal itu bisa berkembang menjadi sesuatu yang jauh lebih besar.",
    inner_tension:
      "fokusmu pada masa depan kadang membuatmu sulit menikmati apa yang sudah berhasil dicapai hari ini.",
    growth_direction:
      "belajar merayakan pencapaian kecil akan memberimu energi untuk terus melangkah menuju visi yang lebih besar.",
    artifact_family: "force",
    theme: "air"
  },
  {
    id: "expansive-creation",
    name: "Expansive Creation",
    identity_hook: "Arsitek Dunia Baru",
    behavioral_trigger:
      "kamu sering memikirkan proyek besar yang terasa terlalu ambisius bagi orang lain.",
    recognition_moment:
      "orang kadang merasa idemu terlalu besar atau tidak realistis.",
    energy: "Expansive",
    motivation: "Creation",
    identity_signal: "membayangkan sistem dan konsep baru",
    expression_style: "membangun visi masa depan",
    decision_pattern: "perencanaan konseptual jangka panjang",
    stress_pattern: "frustrasi pada keterbatasan teknis",
    mirror_narrative:
      "kamu tidak hanya memikirkan satu produk atau ide kecil. kamu memikirkan bagaimana sebuah sistem bisa berubah dan membuka kemungkinan baru bagi banyak orang.",
    inner_tension:
      "visi besarmu kadang membuatmu merasa sendirian karena tidak semua orang mampu melihat sejauh yang kamu bayangkan.",
    growth_direction:
      "memecah visi besar menjadi langkah kecil akan membuat orang lain lebih mudah ikut berjalan bersamamu.",
    artifact_family: "craft",
    theme: "air"
  },
  {
    id: "expansive-adaptation",
    name: "Expansive Adaptation",
    identity_hook: "Penjelajah Peluang",
    behavioral_trigger:
      "kamu sering tertarik mencoba hal baru bahkan ketika itu berarti meninggalkan zona nyaman.",
    recognition_moment:
      "orang kadang mengira kamu tidak bisa fokus, padahal kamu hanya ingin mengeksplorasi banyak kemungkinan.",
    energy: "Expansive",
    motivation: "Adaptation",
    identity_signal: "terbuka pada berbagai peluang hidup",
    expression_style: "menjelajahi pengalaman baru",
    decision_pattern: "eksplorasi kemungkinan",
    stress_pattern: "cepat merasa bosan pada rutinitas",
    mirror_narrative:
      "kamu melihat dunia sebagai tempat penuh kemungkinan. pengalaman baru selalu terasa menarik karena setiap perjalanan memberimu perspektif yang berbeda.",
    inner_tension:
      "keinginan untuk terus menjelajah kadang membuatmu sulit bertahan cukup lama pada satu jalur.",
    growth_direction:
      "memberi waktu lebih lama pada satu perjalanan akan memberimu kedalaman pengalaman yang tidak bisa didapatkan dari sekadar mencoba banyak hal.",
    artifact_family: "flow",
    theme: "air"
  },
  {
    id: "expansive-insight",
    name: "Expansive Insight",
    identity_hook: "Perumus Makna",
    behavioral_trigger:
      "kamu sering mencoba menghubungkan sebuah kejadian dengan prinsip hidup yang lebih besar.",
    recognition_moment:
      "orang kadang menganggapmu terlalu teoritis atau filosofis.",
    energy: "Expansive",
    motivation: "Insight",
    identity_signal: "mencari pola dan makna universal",
    expression_style: "membangun kerangka berpikir besar",
    decision_pattern: "analisis konseptual",
    stress_pattern: "terlalu jauh dari detail praktis",
    mirror_narrative:
      "kamu sering melihat hubungan antara berbagai bidang yang tampak tidak berkaitan. bagimu setiap pengalaman adalah bagian dari pola yang lebih besar.",
    inner_tension:
      "berpikir dalam skala besar kadang membuatmu merasa jauh dari realitas sehari-hari.",
    growth_direction:
      "membumikan ide besar menjadi langkah kecil akan membuat pemikiranmu lebih berdampak di dunia nyata.",
    artifact_family: "signal",
    theme: "air"
  },

  // JUMAT — Harmonizing Energy (Theme: flow)
  {
    id: "harmonizing-harmony",
    name: "Harmonizing Harmony",
    identity_hook: "Penjaga Kedamaian",
    behavioral_trigger:
      "kamu sering menahan pendapatmu sendiri agar percakapan tidak berubah menjadi konflik.",
    recognition_moment:
      "orang sering mengira kamu baik-baik saja dengan semuanya, padahal kamu hanya tidak ingin memperkeruh keadaan.",
    energy: "Harmonizing",
    motivation: "Harmony",
    identity_signal: "menciptakan rasa aman dalam hubungan",
    expression_style: "membangun percakapan yang hangat",
    decision_pattern: "berdasarkan kesejahteraan bersama",
    stress_pattern: "menyimpan perasaan sendiri terlalu lama",
    mirror_narrative:
      "orang sering merasa lebih tenang ketika berbicara denganmu. kamu mampu menciptakan ruang yang membuat orang lain merasa didengar tanpa dihakimi.",
    inner_tension:
      "karena sering menjaga kedamaian, kamu kadang menekan perasaanmu sendiri agar orang lain tetap nyaman.",
    growth_direction:
      "belajar menyampaikan perasaanmu secara jujur akan membuat hubunganmu lebih sehat dan tidak hanya bergantung pada pengorbananmu.",
    artifact_family: "balance",
    theme: "flow"
  },
  {
    id: "harmonizing-power",
    name: "Harmonizing Power",
    identity_hook: "Pengaruh Lembut",
    behavioral_trigger:
      "kamu sering berhasil mempengaruhi orang lain tanpa perlu menggunakan tekanan atau perintah.",
    recognition_moment:
      "orang kadang menganggapmu terlalu lembut, padahal pendekatanmu justru membuat orang lebih mudah menerima perubahan.",
    energy: "Harmonizing",
    motivation: "Power",
    identity_signal: "mempengaruhi melalui empati",
    expression_style: "menggerakkan orang lewat pengertian",
    decision_pattern: "mempertimbangkan dampak emosional",
    stress_pattern: "takut melukai perasaan orang lain",
    mirror_narrative:
      "kamu jarang memimpin dengan suara keras. sebaliknya, orang sering mengikuti arahmu karena mereka merasa dipahami olehmu.",
    inner_tension:
      "keinginan untuk menjaga perasaan orang lain kadang membuatmu ragu mengambil keputusan yang tegas.",
    growth_direction:
      "memegang prinsipmu dengan jelas akan membuat pengaruhmu semakin kuat tanpa kehilangan kelembutan yang menjadi kekuatanmu.",
    artifact_family: "force",
    theme: "flow"
  },
  {
    id: "harmonizing-creation",
    name: "Harmonizing Creation",
    identity_hook: "Pembuat Kolaborasi",
    behavioral_trigger:
      "kamu merasa ide menjadi jauh lebih hidup ketika dikerjakan bersama orang lain.",
    recognition_moment:
      "kamu kadang merasa kontribusimu kecil, padahal kemampuanmu menyatukan ide banyak orang adalah kunci dari karya itu.",
    energy: "Harmonizing",
    motivation: "Creation",
    identity_signal: "menghidupkan kreativitas dalam tim",
    expression_style: "mencipta melalui kolaborasi",
    decision_pattern: "mengembangkan ide bersama",
    stress_pattern: "kehilangan identitas dalam kelompok",
    mirror_narrative:
      "kamu mampu menggabungkan berbagai ide dari orang berbeda menjadi sesuatu yang terasa utuh. hasil akhirnya sering terasa lebih manusiawi dan hangat.",
    inner_tension:
      "karena terlalu fokus pada kolaborasi, kamu kadang lupa memberi ruang bagi ide pribadimu sendiri.",
    growth_direction:
      "memberi tempat bagi suara kreatifmu sendiri akan membuat kolaborasi yang kamu bangun menjadi lebih kuat.",
    artifact_family: "craft",
    theme: "flow"
  },
  {
    id: "harmonizing-adaptation",
    name: "Harmonizing Adaptation",
    identity_hook: "Penjaga Ritme Sosial",
    behavioral_trigger:
      "kamu sering menjadi orang yang menyadari ketegangan dalam ruangan dan mencoba mencairkannya.",
    recognition_moment:
      "orang melihatmu sebagai sosok yang stabil, meskipun kamu sendiri sering merasa lelah menjaga semuanya tetap berjalan baik.",
    energy: "Harmonizing",
    motivation: "Adaptation",
    identity_signal: "menjaga keseimbangan hubungan",
    expression_style: "menyesuaikan diri demi kelancaran interaksi",
    decision_pattern: "memastikan dinamika sosial tetap sehat",
    stress_pattern: "kesulitan mengatakan tidak",
    mirror_narrative:
      "kamu sering menjadi orang yang memastikan hubungan tetap berjalan baik. ketika konflik muncul, kamu biasanya yang pertama mencoba menenangkan situasi.",
    inner_tension:
      "peran sebagai penyeimbang sering membuatmu merasa harus selalu tersedia bagi orang lain.",
    growth_direction:
      "belajar mengatakan tidak ketika diperlukan akan menjaga energimu tetap seimbang.",
    artifact_family: "flow",
    theme: "flow"
  },
  {
    id: "harmonizing-insight",
    name: "Harmonizing Insight",
    identity_hook: "Pendengar Hati",
    behavioral_trigger:
      "orang sering merasa nyaman menceritakan hal pribadi kepadamu bahkan ketika kalian belum terlalu dekat.",
    recognition_moment:
      "kamu sering memahami perasaan orang lain bahkan sebelum mereka menjelaskannya.",
    energy: "Harmonizing",
    motivation: "Insight",
    identity_signal: "membaca emosi manusia dengan tajam",
    expression_style: "memahami luka dan kebutuhan orang lain",
    decision_pattern: "intuisi interpersonal",
    stress_pattern: "kelelahan karena empati",
    mirror_narrative:
      "kamu memiliki empati yang dalam terhadap pengalaman manusia. banyak orang merasa dimengerti ketika berbicara denganmu.",
    inner_tension:
      "karena sering menjadi tempat orang lain berbagi cerita, kamu kadang merasa tidak ada ruang untuk menceritakan bebanmu sendiri.",
    growth_direction:
      "mengizinkan dirimu untuk juga menerima dukungan dari orang lain akan menyeimbangkan empati yang kamu berikan.",
    artifact_family: "signal",
    theme: "flow"
  },

  // SABTU — Grounded Energy (Theme: ground)
  {
    id: "grounded-harmony",
    name: "Grounded Harmony",
    identity_hook: "Penjaga Rumah",
    behavioral_trigger:
      "kamu sering merapikan hal-hal kecil di sekitar hanya agar suasana terasa lebih tenang dan stabil.",
    recognition_moment:
      "orang kadang mengira kamu terlalu kaku dengan aturan, padahal kamu hanya ingin semua orang merasa aman.",
    energy: "Grounded",
    motivation: "Harmony",
    identity_signal: "menciptakan stabilitas dalam lingkungan",
    expression_style: "menjaga keteraturan dan kenyamanan",
    decision_pattern: "memprioritaskan keamanan jangka panjang",
    stress_pattern: "gelisah ketika situasi terasa kacau",
    mirror_narrative:
      "banyak orang merasa lebih tenang ketika berada di sekitarmu. kamu menciptakan rasa stabil yang membuat lingkungan terasa lebih aman.",
    inner_tension:
      "karena terlalu menjaga keteraturan, kamu kadang merasa tidak nyaman ketika harus menghadapi perubahan mendadak.",
    growth_direction:
      "memberi ruang pada sedikit ketidakpastian akan membuatmu lebih fleksibel tanpa kehilangan stabilitas yang menjadi kekuatanmu.",
    artifact_family: "balance",
    theme: "ground"
  },
  {
    id: "grounded-power",
    name: "Grounded Power",
    identity_hook: "Pijakan Kokoh",
    behavioral_trigger:
      "kamu sering tetap berpegang pada prinsipmu meskipun orang lain sedang mengikuti tren baru.",
    recognition_moment:
      "orang kadang menganggapmu keras kepala, padahal kamu hanya tidak mudah terpengaruh oleh hal yang belum terbukti.",
    energy: "Grounded",
    motivation: "Power",
    identity_signal: "memegang prinsip yang stabil",
    expression_style: "memberikan kepastian dalam keputusan",
    decision_pattern: "berdasarkan nilai yang sudah terbukti",
    stress_pattern: "sulit menerima perubahan cepat",
    mirror_narrative:
      "kamu adalah tipe orang yang memberikan rasa kepastian di tengah perubahan. ketika banyak orang ragu, kamu tetap berdiri pada nilai yang kamu yakini benar.",
    inner_tension:
      "keteguhanmu kadang membuatmu sulit menyesuaikan diri dengan perubahan yang sebenarnya diperlukan.",
    growth_direction:
      "belajar mengevaluasi kembali prinsip lama akan membuat kekuatanmu tetap relevan dengan situasi baru.",
    artifact_family: "force",
    theme: "ground"
  },
  {
    id: "grounded-creation",
    name: "Grounded Creation",
    identity_hook: "Pembangun Tekun",
    behavioral_trigger:
      "kamu lebih suka memastikan satu detail benar-benar selesai daripada berpindah ke banyak hal sekaligus.",
    recognition_moment:
      "orang kadang merasa kamu terlalu lambat, padahal kamu hanya ingin memastikan hasilnya benar-benar kuat.",
    energy: "Grounded",
    motivation: "Creation",
    identity_signal: "membangun sesuatu dengan ketelitian tinggi",
    expression_style: "bekerja secara bertahap dan konsisten",
    decision_pattern: "proses metodis",
    stress_pattern: "tidak sabar melihat hasil instan",
    mirror_narrative:
      "kamu percaya bahwa sesuatu yang kuat dibangun dari proses yang jujur. kamu tidak tertarik pada hasil instan yang tidak bertahan lama.",
    inner_tension:
      "fokus pada detail kadang membuatmu sulit melihat gambaran yang lebih besar dari apa yang sedang kamu bangun.",
    growth_direction:
      "melihat tujuan besar dari prosesmu akan membuat kerja kerasmu terasa lebih bermakna.",
    artifact_family: "craft",
    theme: "ground"
  },
  {
    id: "grounded-adaptation",
    name: "Grounded Adaptation",
    identity_hook: "Pemecah Masalah Praktis",
    behavioral_trigger:
      "kamu sering langsung memperbaiki sesuatu ketika melihat cara kerja yang tidak efisien.",
    recognition_moment:
      "orang kadang menganggapmu terlalu fokus pada detail teknis.",
    energy: "Grounded",
    motivation: "Adaptation",
    identity_signal: "menemukan solusi praktis dengan cepat",
    expression_style: "mengoptimalkan cara kerja sistem",
    decision_pattern: "berdasarkan fakta dan hasil nyata",
    stress_pattern: "frustrasi pada proses yang tidak efisien",
    mirror_narrative:
      "ketika orang lain masih membicarakan masalah, kamu biasanya sudah mencoba memperbaikinya. kamu lebih tertarik pada solusi nyata daripada teori panjang.",
    inner_tension:
      "fokus pada efisiensi kadang membuat orang lain merasa kamu terlalu dingin terhadap aspek emosional.",
    growth_direction:
      "memahami sisi manusia dari sebuah sistem akan membuat solusi yang kamu bangun lebih lengkap.",
    artifact_family: "flow",
    theme: "ground"
  },
  {
    id: "grounded-insight",
    name: "Grounded Insight",
    identity_hook: "Pengamat Realitas",
    behavioral_trigger:
      "kamu sering memikirkan skenario terburuk lebih dulu agar semuanya tetap berjalan aman.",
    recognition_moment:
      "orang kadang menganggapmu pesimis, padahal kamu hanya mencoba melihat realitas secara jujur.",
    energy: "Grounded",
    motivation: "Insight",
    identity_signal: "melihat dunia secara realistis",
    expression_style: "menganalisis situasi berdasarkan fakta",
    decision_pattern: "logika praktis",
    stress_pattern: "sinis terhadap optimisme berlebihan",
    mirror_narrative:
      "kamu melihat dunia apa adanya tanpa terlalu banyak ilusi. pendekatan realistismu sering membantu orang lain menghindari kesalahan besar.",
    inner_tension:
      "melihat terlalu jelas sisi realistis dunia kadang membuatmu sulit percaya pada kemungkinan baru.",
    growth_direction:
      "memberi ruang bagi harapan dan eksperimen akan memperkaya cara pandangmu tanpa menghilangkan ketajaman analisismu.",
    artifact_family: "signal",
    theme: "ground"
  }
];
