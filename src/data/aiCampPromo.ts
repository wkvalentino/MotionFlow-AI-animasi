export const DEFAULT_AI_CAMP_REFERRAL_LINK = 'go.dbs.com/dbsfaicamp';
export const AI_CAMP_REFERRAL_STORAGE_KEY = 'motionforge_aicamp_referral_link';

export interface AiCampConcept {
  id: string;
  audienceLabel: string;
  duration: string;
  title: string;
  hook: string;
  umumHighlights: string[];
  smkHighlights: string[];
  mahasiswaHighlights: string[];
  minimaxScriptTemplate: string;
  captionTemplate: string;
  previewOverrides: {
    top: string;
    main: string;
    accent: string;
    terminal: string;
    chapterScripts: Record<string, string>;
  };
}

export const AI_CAMP_FEATURED_CONCEPT: AiCampConcept = {
  id: 'aicamp-unified',
  audienceLabel: 'Umum & Pemula · Murid SMK (PKL) · Mahasiswa (s/d 20 SKS)',
  duration: '97 Detik',
  title:
    'Kenalan dengan AI Engineer & Data Science — Peluang Belajar 100% Gratis untuk Umum, SMK hingga Mahasiswa (s/d 20 SKS)!',
  hook:
    'Pernah kepikiran kenapa hampir semua industri sekarang — dari perbankan, e-commerce, sampai startup — lagi rebutan talenta AI Engineer dan Data Science? AI Engineer membangun model dan sistem cerdas, sementara Data Science mengolah data besar jadi keputusan bisnis.',
  umumHighlights: [
    'Terbuka untuk siapa saja (WNI umum & pemula) tanpa memandang latar belakang IT',
    'Mulai dari nol lewat platform microlearning Bitt by Dicoding (Intro to AI, Financial Literacy, Soft Skill, Future Job)',
    'Kumpulkan milestone badges & buka peluang Beasiswa Progresif secara gratis 100%',
  ],
  smkHighlights: [
    'Terbuka untuk murid SMK aktif semua jurusan dengan peluang konversi PKL sesuai kebijakan sekolah',
    'Batas daftar Beasiswa Intensif SMK lebih awal: tutup 31 Desember 2026 (LoA: 8 Jan 2027)',
    'Periode belajar Intensif SMK berjalan Januari – Mei 2027 + Sertifikat Global, Capstone UMKM & Hackathon',
  ],
  mahasiswaHighlights: [
    'Peluang konversi hingga 20 SKS, SKPI, atau PKL (sesuai kebijakan kampus & Kemdiktisaintek)',
    'Pilih jalur AI Engineer atau Data Science berstandar global + bimbingan praktisi IT & staf Bank DBS',
    'Periode Intensif Universitas: Februari – Juli 2027 (pendaftaran buka s/d 31 Januari 2027)',
  ],
  minimaxScriptTemplate: `Pernah kepikiran kenapa hampir semua industri sekarang — dari perbankan, e-commerce, sampai startup — lagi gencar cari talenta AI Engineer dan Data Science?!

Singkatnya begini... AI Engineer bertugas merancang model machine learning, integrasi AI, hingga membangun sistem cerdas yang dipakai langsung oleh pengguna. Sementara Data Science mengolah data besar dan membaca pola statistik untuk melahirkan keputusan bisnis yang tajam!

Sayangnya... banyak yang pengen belajar materi AI Engineer dan Data Science tapi terhalang biaya mahal atau bingung mulai dari mana!

Nah, di sinilah jawabannya! Kenalan sama AI Camp powered by DBS Foundation kolaborasi bareng Dicoding — program beasiswa 100% gratis yang membuka tepat dua learning path tersebut: AI Engineer dan Data Science!

Buat kamu masyarakat umum dan pemula tanpa background IT... tenang aja! Kamu bisa mulai dari nol lewat platform microlearning Bitt by Dicoding dengan materi singkat seperti Intro to AI, literasi keuangan, sampai soft skill.

Buat murid SMK dari semua jurusan juga wajib ikutan! Ada peluang konversi PKL dan sertifikat global... tapi catat, pendaftaran Beasiswa Intensif SMK ditutup lebih awal tanggal 31 Desember 2026 dan kelasnya berjalan Januari sampai Mei 2027!

Sedangkan buat mahasiswa D3, D4, atau S1 semua jurusan... selain ngerjain Capstone Project buat UMKM dan ikut Hackathon bareng praktisi IT, kamu berkesempatan konversi hingga 20 SKS, SKPI, atau PKL dengan kelas intensif Februari sampai Juli 2027!

Pendaftaran umum dan mahasiswa dibuka dari 20 November 2026 sampai 31 Januari 2027! Yuk langsung amankan kuotamu sekarang lewat link {{REFERRAL_LINK}}. Link pendaftarannya sudah saya taruh di caption. Save video ini biar nggak lupa, dan follow Waveno.ai!`,
  captionTemplate: `Kenapa industri sekarang lagi rebutan AI Engineer & Data Science? 🚀
Karena AI Engineer membangun sistem & model cerdas, sementara Data Science mengubah data besar jadi keputusan bisnis yang akurat!

Pengen kuasai dua skill paling dicari ini tanpa biaya? Kenalan sama AI Camp powered by DBS Foundation × Dicoding — Beasiswa 100% GRATIS dengan 2 Learning Path utama:
🔹 AI Engineer
🔹 Data Science

Program ini terbuka untuk semua kalangan:
✅ Umum & Pemula: Tanpa memandang latar belakang IT! Mulai bertahap di Bitt by Dicoding (Intro to AI, Financial Literacy, Soft Skill, Future Job).
🏫 Murid SMK (Semua Jurusan): Peluang konversi PKL sesuai kebijakan sekolah + Sertifikat Global! (⚠️ Daftar Intensif SMK tutup lebih awal: 31 Des 2026 · Kelas: Jan – Mei 2027)
🎓 Mahasiswa D3/D4/S1 (Semua Jurusan): Peluang konversi hingga 20 SKS / SKPI / PKL + Capstone Project UMKM & Hackathon! (Daftar s/d 31 Jan 2027 · Kelas: Feb – Jul 2027)

Jangan sampai kehabisan kuota! Mau link pendaftarannya?
👉 Komen **"MAU"** di bawah, nanti langsung saya kirim!

⚠️ **Wajib setelah daftar**: tuntaskan **Misi 1** (minimal **1 course Financial Literacy** + **1 course Inspirational**) supaya pendaftaranmu langsung aktif & valid!

Save video ini biar nggak lupa tanggalnya, dan follow @waveno.ai untuk tips & peluang AI lainnya!

#AICamp #DBSFoundation #Dicoding #DBSFoundationID #ImpactBeyondBanking #AIEngineer #DataScience #KonversiSKS #BeasiswaSMK #WavenoAI`,
  previewOverrides: {
    top: 'WAWASAN KARIER & TEKNOLOGI 2026',
    main: 'AI Engineer &',
    accent: 'Data Science',
    terminal: '{{REFERRAL_LINK}}',
    chapterScripts: {
      hook: 'Pernah nggak sih kamu mikir... kenapa sekarang hampir semua industri lagi rebutan talenta AI Engineer dan Data Science?',
      pillars:
        'Gampangnya gini: AI Engineer itu yang bikin sistem pintar dan asisten otomatis. Sementara Data Science yang baca pola data biar keputusan bisnis makin tepat.',
      confused:
        'Keren banget kan? Tapi jujur... pasti banyak dari kita yang bingung mulai dari mana. Materinya kelihatan rumit, alurnya nggak jelas, terus takut biayanya mahal.',
      languages:
        'Kabar baiknya, kamu nggak perlu jalan sendiri! Sekarang ada AI Camp powered by DBS Foundation bareng Dicoding — beasiswa 100% gratis, dan pemula bisa mulai beneran dari nol!',
      problem:
        'Entah kamu umum atau pemula, murid SMK semua jurusan, sampai mahasiswa — semuanya diajak gabung, lengkap dengan Capstone Project seru bareng tim!',
      framework:
        'Benefitnya sayang banget kalau dilewatkan: 100% gratis tanpa biaya, peluang konversi hingga 20 SKS buat mahasiswa, PKL buat SMK, plus sertifikat siap kerja!',
      styling:
        'Catat tanggal pentingnya biar nggak kelewatan ya! Intensif SMK tutup 31 Desember 2026, sedangkan umum dan mahasiswa dibuka sampai 31 Januari 2027.',
      workflow:
        'Kesempatan kayak gini sayang kalau cuma lewat di FYP. Yuk daftar lewat link pendaftaran ini, lalu tuntaskan Misi 1: cukup satu course Financial Literacy dan satu course Inspirational, biar pendaftaranmu langsung aktif dan valid!',
      cta: "Mau link pendaftarannya? Tulis aja 'MAU' di kolom komentar, nanti langsung saya kirim! Save video ini biar nggak lupa tanggalnya, dan follow Waveno.ai untuk peluang AI lainnya!",
    },
  },
};

export function resolveReferralText(template: string, referralLink: string): string {
  const cleanLink = referralLink.trim() || DEFAULT_AI_CAMP_REFERRAL_LINK;
  return template.replace(/\{\{REFERRAL_LINK\}\}/g, cleanLink);
}
