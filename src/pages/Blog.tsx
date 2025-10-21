import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  ArrowLeft,
  Search,
  Filter,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../config/site';

// Import gambar artikel
import artikel1 from '../assets/images/bg1.jpg';
import artikel2 from '../assets/images/bg2.jpg';
import artikel3 from '../assets/images/bg3.png';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const articles = [
    {
      id: 1,
      title: "Panduan Lengkap Manasik Umrah untuk Pemula",
      excerpt: "Pelajari langkah demi langkah tata cara manasik Umrah yang benar sesuai sunnah Rasulullah SAW. Artikel ini akan membantu Anda memahami setiap ritual dengan detail.",
      content: "Panduan lengkap manasik Umrah untuk pemula yang mencakup semua tahapan dari awal hingga akhir perjalanan ibadah.",
      author: "Ustadz Ahmad Fauzi",
      date: "18 Agustus 2024",
      readTime: "8 menit",
      category: "Manasik",
      image: artikel1,
      slug: "panduan-manasik-umrah-pemula",
      tags: ["Manasik", "Umrah", "Pemula", "Tata Cara"],
      featured: true
    },
    {
      id: 2,
      title: "Tips Memilih Hotel Terbaik Dekat Masjidil Haram",
      excerpt: "Kemudahan akses ke Masjidil Haram adalah prioritas utama saat memilih akomodasi. Temukan tips dan rekomendasi hotel terbaik dengan lokasi strategis.",
      content: "Tips lengkap memilih hotel terbaik yang dekat dengan Masjidil Haram dengan pertimbangan lokasi, fasilitas, dan harga yang sesuai.",
      author: "Tim IDETour Travel",
      date: "15 Agustus 2024",
      readTime: "6 menit",
      category: "Akomodasi",
      image: artikel2,
      slug: "tips-memilih-hotel-dekat-masjidil-haram",
      tags: ["Hotel", "Masjidil Haram", "Akomodasi", "Tips"],
      featured: false
    },
    {
      id: 3,
      title: "Persiapan Dokumen dan Visa Umrah yang Harus Disiapkan",
      excerpt: "Dokumen dan visa adalah hal krusial yang harus dipersiapkan jauh-jauh hari. Ketahui semua persyaratan dan timeline yang diperlukan.",
      content: "Panduan lengkap persiapan dokumen dan visa Umrah yang mencakup semua persyaratan, timeline, dan tips agar proses berjalan lancar.",
      author: "Hj. Siti Aminah",
      date: "12 Agustus 2024",
      readTime: "10 menit",
      category: "Dokumen",
      image: artikel3,
      slug: "persiapan-dokumen-visa-umrah",
      tags: ["Dokumen", "Visa", "Umrah", "Persiapan"],
      featured: false
    },
    {
      id: 4,
      title: "Perbedaan Haji dan Umrah: Mana yang Harus Diprioritaskan?",
      excerpt: "Memahami perbedaan mendasar antara ibadah Haji dan Umrah sangat penting untuk menentukan prioritas ibadah. Ketahui kapan waktu yang tepat untuk melaksanakan keduanya.",
      content: "Panduan lengkap tentang perbedaan Haji dan Umrah serta tips menentukan prioritas ibadah yang tepat.",
      author: "Dr. Muhammad Ridwan",
      date: "25 Agustus 2024",
      readTime: "7 menit",
      category: "Tips",
      image: artikel1,
      slug: "perbedaan-haji-umrah-prioritas",
      tags: ["Haji", "Umrah", "Perbedaan", "Prioritas"],
      featured: false
    },
    {
      id: 5,
      title: "Doa-Doa Penting Selama Perjalanan Haji dan Umrah",
      excerpt: "Kumpulan doa-doa mustajab yang dianjurkan dibaca selama perjalanan ibadah Haji dan Umrah. Lengkap dengan terjemahan dan keutamaan setiap doa.",
      content: "Koleksi lengkap doa-doa penting untuk perjalanan Haji dan Umrah beserta terjemahan dan keutamaannya.",
      author: "Ustadzah Fatimah Zahra",
      date: "22 Agustus 2024",
      readTime: "12 menit",
      category: "Manasik",
      image: artikel2,
      slug: "doa-penting-haji-umrah",
      tags: ["Doa", "Haji", "Umrah", "Mustajab"],
      featured: false
    },
    {
      id: 6,
      title: "Kesalahan Umum Jamaah Haji dan Umrah yang Harus Dihindari",
      excerpt: "Hindari kesalahan-kesalahan yang sering dilakukan jamaah Haji dan Umrah. Pelajari tips agar ibadah Anda sempurna dan diterima Allah SWT.",
      content: "Daftar kesalahan umum yang sering terjadi selama ibadah Haji dan Umrah beserta cara menghindarinya.",
      author: "Ustadz Abdullah Hakim",
      date: "20 Agustus 2024",
      readTime: "9 menit",
      category: "Tips",
      image: artikel3,
      slug: "kesalahan-umum-jamaah-haji-umrah",
      tags: ["Kesalahan", "Tips", "Haji", "Umrah"],
      featured: false
    }
  ];

  const categories = ["Semua", "Manasik", "Akomodasi", "Dokumen", "Tips", "Berita"];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === "Semua" || article.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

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
            <span className="text-brandGold font-medium">Blog & Artikel</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-brandPurple-900 via-brandPurple-800 to-brandPurple-900 overflow-hidden text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-40 h-40 border-2 border-brandPurple/40 rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 border border-brandPurple/30 transform rotate-45"></div>
          <div className="absolute top-1/3 left-1/3 w-20 h-20 bg-brandGold/40 rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-white hover:text-brandGold transition-colors duration-200"
            >
              <ArrowLeft size={20} />
              <span>Kembali ke Beranda</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Blog & Artikel Umrah & Haji
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto mb-8">
              Temukan informasi lengkap, tips, dan panduan untuk perjalanan ibadah 
              Umrah & Haji yang berkah dan lancar.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                📚 {articles.length} Artikel
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🎯 Tips & Panduan
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                📖 Manasik Lengkap
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🏨 Info Akomodasi
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12 bg-white/90 border-b border-brandPurple/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brandPurple-300" size={20} />
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-brandPurple/20 rounded-xl focus:ring-2 focus:ring-brandGold focus:border-transparent transition-all duration-200 bg-white/90"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-brandGold text-brandPurple-900 shadow-lg'
                      : 'bg-white/80 text-brandPurple-700 hover:bg-brandPurple-100 border border-brandPurple/10'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {filteredArticles.filter(article => article.featured).length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-brandPurple-900 mb-4">
                Artikel Unggulan
              </h2>
              <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
                Artikel pilihan yang wajib dibaca sebelum berangkat Umrah & Haji
              </p>
            </motion.div>

            {filteredArticles.filter(article => article.featured).map((article) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-brandPurple/10"
              >
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 lg:h-full overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-brandGold text-brandPurple-900 px-3 py-1 rounded-full text-sm font-medium">
                        ⭐ Unggulan
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 text-sm text-brandPurple-700 mb-4">
                      <span className="bg-brandGold text-brandPurple-900 px-3 py-1 rounded-full text-xs font-medium">
                        {article.category}
                      </span>
                      <span className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {article.date}
                      </span>
                      <span className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-bold text-brandPurple-900 mb-4">
                      {article.title}
                    </h3>
                    <p className="text-brandPurple-700 mb-6 leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-brandPurple-600">
                        <User size={16} />
                        <span>{article.author}</span>
                      </div>
                      <Link
                        to={`/blog/${article.slug}`}
                        className="inline-flex items-center space-x-2 bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 px-6 py-3 rounded-xl font-medium transition-all duration-200"
                      >
                        <span>Baca Artikel</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* All Articles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brandPurple-900 mb-4">
              {selectedCategory === "Semua" ? "Semua Artikel" : `Artikel ${selectedCategory}`}
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              {filteredArticles.length} artikel tersedia untuk kategori ini
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.filter(article => !article.featured).map((article, index) => (
              <motion.article
                key={article.id}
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
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-brandGold text-brandPurple-900 px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-brandPurple-600 mb-3">
                    <span className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      {article.date}
                    </span>
                    <span className="flex items-center">
                      <Clock size={14} className="mr-1" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-brandPurple-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-brandPurple-700 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-brandPurple-600">
                      <User size={16} />
                      <span>{article.author}</span>
                    </div>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center space-x-2 text-brandGold hover:text-brandGold-600 font-medium transition-colors duration-200"
                    >
                      <span>Baca Selengkapnya</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-brandPurple-700 mb-2">
                Tidak ada artikel untuk kategori ini
              </h3>
              <p className="text-brandPurple-500">
                Silakan pilih kategori lain atau gunakan kata kunci pencarian yang berbeda
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brandWhite via-brandPurple-50 to-brandWhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-white/95 rounded-3xl p-12 shadow-2xl border border-brandPurple/10">
              <BookOpen className="w-16 h-16 text-brandGold mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-brandPurple-900 mb-6">
                Ingin Artikel Lebih Lengkap?
              </h3>
              <p className="text-xl text-brandPurple-700 mb-8 max-w-3xl mx-auto">
                Tim kami akan terus menambahkan artikel informatif tentang Umrah & Haji. 
                Dapatkan notifikasi artikel terbaru atau konsultasi langsung dengan tim kami.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20tentang%20artikel%20Umrah/Haji`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                >
                  💬 Konsultasi Langsung
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20mendapatkan%20notifikasi%20artikel%20terbaru`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-brandGold border-2 border-brandGold hover:bg-brandGold hover:text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                >
                  📧 Dapatkan Notifikasi
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
