export interface Package {
  id: string;
  name: string;
  price: string;
  duration: string;
  hotel: string;
  airline: string;
  room: string;
  features: string[];
  popular?: boolean;
}

export interface Schedule {
  id: string;
  month: string;
  airline: string;
  duration: string;
  available: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const packages: Package[] = [
  {
    id: "reguler",
    name: "Umrah Reguler",
    price: "Mulai Rp 25.000.000",
    duration: "9 Hari",
    hotel: "Hotel Bintang 4",
    airline: "Garuda Indonesia",
    room: "Triple/Quad",
    features: [
      "Tiket pesawat PP",
      "Hotel dekat Masjidil Haram",
      "Makan 3x sehari",
      "Bus AC",
      "Pembimbing Ustadz",
      "Manasik",
      "Visa Umrah",
      "Asuransi",
    ],
  },
  {
    id: "plus",
    name: "Umrah Plus",
    price: "Mulai Rp 35.000.000",
    duration: "12 Hari",
    hotel: "Hotel Bintang 5",
    airline: "Saudi Airlines",
    room: "Double/Triple",
    popular: true,
    features: [
      "Tiket pesawat PP",
      "Hotel premium dekat Masjid",
      "Makan 3x sehari",
      "Bus AC VIP",
      "Pembimbing Ustadz senior",
      "Manasik lengkap",
      "Visa Umrah",
      "Asuransi premium",
      "City tour Makkah & Madinah",
    ],
  },
  {
    id: "vip",
    name: "Umrah VIP",
    price: "Mulai Rp 45.000.000",
    duration: "12 Hari",
    hotel: "Hotel Bintang 5 Premium",
    airline: "Saudi Airlines Business",
    room: "Single/Double",
    features: [
      "Tiket pesawat PP Business",
      "Hotel premium terbaik",
      "Makan 3x sehari premium",
      "Bus AC VIP",
      "Pembimbing Ustadz senior",
      "Manasik lengkap",
      "Visa Umrah",
      "Asuransi premium",
      "City tour Makkah & Madinah",
      "Konsultasi pribadi",
      "Dokumentasi perjalanan",
    ],
  },
];

export const schedules: Schedule[] = [
  {
    id: "1",
    month: "September 2025",
    airline: "Garuda Indonesia",
    duration: "12 Hari",
    available: false,
  },
  {
    id: "2",
    month: "Oktober 2025",
    airline: "Saudi Airlines",
    duration: "12 Hari",
    available: false,
  },
  {
    id: "3",
    month: "November 2025",
    airline: "Garuda Indonesia",
    duration: "9 Hari",
    available: true,
  },
  {
    id: "4",
    month: "Desember 2025",
    airline: "Saudi Airlines",
    duration: "12 Hari",
    available: true,
  },
  {
    id: "5",
    month: "Januari 2026",
    airline: "Garuda Indonesia",
    duration: "9 Hari",
    available: true,
  },
  {
    id: "6",
    month: "Februari 2026",
    airline: "Saudi Airlines",
    duration: "12 Hari",
    available: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Ahmad Rizki",
    location: "Jakarta",
    text: "Alhamdulillah, perjalanan Umrah sangat nyaman dan lancar. Pembimbing sangat ramah dan membantu. Hotel dekat Masjidil Haram, sangat memudahkan ibadah.",
    rating: 5,
    avatar: "/avatars/ahmad.jpg",
  },
  {
    id: "2",
    name: "Siti Nurhaliza",
    location: "Bandung",
    text: "Tim Aisyah Tour sangat profesional. Manasik yang diberikan sangat detail dan membantu sekali. Perjalanan berkesan dan penuh berkah.",
    rating: 5,
    avatar: "/avatars/siti.jpg",
  },
  {
    id: "3",
    name: "Muhammad Fadli",
    location: "Surabaya",
    text: "Paket Umrah Plus worth it banget. Hotel bintang 5, makan enak, dan pembimbing sangat sabar mengajari jamaah. Recommended!",
    rating: 5,
    avatar: "/avatars/fadli.jpg",
  },
  {
    id: "4",
    name: "Fatimah Azzahra",
    location: "Semarang",
    text: "Pertama kali Umrah dan sangat puas dengan pelayanan. Tim muthawwif 24 jam siap membantu. Insha Allah akan berangkat lagi.",
    rating: 5,
    avatar: "/avatars/fatimah.jpg",
  },
  {
    id: "5",
    name: "Abdul Rahman",
    location: "Yogyakarta",
    text: "Sudah 3x berangkat Umrah dengan Aisyah Tour. Konsisten memberikan pelayanan terbaik. Harga bersaing, kualitas premium.",
    rating: 5,
    avatar: "/avatars/abdul.jpg",
  },
];

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "Apa syarat dokumen untuk mendaftar Umrah?",
    answer:
      "Paspor asli minimal berlaku 6 bulan, KK, KTP, Akta Kelahiran, Surat Nikah (jika sudah menikah), dan foto 3x4 sebanyak 4 lembar.",
  },
  {
    id: "2",
    question: "Apakah ada syarat mahram untuk wanita?",
    answer:
      "Ya, wanita wajib didampingi mahram (suami, ayah, kakak/adik laki-laki, atau anak laki-laki). Jika tidak ada mahram, bisa bergabung dengan grup yang ada mahramnya.",
  },
  {
    id: "3",
    question: "Bagaimana dengan syarat kesehatan?",
    answer:
      "Jamaah harus dalam kondisi sehat jasmani dan rohani. Disarankan melakukan pemeriksaan kesehatan sebelum berangkat. Untuk lansia, perlu surat keterangan dokter.",
  },
  {
    id: "4",
    question: "Kapan pelunasan biaya Umrah?",
    answer:
      "DP 30% saat pendaftaran, pelunasan 70% maksimal 1 bulan sebelum keberangkatan. Pembayaran bisa dilakukan secara bertahap.",
  },
  {
    id: "5",
    question: "Bagaimana jika ingin membatalkan pendaftaran?",
    answer:
      "Pembatalan lebih dari 1 bulan sebelum keberangkatan dikenakan biaya administrasi 10%. Pembatalan kurang dari 1 bulan tidak dapat dikembalikan.",
  },
  {
    id: "6",
    question: "Apakah tersedia fasilitas kursi roda?",
    answer:
      "Ya, kami menyediakan kursi roda untuk jamaah yang membutuhkan. Mohon informasikan saat pendaftaran agar kami bisa mempersiapkan dengan baik.",
  },
  {
    id: "7",
    question: "Bagaimana dengan asuransi perjalanan?",
    answer:
      "Semua paket sudah termasuk asuransi perjalanan yang mencakup kecelakaan, sakit, dan kehilangan bagasi. Detail polis akan diberikan sebelum keberangkatan.",
  },
  {
    id: "8",
    question: "Apakah ada tambahan biaya lain?",
    answer:
      "Tidak ada biaya tersembunyi. Semua biaya sudah termasuk dalam paket. Yang tidak termasuk: biaya pribadi, shopping, dan tip untuk porter hotel.",
  },
  {
    id: "9",
    question: "Bagaimana jika ada perubahan jadwal penerbangan?",
    answer:
      "Kami akan menginformasikan perubahan jadwal secepat mungkin. Jika ada perubahan signifikan, jamaah berhak mendapatkan kompensasi sesuai ketentuan maskapai.",
  },
  {
    id: "10",
    question: "Apakah ada layanan pasca perjalanan?",
    answer:
      "Ya, kami menyediakan layanan pasca perjalanan termasuk bantuan pengurusan dokumen, konsultasi, dan informasi untuk perjalanan Umrah berikutnya.",
  },
];

export const facilities = {
  included: [
    "Tiket pesawat PP",
    "Hotel sesuai paket",
    "Makan 3x sehari",
    "Bus AC",
    "Pembimbing Ustadz",
    "Manasik",
    "Visa Umrah",
    "Asuransi perjalanan",
    "Tim muthawwif 24 jam",
    "Airport transfer",
    "Dokumentasi perjalanan",
  ],
  excluded: [
    "Biaya pribadi",
    "Shopping",
    "Tip porter",
    "Biaya tambahan hotel",
    "Makan di luar jadwal",
    "Transport pribadi",
  ],
};
