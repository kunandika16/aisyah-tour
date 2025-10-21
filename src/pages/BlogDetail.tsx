import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft,
  Share2,
  BookOpen,
  Tag,
  Heart,
  Facebook,
  Twitter,
  MessageCircle
} from 'lucide-react';
import { site } from '../config/site';

// Import gambar artikel
import artikel1 from '../assets/images/bg1.jpg';
import artikel2 from '../assets/images/bg2.jpg';
import artikel3 from '../assets/images/bg3.png';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState<any>(null);
  const [relatedArticles, setRelatedArticles] = useState<any[]>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  const allArticles = [
    {
      id: 1,
      title: "Panduan Lengkap Manasik Umrah untuk Pemula",
      excerpt: "Pelajari langkah demi langkah tata cara manasik Umrah yang benar sesuai sunnah Rasulullah SAW. Artikel ini akan membantu Anda memahami setiap ritual dengan detail.",
      content: `
        <h2>Pengantar Manasik Umrah</h2>
        <p>Manasik Umrah adalah pelatihan yang sangat penting sebelum berangkat ke Tanah Suci. Pelatihan ini memastikan setiap jamaah memahami tata cara ibadah Umrah dengan benar sesuai sunnah Rasulullah SAW.</p>
        
        <h2>Materi Manasik yang Dipelajari</h2>
        <h3>1. Tata Cara Ihram</h3>
        <p>Ihram adalah kondisi suci yang harus dilakukan sebelum memasuki Miqat. Beberapa hal yang perlu diperhatikan:</p>
        <ul>
          <li>Mandi sunnah ihram</li>
          <li>Memakai pakaian ihram (2 kain putih untuk pria)</li>
          <li>Berniat ihram dengan membaca talbiyah</li>
          <li>Memahami larangan-larangan ihram</li>
        </ul>
        
        <h3>2. Tata Cara Tawaf</h3>
        <p>Tawaf adalah mengelilingi Ka'bah sebanyak 7 kali. Urutan yang benar:</p>
        <ul>
          <li>Dimulai dari Hajar Aswad</li>
          <li>Ka'bah berada di sebelah kiri</li>
          <li>Setiap putaran dimulai dan berakhir di Hajar Aswad</li>
          <li>Membaca doa-doa yang disunnahkan</li>
        </ul>
        
        <h3>3. Tata Cara Sa'i</h3>
        <p>Sa'i adalah berlari-lari kecil antara Bukit Safa dan Marwah sebanyak 7 kali:</p>
        <ul>
          <li>Dimulai dari Bukit Safa</li>
          <li>Berlari-lari kecil di area hijau</li>
          <li>Membaca doa di setiap bukit</li>
          <li>Menghitung putaran dengan benar</li>
        </ul>
        
        <h3>4. Tata Cara Tahallul</h3>
        <p>Tahallul adalah mencukur rambut atau memotong sebagian rambut:</p>
        <ul>
          <li>Bisa dilakukan di area Sa'i</li>
          <li>Pria disunnahkan mencukur gundul</li>
          <li>Wanita memotong sepanjang ruas jari</li>
          <li>Setelah tahallul, larangan ihram sudah hilang</li>
        </ul>
        
        <h2>Tips Penting Manasik</h2>
        <ol>
          <li><strong>Datang tepat waktu</strong> - Jangan terlambat ke tempat manasik</li>
          <li><strong>Bawa alat tulis</strong> - Catat poin-poin penting</li>
          <li><strong>Praktek langsung</strong> - Ikuti simulasi dengan serius</li>
          <li><strong>Tanya jika ragu</strong> - Jangan malu bertanya</li>
          <li><strong>Review di rumah</strong> - Ulangi materi yang sudah dipelajari</li>
        </ol>
        
        <h2>Persiapan Setelah Manasik</h2>
        <p>Setelah mengikuti manasik, ada beberapa hal yang perlu dipersiapkan:</p>
        <ul>
          <li>Mempraktekkan tata cara di rumah</li>
          <li>Menghafal doa-doa penting</li>
          <li>Menyiapkan perlengkapan ihram</li>
          <li>Mempelajari lokasi-lokasi penting</li>
          <li>Membaca buku panduan tambahan</li>
        </ul>
        
        <h2>Kesimpulan</h2>
        <p>Manasik Umrah adalah investasi waktu yang sangat berharga. Dengan mengikuti pelatihan ini dengan serius, Anda akan lebih percaya diri dan siap menjalankan ibadah Umrah dengan benar. Ingat, persiapan yang matang akan membuat perjalanan ibadah Anda lebih berkah dan lancar.</p>
        
        <blockquote>
          <p>"Barangsiapa yang berhaji karena Allah dan tidak mengucapkan perkataan keji dan tidak berbuat kefasikan, maka dia kembali seperti pada hari dia dilahirkan oleh ibunya."</p>
          <cite>- HR. Bukhari dan Muslim</cite>
        </blockquote>
      `,
      author: "Ustadz Ahmad Fauzi",
      date: "18 Agustus 2024",
      readTime: "8 menit",
      category: "Manasik",
      image: artikel1,
      slug: "panduan-manasik-umrah-pemula",
      tags: ["Manasik", "Umrah", "Pemula", "Tata Cara"],
      featured: true,
      likeCount: 127
    },
    {
      id: 2,
      title: "Tips Memilih Hotel Terbaik Dekat Masjidil Haram",
      excerpt: "Kemudahan akses ke Masjidil Haram adalah prioritas utama saat memilih akomodasi. Temukan tips dan rekomendasi hotel terbaik dengan lokasi strategis.",
      content: `
        <h2>Pentingnya Lokasi Hotel</h2>
        <p>Memilih hotel yang tepat sangat penting untuk kenyamanan ibadah Umrah. Lokasi yang strategis akan menghemat waktu dan tenaga, sehingga Anda bisa fokus pada ibadah.</p>
        
        <h2>Kriteria Hotel Terbaik</h2>
        <h3>1. Jarak ke Masjidil Haram</h3>
        <p>Prioritas utama adalah jarak ke Masjidil Haram:</p>
        <ul>
          <li>Jarak ideal: 100-500 meter</li>
          <li>Waktu tempuh: 5-15 menit jalan kaki</li>
          <li>Jalur yang aman dan nyaman</li>
          <li>Fasilitas pedestrian yang baik</li>
        </ul>
        
        <h3>2. Fasilitas Hotel</h3>
        <p>Fasilitas yang harus tersedia:</p>
        <ul>
          <li>AC yang berfungsi dengan baik</li>
          <li>Kamar mandi dalam yang bersih</li>
          <li>WiFi yang stabil</li>
          <li>Lift yang berfungsi</li>
          <li>Restoran atau catering</li>
        </ul>
        
        <h3>3. Keamanan dan Kebersihan</h3>
        <p>Aspek keamanan yang perlu diperhatikan:</p>
        <ul>
          <li>Keamanan 24 jam</li>
          <li>Kebersihan kamar dan lingkungan</li>
          <li>Standar sanitasi yang baik</li>
          <li>Pemeliharaan fasilitas yang rutin</li>
        </ul>
        
        <h2>Rekomendasi Area Hotel</h2>
        <h3>1. Area Ajyad</h3>
        <p>Area ini sangat dekat dengan Masjidil Haram:</p>
        <ul>
          <li>Jarak: 100-300 meter</li>
          <li>Fasilitas: Lengkap dan modern</li>
          <li>Harga: Menengah ke atas</li>
          <li>Kelebihan: Sangat dekat dengan masjid</li>
        </ul>
        
        <h3>2. Area Aziziyah</h3>
        <p>Area ini sedikit lebih jauh tapi lebih tenang:</p>
        <ul>
          <li>Jarak: 500-1000 meter</li>
          <li>Fasilitas: Hotel bintang 4-5</li>
          <li>Harga: Lebih terjangkau</li>
          <li>Kelebihan: Lingkungan lebih tenang</li>
        </ul>
        
        <h2>Tips Memilih Hotel</h2>
        <ol>
          <li><strong>Cek review online</strong> - Baca ulasan dari jamaah sebelumnya</li>
          <li><strong>Lihat foto asli</strong> - Jangan hanya percaya foto promosi</li>
          <li><strong>Bandingkan harga</strong> - Cek beberapa agen travel</li>
          <li><strong>Tanya fasilitas</strong> - Pastikan semua kebutuhan tersedia</li>
          <li><strong>Cek kebijakan pembatalan</strong> - Untuk antisipasi perubahan jadwal</li>
        </ol>
        
        <h2>Fasilitas Tambahan yang Diperlukan</h2>
        <p>Beberapa fasilitas tambahan yang akan sangat membantu:</p>
        <ul>
          <li>Shuttle bus ke masjid</li>
          <li>Ruangan untuk shalat berjamaah</li>
          <li>Musholla di hotel</li>
          <li>Layanan laundry</li>
          <li>Mini market atau convenience store</li>
        </ul>
        
        <h2>Kesimpulan</h2>
        <p>Memilih hotel yang tepat membutuhkan pertimbangan yang matang. Utamakan lokasi yang dekat dengan Masjidil Haram, kemudian pertimbangkan fasilitas dan harga. Hotel yang baik akan membuat perjalanan Umrah Anda lebih nyaman dan berkah.</p>
      `,
      author: "Tim IDETour Travel",
      date: "15 Agustus 2024",
      readTime: "6 menit",
      category: "Akomodasi",
      image: artikel2,
      slug: "tips-memilih-hotel-dekat-masjidil-haram",
      tags: ["Hotel", "Masjidil Haram", "Akomodasi", "Tips"],
      featured: false,
      likeCount: 89
    },
    {
      id: 3,
      title: "Persiapan Dokumen dan Visa Umrah yang Harus Disiapkan",
      excerpt: "Dokumen dan visa adalah hal krusial yang harus dipersiapkan jauh-jauh hari. Ketahui semua persyaratan dan timeline yang diperlukan.",
      content: `
        <h2>Pentingnya Persiapan Dokumen</h2>
        <p>Persiapan dokumen dan visa Umrah harus dilakukan jauh-jauh hari untuk menghindari masalah di kemudian hari. Dokumen yang lengkap dan valid akan memastikan perjalanan ibadah Anda berjalan lancar.</p>
        
        <h2>Dokumen yang Diperlukan</h2>
        <h3>1. Dokumen Pribadi</h3>
        <p>Dokumen pribadi yang harus disiapkan:</p>
        <ul>
          <li>KTP asli dan fotokopi</li>
          <li>Kartu Keluarga (KK) asli dan fotokopi</li>
          <li>Akta kelahiran asli dan fotokopi</li>
          <li>Paspor dengan masa berlaku minimal 6 bulan</li>
          <li>Foto 3x4 sebanyak 4 lembar (background putih)</li>
        </ul>
        
        <h3>2. Dokumen Keuangan</h3>
        <p>Dokumen keuangan yang diperlukan:</p>
        <ul>
          <li>Slip gaji 3 bulan terakhir</li>
          <li>Rekening koran 3 bulan terakhir</li>
          <li>Surat keterangan kerja</li>
          <li>NPWP (jika ada)</li>
          <li>Surat izin dari perusahaan</li>
        </ul>
        
        <h3>3. Dokumen Medis</h3>
        <p>Dokumen kesehatan yang wajib:</p>
        <ul>
          <li>Surat keterangan sehat dari dokter</li>
          <li>Hasil tes COVID-19 (sesuai ketentuan terbaru)</li>
          <li>Vaksinasi yang diperlukan</li>
          <li>Riwayat penyakit (jika ada)</li>
        </ul>
        
        <h2>Proses Pengajuan Visa</h2>
        <h3>1. Timeline Persiapan</h3>
        <p>Jadwal persiapan dokumen:</p>
        <ul>
          <li>3-4 bulan sebelum keberangkatan: Mulai persiapan dokumen</li>
          <li>2-3 bulan sebelum keberangkatan: Pengajuan visa</li>
          <li>1 bulan sebelum keberangkatan: Konfirmasi visa</li>
          <li>1-2 minggu sebelum keberangkatan: Final check dokumen</li>
        </ul>
        
        <h3>2. Tahapan Pengajuan</h3>
        <p>Langkah-langkah pengajuan visa:</p>
        <ol>
          <li>Pendaftaran melalui travel agent</li>
          <li>Pengumpulan dokumen lengkap</li>
          <li>Verifikasi dokumen oleh travel agent</li>
          <li>Pengajuan ke Kedutaan Arab Saudi</li>
          <li>Proses verifikasi dan approval</li>
          <li>Penerbitan visa</li>
        </ol>
        
        <h2>Tips Persiapan Dokumen</h2>
        <ol>
          <li><strong>Buat checklist</strong> - Catat semua dokumen yang diperlukan</li>
          <li><strong>Fotokopi rangkap</strong> - Siapkan beberapa rangkap</li>
          <li><strong>Simpan dengan aman</strong> - Gunakan map atau folder khusus</li>
          <li><strong>Cek masa berlaku</strong> - Pastikan dokumen masih valid</li>
          <li><strong>Backup digital</strong> - Scan semua dokumen penting</li>
        </ol>
        
        <h2>Dokumen Tambahan yang Mungkin Diperlukan</h2>
        <p>Beberapa dokumen tambahan yang mungkin diminta:</p>
        <ul>
          <li>Surat rekomendasi dari tokoh agama</li>
          <li>Surat keterangan domisili</li>
          <li>Surat izin dari suami/istri</li>
          <li>Dokumen kepemilikan aset</li>
          <li>Surat keterangan hafalan Al-Qur'an (jika ada)</li>
        </ul>
        
        <h2>Hal yang Perlu Diperhatikan</h2>
        <p>Beberapa hal penting yang sering terlewat:</p>
        <ul>
          <li>Pastikan foto sesuai standar (tidak boleh menggunakan filter)</li>
          <li>Dokumen harus dalam kondisi baik dan tidak rusak</li>
          <li>Terjemahan dokumen harus dalam bahasa Arab atau Inggris</li>
          <li>Dokumen harus legalisir jika diperlukan</li>
          <li>Simpan salinan dokumen di tempat yang berbeda</li>
        </ul>
        
        <h2>Kesimpulan</h2>
        <p>Persiapan dokumen dan visa Umrah membutuhkan ketelitian dan kesabaran. Mulai persiapan sedini mungkin dan pastikan semua dokumen lengkap dan valid. Dengan persiapan yang matang, perjalanan ibadah Umrah Anda akan berjalan lancar dan berkah.</p>
        
        <blockquote>
          <p>"Sesungguhnya Allah SWT telah mewajibkan haji atas kalian, maka tunaikanlah haji."</p>
          <cite>- HR. Muslim</cite>
        </blockquote>
      `,
      author: "Hj. Siti Aminah",
      date: "12 Agustus 2024",
      readTime: "10 menit",
      category: "Dokumen",
      image: artikel3,
      slug: "persiapan-dokumen-visa-umrah",
      tags: ["Dokumen", "Visa", "Umrah", "Persiapan"],
      featured: false,
      likeCount: 156
    },
    {
      id: 4,
      title: "Perbedaan Haji dan Umrah: Mana yang Harus Diprioritaskan?",
      excerpt: "Memahami perbedaan mendasar antara ibadah Haji dan Umrah sangat penting untuk menentukan prioritas ibadah. Ketahui kapan waktu yang tepat untuk melaksanakan keduanya.",
      content: `
        <h2>Pengertian Haji dan Umrah</h2>
        <p>Haji dan Umrah adalah dua ibadah yang berbeda namun memiliki kemiripan dalam pelaksanaannya. Keduanya dilakukan di Tanah Suci, namun memiliki perbedaan mendasar yang perlu dipahami.</p>
        
        <h2>Perbedaan Mendasar Haji dan Umrah</h2>
        <h3>1. Status Hukum</h3>
        <p>Perbedaan utama dari segi hukum:</p>
        <ul>
          <li><strong>Haji:</strong> Wajib bagi yang mampu (rukun Islam ke-5)</li>
          <li><strong>Umrah:</strong> Sunnah muakkad (sangat dianjurkan)</li>
          <li>Haji hanya dilakukan sekali seumur hidup</li>
          <li>Umrah bisa dilakukan berkali-kali</li>
        </ul>
        
        <h3>2. Waktu Pelaksanaan</h3>
        <p>Perbedaan waktu pelaksanaan:</p>
        <ul>
          <li><strong>Haji:</strong> Hanya pada bulan Dzulhijjah (8-13 Dzulhijjah)</li>
          <li><strong>Umrah:</strong> Bisa dilakukan kapan saja sepanjang tahun</li>
          <li>Haji memiliki waktu yang sangat terbatas</li>
          <li>Umrah lebih fleksibel dalam pemilihan waktu</li>
        </ul>
        
        <h3>3. Rangkaian Ibadah</h3>
        <p>Perbedaan ritual yang dilakukan:</p>
        <ul>
          <li><strong>Haji:</strong> Ihram, Tawaf, Sa'i, Wukuf di Arafah, Mabit di Muzdalifah, Lempar Jumrah, Tahallul</li>
          <li><strong>Umrah:</strong> Ihram, Tawaf, Sa'i, Tahallul</li>
          <li>Haji memiliki ritual yang lebih lengkap</li>
          <li>Umrah lebih sederhana dan singkat</li>
        </ul>
        
        <h2>Mana yang Harus Diprioritaskan?</h2>
        <h3>1. Jika Belum Pernah Haji</h3>
        <p>Prioritas utama adalah menunaikan Haji:</p>
        <ul>
          <li>Haji adalah kewajiban yang harus ditunaikan</li>
          <li>Umrah tidak bisa menggantikan kewajiban Haji</li>
          <li>Fokuskan persiapan untuk Haji terlebih dahulu</li>
          <li>Setelah Haji, baru bisa melakukan Umrah</li>
        </ul>
        
        <h3>2. Jika Sudah Pernah Haji</h3>
        <p>Setelah menunaikan Haji, Umrah menjadi pilihan:</p>
        <ul>
          <li>Umrah bisa dilakukan sebagai ibadah tambahan</li>
          <li>Waktu lebih fleksibel untuk Umrah</li>
          <li>Bisa dilakukan berkali-kali</li>
          <li>Persiapan lebih mudah dan cepat</li>
        </ul>
        
        <h2>Pertimbangan Praktis</h2>
        <h3>1. Faktor Usia</h3>
        <p>Pertimbangan usia dalam memilih prioritas:</p>
        <ul>
          <li>Jika masih muda dan sehat, prioritaskan Haji</li>
          <li>Jika sudah lanjut usia, segera tunaikan Haji</li>
          <li>Umrah bisa dilakukan di usia berapa pun</li>
          <li>Kondisi kesehatan menjadi faktor penting</li>
        </ul>
        
        <h3>2. Faktor Finansial</h3>
        <p>Pertimbangan keuangan:</p>
        <ul>
          <li>Haji membutuhkan biaya yang lebih besar</li>
          <li>Umrah relatif lebih terjangkau</li>
          <li>Persiapkan dana khusus untuk Haji</li>
          <li>Jangan berhutang untuk ibadah</li>
        </ul>
        
        <h2>Tips Persiapan</h2>
        <h3>1. Persiapan Haji</h3>
        <p>Langkah-langkah persiapan Haji:</p>
        <ol>
          <li>Daftar ke PPIH (Penyelenggara Perjalanan Ibadah Haji)</li>
          <li>Siapkan dokumen lengkap</li>
          <li>Ikuti manasik Haji dengan serius</li>
          <li>Persiapkan fisik dan mental</li>
          <li>Pelajari doa-doa Haji</li>
        </ol>
        
        <h3>2. Persiapan Umrah</h3>
        <p>Langkah-langkah persiapan Umrah:</p>
        <ol>
          <li>Pilih travel agent terpercaya</li>
          <li>Tentukan waktu yang tepat</li>
          <li>Ikuti manasik Umrah</li>
          <li>Siapkan dokumen dan visa</li>
          <li>Persiapkan mental dan spiritual</li>
        </ol>
        
        <h2>Keutamaan Masing-Masing</h2>
        <h3>Keutamaan Haji</h3>
        <p>Pahala dan keutamaan Haji:</p>
        <ul>
          <li>Menggugurkan kewajiban rukun Islam</li>
          <li>Haji mabrur pahalanya surga</li>
          <li>Menghapus dosa-dosa yang lalu</li>
          <li>Mendapat gelar "Haji" yang mulia</li>
        </ul>
        
        <h3>Keutamaan Umrah</h3>
        <p>Pahala dan keutamaan Umrah:</p>
        <ul>
          <li>Umrah ke Umrah menghapus dosa</li>
          <li>Pahala seperti jihad fi sabilillah</li>
          <li>Mendapat keberkahan hidup</li>
          <li>Menambah ketakwaan kepada Allah</li>
        </ul>
        
        <h2>Kesimpulan</h2>
        <p>Prioritas utama adalah menunaikan Haji jika belum pernah melaksanakannya, karena Haji adalah kewajiban. Setelah Haji, Umrah bisa menjadi pilihan ibadah tambahan yang sangat dianjurkan. Yang terpenting adalah niat yang ikhlas dan persiapan yang matang untuk kedua ibadah tersebut.</p>
        
        <blockquote>
          <p>"Dan sempurnakanlah ibadah haji dan umrah karena Allah."</p>
          <cite>- QS. Al-Baqarah: 196</cite>
        </blockquote>
      `,
      author: "Dr. Muhammad Ridwan",
      date: "25 Agustus 2024",
      readTime: "7 menit",
      category: "Tips",
      image: artikel1,
      slug: "perbedaan-haji-umrah-prioritas",
      tags: ["Haji", "Umrah", "Perbedaan", "Prioritas"],
      featured: false,
      likeCount: 203
    },
    {
      id: 5,
      title: "Doa-Doa Penting Selama Perjalanan Haji dan Umrah",
      excerpt: "Kumpulan doa-doa mustajab yang dianjurkan dibaca selama perjalanan ibadah Haji dan Umrah. Lengkap dengan terjemahan dan keutamaan setiap doa.",
      content: `
        <h2>Pentingnya Doa dalam Ibadah Haji dan Umrah</h2>
        <p>Doa adalah inti dari ibadah. Selama perjalanan Haji dan Umrah, ada banyak doa yang dianjurkan untuk dibaca pada waktu dan tempat tertentu. Doa-doa ini memiliki keutamaan khusus dan lebih mudah dikabulkan Allah SWT.</p>
        
        <h2>Doa Sebelum Berangkat</h2>
        <h3>1. Doa Safar (Perjalanan)</h3>
        <p><strong>Arab:</strong> سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ</p>
        <p><strong>Latin:</strong> Subhaanalladzi sakhkhara lanaa haadzaa wa maa kunnaa lahu muqriniin wa innaa ilaa rabbinaa lamunqalibun</p>
        <p><strong>Artinya:</strong> "Maha Suci Allah yang telah menundukkan kendaraan ini bagi kami, padahal kami tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami."</p>
        
        <h3>2. Doa Mohon Keselamatan</h3>
        <p><strong>Arab:</strong> اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى</p>
        <p><strong>Latin:</strong> Allahumma innaa nas-aluka fii safarinaa haadzal birra wat taqwaa wa minal 'amali maa tardhaa</p>
        <p><strong>Artinya:</strong> "Ya Allah, sesungguhnya kami memohon kepada-Mu dalam perjalanan ini kebaikan, ketakwaan, dan amal yang Engkau ridhai."</p>
        
        <h2>Doa Saat Ihram</h2>
        <h3>1. Niat Ihram Umrah</h3>
        <p><strong>Arab:</strong> لَبَّيْكَ اللَّهُمَّ عُمْرَةً</p>
        <p><strong>Latin:</strong> Labbaika Allahumma 'umratan</p>
        <p><strong>Artinya:</strong> "Aku penuhi panggilan-Mu ya Allah untuk Umrah."</p>
        
        <h3>2. Talbiyah</h3>
        <p><strong>Arab:</strong> لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ لاَ شَرِيكَ لَكَ</p>
        <p><strong>Latin:</strong> Labbaika Allahumma labbaik, labbaika laa syariika laka labbaik, innal hamda wan ni'mata laka wal mulka laa syariika lak</p>
        <p><strong>Artinya:</strong> "Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Aku penuhi panggilan-Mu, tidak ada sekutu bagi-Mu, aku penuhi panggilan-Mu. Sesungguhnya segala puji, nikmat, dan kerajaan adalah milik-Mu, tidak ada sekutu bagi-Mu."</p>
        
        <h2>Doa Saat Melihat Ka'bah</h2>
        <h3>Doa Pertama Kali Melihat Ka'bah</h3>
        <p><strong>Arab:</strong> اللَّهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً وَزِدْ مَنْ شَرَّفَهُ وَكَرَّمَهُ مِمَّنْ حَجَّهُ أَوِ اعْتَمَرَهُ تَشْرِيفًا وَتَكْرِيمًا وَتَعْظِيمًا وَبِرًّا</p>
        <p><strong>Latin:</strong> Allahumma zid haadzal baita tasyriifan wa ta'zhiiman wa takriiman wa mahaabatan wa zid man syarrafahu wa karramahu mimman hajjahu awi'tamarahu tasyriifan wa takriiman wa ta'zhiiman wa birran</p>
        <p><strong>Artinya:</strong> "Ya Allah, tambahkanlah rumah ini (Ka'bah) kemuliaan, keagungan, kehormatan dan kewibawaan. Dan tambahkanlah orang yang memuliakan dan menghormatinya dari orang yang berhaji atau berumrah, kemuliaan, kehormatan, keagungan dan kebaikan."</p>
        
        <h2>Doa Saat Tawaf</h2>
        <h3>1. Doa di Rukun Yamani</h3>
        <p><strong>Arab:</strong> رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ</p>
        <p><strong>Latin:</strong> Rabbanaa aatinaa fid dunyaa hasanatan wa fil aakhirati hasanatan wa qinaa 'adzaaban naar</p>
        <p><strong>Artinya:</strong> "Ya Tuhan kami, berikanlah kepada kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa neraka."</p>
        
        <h3>2. Doa Umum Saat Tawaf</h3>
        <p><strong>Arab:</strong> اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَذَنْبًا مَغْفُورًا وَسَعْيًا مَشْكُورًا</p>
        <p><strong>Latin:</strong> Allahumma aj'alhu hajjan mabruran wa dzanban maghfuran wa sa'yan masykuran</p>
        <p><strong>Artinya:</strong> "Ya Allah, jadikanlah ini haji yang mabrur, dosa yang diampuni, dan sa'i yang diterima."</p>
        
        <h2>Doa Saat Sa'i</h2>
        <h3>1. Doa di Bukit Safa</h3>
        <p><strong>Arab:</strong> إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ</p>
        <p><strong>Latin:</strong> Innash shafaa wal marwata min sya'aa-irillaah</p>
        <p><strong>Artinya:</strong> "Sesungguhnya Safa dan Marwah adalah sebagian dari syiar-syiar Allah."</p>
        
        <h3>2. Doa Saat Berlari di Sa'i</h3>
        <p><strong>Arab:</strong> رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الأَعَزُّ الأَكْرَمُ</p>
        <p><strong>Latin:</strong> Rabbighfir warham innaka antal a'azzul akram</p>
        <p><strong>Artinya:</strong> "Ya Tuhanku, ampunilah dan rahmatilah, sesungguhnya Engkau Maha Perkasa lagi Maha Mulia."</p>
        
        <h2>Doa di Tempat-Tempat Khusus</h2>
        <h3>1. Doa di Multazam</h3>
        <p><strong>Arab:</strong> اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ فَإِنَّهُ لاَ يَمْلِكُهَا إِلاَّ أَنْتَ</p>
        <p><strong>Latin:</strong> Allahumma innii as-aluka min fadhlika wa rahmatika fa innahu laa yamlikuhaa illaa ant</p>
        <p><strong>Artinya:</strong> "Ya Allah, sesungguhnya aku memohon kepada-Mu karunia dan rahmat-Mu, karena tidak ada yang memilikinya selain Engkau."</p>
        
        <h3>2. Doa di Maqam Ibrahim</h3>
        <p><strong>Arab:</strong> وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى</p>
        <p><strong>Latin:</strong> Wattakhidzuu min maqaami ibraahiima mushallaa</p>
        <p><strong>Artinya:</strong> "Dan jadikanlah sebagian maqam Ibrahim tempat shalat."</p>
        
        <h2>Doa Setelah Selesai Umrah/Haji</h2>
        <h3>Doa Syukur</h3>
        <p><strong>Arab:</strong> الْحَمْدُ لِلَّهِ الَّذِي بَلَّغَنِي بَيْتَهُ الْحَرَامَ وَأَعَانَنِي عَلَى أَدَاءِ نُسُكِي</p>
        <p><strong>Latin:</strong> Alhamdulillaahil ladzii ballaghanii baitahul haraama wa a'aananii 'alaa adaa-i nusukii</p>
        <p><strong>Artinya:</strong> "Segala puji bagi Allah yang telah mengantarkanku ke Baitullah Al-Haram dan telah menolongku menunaikan ibadahku."</p>
        
        <h2>Tips Membaca Doa</h2>
        <ol>
          <li><strong>Hafalkan doa-doa penting</strong> sebelum berangkat</li>
          <li><strong>Bawa buku doa</strong> sebagai panduan</li>
          <li><strong>Berdoa dengan khusyuk</strong> dan penuh penghayatan</li>
          <li><strong>Gunakan bahasa sendiri</strong> setelah doa Arab</li>
          <li><strong>Perbanyak istighfar</strong> dan shalawat</li>
        </ol>
        
        <h2>Kesimpulan</h2>
        <p>Doa adalah ruh dari ibadah Haji dan Umrah. Dengan membaca doa-doa yang tepat di waktu dan tempat yang tepat, insya Allah ibadah kita akan lebih sempurna dan mendapat keberkahan dari Allah SWT. Persiapkan doa-doa ini dengan baik sebelum berangkat.</p>
        
        <blockquote>
          <p>"Dan apabila hamba-hamba-Ku bertanya kepadamu tentang Aku, maka (jawablah), bahwasanya Aku adalah dekat. Aku mengabulkan permohonan orang yang berdoa apabila ia memohon kepada-Ku."</p>
          <cite>- QS. Al-Baqarah: 186</cite>
        </blockquote>
      `,
      author: "Ustadzah Fatimah Zahra",
      date: "22 Agustus 2024",
      readTime: "12 menit",
      category: "Manasik",
      image: artikel2,
      slug: "doa-penting-haji-umrah",
      tags: ["Doa", "Haji", "Umrah", "Mustajab"],
      featured: false,
      likeCount: 178
    },
    {
      id: 6,
      title: "Kesalahan Umum Jamaah Haji dan Umrah yang Harus Dihindari",
      excerpt: "Hindari kesalahan-kesalahan yang sering dilakukan jamaah Haji dan Umrah. Pelajari tips agar ibadah Anda sempurna dan diterima Allah SWT.",
      content: `
        <h2>Pentingnya Menghindari Kesalahan</h2>
        <p>Ibadah Haji dan Umrah adalah ibadah yang sangat mulia. Namun, karena kurangnya pengetahuan atau persiapan, banyak jamaah yang melakukan kesalahan yang dapat mengurangi kesempurnaan ibadah. Artikel ini akan membahas kesalahan-kesalahan umum yang harus dihindari.</p>
        
        <h2>Kesalahan Sebelum Berangkat</h2>
        <h3>1. Kurang Persiapan Manasik</h3>
        <p>Kesalahan yang sering terjadi:</p>
        <ul>
          <li>Tidak mengikuti manasik dengan serius</li>
          <li>Menganggap manasik tidak penting</li>
          <li>Tidak mempraktekkan di rumah</li>
          <li>Tidak menghafal doa-doa penting</li>
        </ul>
        <p><strong>Solusi:</strong> Ikuti manasik dengan serius, praktek di rumah, dan hafalkan doa-doa penting.</p>
        
        <h3>2. Persiapan Fisik yang Kurang</h3>
        <p>Masalah kesehatan yang sering terjadi:</p>
        <ul>
          <li>Tidak mempersiapkan kondisi fisik</li>
          <li>Tidak membawa obat-obatan pribadi</li>
          <li>Mengabaikan vaksinasi yang diperlukan</li>
          <li>Tidak konsultasi dengan dokter</li>
        </ul>
        <p><strong>Solusi:</strong> Persiapkan fisik dengan olahraga ringan, bawa obat pribadi, dan konsultasi dengan dokter.</p>
        
        <h2>Kesalahan Saat Ihram</h2>
        <h3>1. Salah Tempat Ihram</h3>
        <p>Kesalahan terkait miqat:</p>
        <ul>
          <li>Melewati miqat tanpa ihram</li>
          <li>Tidak tahu batas-batas miqat</li>
          <li>Ihram di tempat yang salah</li>
          <li>Tidak memahami konsep miqat</li>
        </ul>
        <p><strong>Solusi:</strong> Pelajari batas-batas miqat dan pastikan ihram di tempat yang benar.</p>
        
        <h3>2. Melanggar Larangan Ihram</h3>
        <p>Larangan yang sering dilanggar:</p>
        <ul>
          <li>Memotong kuku atau rambut</li>
          <li>Menggunakan parfum atau wewangian</li>
          <li>Memakai pakaian yang dijahit (pria)</li>
          <li>Berburu atau membunuh hewan</li>
        </ul>
        <p><strong>Solusi:</strong> Hafalkan dan patuhi semua larangan ihram dengan ketat.</p>
        
        <h2>Kesalahan Saat Tawaf</h2>
        <h3>1. Tidak Memulai dari Hajar Aswad</h3>
        <p>Kesalahan dalam memulai tawaf:</p>
        <ul>
          <li>Memulai tawaf dari tempat sembarang</li>
          <li>Tidak sejajar dengan Hajar Aswad</li>
          <li>Bingung menentukan titik start</li>
          <li>Mengikuti orang lain tanpa memastikan</li>
        </ul>
        <p><strong>Solusi:</strong> Pastikan memulai tawaf sejajar dengan Hajar Aswad dan Ka'bah di sebelah kiri.</p>
        
        <h3>2. Salah Arah Tawaf</h3>
        <p>Kesalahan arah dalam tawaf:</p>
        <ul>
          <li>Ka'bah berada di sebelah kanan</li>
          <li>Tawaf berlawanan arah jarum jam</li>
          <li>Tidak mengikuti arus jamaah</li>
          <li>Berjalan mundur saat tawaf</li>
        </ul>
        <p><strong>Solusi:</strong> Pastikan Ka'bah selalu di sebelah kiri dan ikuti arus jamaah.</p>
        
        <h2>Kesalahan Saat Sa'i</h2>
        <h3>1. Tidak Memulai dari Safa</h3>
        <p>Kesalahan dalam memulai sa'i:</p>
        <ul>
          <li>Memulai sa'i dari Marwah</li>
          <li>Tidak tahu urutan Safa-Marwah</li>
          <li>Salah menghitung putaran</li>
          <li>Tidak sampai ke bukit yang dituju</li>
        </ul>
        <p><strong>Solusi:</strong> Selalu mulai sa'i dari Safa dan pastikan sampai ke setiap bukit.</p>
        
        <h3>2. Tidak Berlari di Area Hijau</h3>
        <p>Kesalahan terkait lari kecil:</p>
        <ul>
          <li>Tidak berlari di area yang ditentukan</li>
          <li>Berlari di seluruh jalur sa'i</li>
          <li>Tidak tahu batas area hijau</li>
          <li>Wanita ikut berlari (seharusnya jalan biasa)</li>
        </ul>
        <p><strong>Solusi:</strong> Pria berlari kecil hanya di area hijau, wanita jalan biasa.</p>
        
        <h2>Kesalahan dalam Berperilaku</h2>
        <h3>1. Tidak Menjaga Adab</h3>
        <p>Perilaku yang tidak pantas:</p>
        <ul>
          <li>Berdesak-desakan secara berlebihan</li>
          <li>Berbicara keras atau berteriak</li>
          <li>Tidak sabar dalam antrian</li>
          <li>Menyakiti jamaah lain</li>
        </ul>
        <p><strong>Solusi:</strong> Jaga adab, bersabar, dan hormati jamaah lain.</p>
        
        <h3>2. Fokus pada Hal Duniawi</h3>
        <p>Kesalahan yang mengurangi khusyuk:</p>
        <ul>
          <li>Terlalu banyak foto dan video</li>
          <li>Sibuk dengan media sosial</li>
          <li>Belanja berlebihan</li>
          <li>Tidak fokus pada ibadah</li>
        </ul>
        <p><strong>Solusi:</strong> Fokus pada ibadah, batasi aktivitas duniawi.</p>
        
        <h2>Kesalahan Terkait Doa</h2>
        <h3>1. Tidak Berdoa di Tempat Mustajab</h3>
        <p>Kesempatan yang terlewat:</p>
        <ul>
          <li>Tidak berdoa di Multazam</li>
          <li>Melewatkan doa di Safa dan Marwah</li>
          <li>Tidak memanfaatkan waktu mustajab</li>
          <li>Terburu-buru dalam berdoa</li>
        </ul>
        <p><strong>Solusi:</strong> Manfaatkan setiap kesempatan berdoa di tempat dan waktu mustajab.</p>
        
        <h3>2. Hanya Berdoa untuk Diri Sendiri</h3>
        <p>Kesalahan dalam berdoa:</p>
        <ul>
          <li>Lupa mendoakan orang tua</li>
          <li>Tidak mendoakan keluarga</li>
          <li>Tidak mendoakan umat Islam</li>
          <li>Hanya fokus pada kepentingan pribadi</li>
        </ul>
        <p><strong>Solusi:</strong> Doakan orang tua, keluarga, dan seluruh umat Islam.</p>
        
        <h2>Kesalahan Setelah Ibadah</h2>
        <h3>1. Kembali ke Kebiasaan Buruk</h3>
        <p>Masalah setelah pulang:</p>
        <ul>
          <li>Tidak menjaga perubahan positif</li>
          <li>Kembali ke dosa-dosa lama</li>
          <li>Tidak istiqomah dalam ibadah</li>
          <li>Melupakan pelajaran dari Haji/Umrah</li>
        </ul>
        <p><strong>Solusi:</strong> Jaga perubahan positif dan istiqomah dalam kebaikan.</p>
        
        <h2>Tips Menghindari Kesalahan</h2>
        <ol>
          <li><strong>Belajar dengan serius</strong> - Ikuti manasik dan pelajari tata cara</li>
          <li><strong>Bertanya pada ahli</strong> - Jangan malu bertanya pada pembimbing</li>
          <li><strong>Persiapkan mental</strong> - Niatkan ibadah dengan ikhlas</li>
          <li><strong>Jaga kesabaran</strong> - Bersabar dalam segala situasi</li>
          <li><strong>Fokus pada tujuan</strong> - Ingat tujuan utama adalah ibadah</li>
        </ol>
        
        <h2>Kesimpulan</h2>
        <p>Menghindari kesalahan dalam ibadah Haji dan Umrah memerlukan persiapan yang matang dan pengetahuan yang cukup. Dengan memahami kesalahan-kesalahan umum ini, diharapkan jamaah dapat melaksanakan ibadah dengan lebih sempurna dan mendapat ridha Allah SWT.</p>
        
        <blockquote>
          <p>"Barangsiapa yang berhaji karena Allah dan tidak mengucapkan perkataan keji dan tidak berbuat kefasikan, maka dia kembali seperti pada hari dia dilahirkan oleh ibunya."</p>
          <cite>- HR. Bukhari dan Muslim</cite>
        </blockquote>
      `,
      author: "Ustadz Abdullah Hakim",
      date: "20 Agustus 2024",
      readTime: "9 menit",
      category: "Tips",
      image: artikel3,
      slug: "kesalahan-umum-jamaah-haji-umrah",
      tags: ["Kesalahan", "Tips", "Haji", "Umrah"],
      featured: false,
      likeCount: 145
    }
  ];

  useEffect(() => {
    const foundArticle = allArticles.find(art => art.slug === slug);
    if (foundArticle) {
      setArticle(foundArticle);
      setLikeCount(foundArticle.likeCount);
      
      // Set related articles (exclude current article)
      const related = allArticles
        .filter(art => art.id !== foundArticle.id)
        .slice(0, 2);
      setRelatedArticles(related);
    }
  }, [slug]);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = article?.title || '';
    
    let shareUrl = '';
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`;
        break;
      default:
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brandPurple-50 via-brandWhite to-brandPurple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-brandPurple-700 mb-2">Artikel Tidak Ditemukan</h2>
          <p className="text-brandPurple-500 mb-6">Artikel yang Anda cari tidak tersedia</p>
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 px-6 py-3 rounded-xl font-medium transition-all duration-200"
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Blog</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brandPurple-50 via-brandWhite to-brandPurple-100">
      {/* Breadcrumb */}
      <div className="bg-brandPurple-900/90 border-b border-brandPurple/40 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-white/80">
            <Link to="/" className="hover:text-brandGold transition-colors duration-200">
              Beranda
            </Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-brandGold transition-colors duration-200">
              Blog & Artikel
            </Link>
            <span>/</span>
            <span className="text-brandGold font-medium">{article.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            {/* Back Button */}
            <div className="mb-8">
              <Link
                to="/blog"
                className="inline-flex items-center space-x-2 text-brandGold hover:text-brandGold-600 transition-colors duration-200"
              >
                <ArrowLeft size={20} />
                <span>Kembali ke Blog</span>
              </Link>
            </div>

            {/* Category Badge */}
            <div className="mb-6">
              <span className="bg-brandGold text-brandPurple-900 px-4 py-2 rounded-full text-sm font-medium">
                {article.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-bold text-brandPurple-900 mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-brandPurple-600 mb-8">
              <div className="flex items-center space-x-2">
                <User size={18} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={18} />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={18} />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {article.tags.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="bg-white/20 border border-white/30 text-white px-3 py-1 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </motion.div>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/95 rounded-3xl p-8 md:p-12 shadow-2xl border border-brandPurple/10"
          >
            <div 
              className="prose prose-lg max-w-none text-brandPurple-800"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </motion.div>

          {/* Article Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-between items-center"
          >
            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                isLiked 
                  ? 'bg-brandGold/15 text-brandPurple-900 border border-brandGold/30' 
                  : 'bg-white/80 text-brandPurple-700 border border-brandPurple/15 hover:bg-brandPurple-100'
              }`}
            >
              <Heart size={18} className={isLiked ? 'fill-current' : ''} />
              <span>{likeCount} Suka</span>
            </button>

            {/* Share Buttons */}
            <div className="flex items-center space-x-3">
              <span className="text-brandPurple-600 text-sm">Bagikan:</span>
              <button
                onClick={() => handleShare('facebook')}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Facebook size={18} />
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="p-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors duration-200"
              >
                <Twitter size={18} />
              </button>
              <button
                onClick={() => handleShare('whatsapp')}
                className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-brandWhite via-brandPurple-50 to-brandWhite">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-brandPurple-900 mb-4">
                Artikel Terkait
              </h2>
              <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
                Baca juga artikel menarik lainnya tentang Umrah & Haji
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedArticles.map((relatedArticle, index) => (
                <motion.article
                  key={relatedArticle.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  className="bg-white/95 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-brandPurple/10"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={relatedArticle.image} 
                      alt={relatedArticle.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-brandGold text-brandPurple-900 px-3 py-1 rounded-full text-xs font-medium">
                        {relatedArticle.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-brandPurple-600 mb-3">
                      <span className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {relatedArticle.date}
                      </span>
                      <span className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        {relatedArticle.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-brandPurple-900 mb-3 line-clamp-2">
                      {relatedArticle.title}
                    </h3>
                    <p className="text-brandPurple-700 mb-4 line-clamp-3">
                      {relatedArticle.excerpt}
                    </p>

                    <Link
                      to={`/blog/${relatedArticle.slug}`}
                      className="inline-flex items-center space-x-2 text-brandGold hover:text-brandGold-600 font-medium transition-colors duration-200"
                    >
                      <span>Baca Selengkapnya</span>
                      <BookOpen size={16} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-brandPurple-800 via-brandPurple-700 to-brandPurple-800 rounded-3xl p-12 border border-brandPurple/30 text-white">
              <h3 className="text-3xl font-bold mb-6">
                Butuh Bantuan Lebih Lanjut?
              </h3>
              <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
                Jika Anda memiliki pertanyaan tentang artikel ini atau ingin konsultasi 
                lebih lanjut tentang Umrah & Haji, tim kami siap membantu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20membaca%20artikel%20"${article.title}"%20dan%20ingin%20konsultasi%20lebih%20lanjut`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                >
                  💬 Konsultasi WhatsApp
                </motion.a>
                <Link
                  to="/blog"
                  className="bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                >
                  📚 Baca Artikel Lain
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetailPage;
