import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Hotel, 
  Plane, 
  Bus, 
  Utensils, 
  MapPin, 
  Users, 
  Shield, 
  Heart,
  Star,
  CheckCircle,
  ArrowLeft,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Import gambar dari assets
import bg1 from '../assets/images/bg1.jpg';
import bg2 from '../assets/images/bg2.jpg';
import bg3 from '../assets/images/bg3.png';
import bg4 from '../assets/images/bg4.png';
import bg5 from '../assets/images/bg5.png';
import kabbah from '../assets/images/kabbah.png';
import kabbah3 from '../assets/images/kabbah3.jpg';
import Facilities from '../components/Facilities';

const FacilitiesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedFacility, setSelectedFacility] = useState<number | null>(null);

  const categories = ["Semua", "Hotel", "Transport", "Makanan", "Destinasi", "Tim", "Perlengkapan"];

  const facilities = [
    // Hotel & Akomodasi
    {
      id: 1,
      category: "Hotel",
      title: "Hotel 5★ Premium",
      subtitle: "Dekat Masjidil Haram",
      description: "Hotel bintang 5 dengan lokasi strategis hanya 200 meter dari Masjidil Haram. Dilengkapi dengan fasilitas modern dan pemandangan langsung ke Ka'bah.",
      image: bg1,
      features: [
        "Lokasi strategis 200m dari Masjidil Haram",
        "Kamar AC dengan pemandangan Ka'bah",
        "WiFi gratis kecepatan tinggi",
        "Restoran halal 24 jam",
        "Layanan kamar 24/7",
        "Fasilitas spa dan gym",
        "Shuttle bus gratis ke masjid"
      ],
      rating: 5,
      location: "Makkah Al-Mukarramah",
      price: "Termasuk dalam paket"
    },
    {
      id: 2,
      category: "Hotel",
      title: "Hotel 4★ Comfort",
      subtitle: "Dekat Masjid Nabawi",
      description: "Hotel nyaman dengan standar 4 bintang yang berlokasi dekat Masjid Nabawi. Ideal untuk jamaah yang ingin beribadah dengan tenang.",
      image: bg2,
      features: [
        "Lokasi 300m dari Masjid Nabawi",
        "Kamar modern dengan AC",
        "Restoran halal dengan menu Indonesia",
        "Lobi yang nyaman",
        "Parkir gratis",
        "Layanan concierge"
      ],
      rating: 4,
      location: "Madinah Al-Munawwarah",
      price: "Termasuk dalam paket"
    },
    {
      id: 3,
      category: "Hotel",
      title: "Hotel 3★ Standard",
      subtitle: "Ekonomis & Nyaman",
      description: "Hotel dengan harga terjangkau namun tetap nyaman dan bersih. Cocok untuk jamaah yang ingin menghemat budget.",
      image: bg3,
      features: [
        "Lokasi strategis di pusat kota",
        "Kamar bersih dengan AC",
        "Restoran halal",
        "WiFi gratis",
        "Layanan laundry",
        "Resepsionis 24 jam"
      ],
      rating: 3,
      location: "Makkah & Madinah",
      price: "Termasuk dalam paket"
    },

    // Transport
    {
      id: 4,
      category: "Transport",
      title: "Bus AC VIP",
      subtitle: "Transport Antar Kota",
      description: "Bus AC VIP dengan kapasitas 40-50 orang untuk perjalanan antar kota Makkah-Madinah. Dilengkapi dengan fasilitas modern dan driver berpengalaman.",
      image: bg2,
      features: [
        "AC dengan suhu yang nyaman",
        "Kursi reclining dengan headrest",
        "TV LCD dengan hiburan",
        "WiFi gratis",
        "Toilet onboard",
        "Driver berpengalaman",
        "Asuransi perjalanan"
      ],
      rating: 5,
      location: "Makkah ↔ Madinah",
      price: "Termasuk dalam paket"
    },
    {
      id: 5,
      category: "Transport",
      title: "Mobil VIP",
      subtitle: "Transport Pribadi",
      description: "Mobil VIP untuk perjalanan khusus atau jamaah yang ingin lebih fleksibel. Tersedia dalam berbagai ukuran sesuai kebutuhan.",
      image: bg4,
      features: [
        "Mobil mewah AC",
        "Driver profesional",
        "Fleksibilitas waktu",
        "Rute custom",
        "Kenyamanan maksimal",
        "Layanan door-to-door"
      ],
      rating: 5,
      location: "Makkah & Madinah",
      price: "Ekstra charge"
    },

    // Makanan
    {
      id: 6,
      category: "Makanan",
      title: "Restoran Halal Premium",
      subtitle: "Menu Indonesia & Arab",
      description: "Restoran dengan standar tinggi yang menyajikan menu halal Indonesia dan Arab. Bahan baku segar dan chef berpengalaman.",
      image: bg5,
      features: [
        "Menu Indonesia favorit",
        "Menu Arab autentik",
        "Bahan baku halal premium",
        "Chef berpengalaman",
        "Hygiene standar tinggi",
        "Porsi yang mengenyangkan",
        "Variasi menu harian"
      ],
      rating: 5,
      location: "Hotel & Restoran",
      price: "3x sehari"
    },
    {
      id: 7,
      category: "Makanan",
      title: "Catering Khusus",
      subtitle: "Makanan untuk Jamaah",
      description: "Layanan catering khusus yang menyediakan makanan sehat dan bergizi untuk jamaah. Menu disesuaikan dengan kebutuhan nutrisi.",
      image: bg1,
      features: [
        "Menu bergizi seimbang",
        "Porsi sesuai kebutuhan",
        "Kemasan praktis",
        "Pengiriman tepat waktu",
        "Menu khusus diet",
        "Kualitas premium"
      ],
      rating: 4,
      location: "Lokasi jamaah",
      price: "Ekstra charge"
    },

    // Destinasi
    {
      id: 8,
      category: "Destinasi",
      title: "Masjidil Haram",
      subtitle: "Kota Makkah",
      description: "Masjid suci yang menjadi pusat ibadah umat Islam. Tempat melakukan tawaf dan sa'i dalam ibadah Umrah dan Haji.",
      image: kabbah3,
      features: [
        "Ka'bah sebagai kiblat",
        "Area tawaf yang luas",
        "Fasilitas wudhu modern",
        "AC dan pendingin",
        "Keamanan 24/7",
        "Akses mudah untuk jamaah"
      ],
      rating: 5,
      location: "Makkah Al-Mukarramah",
      price: "Gratis"
    },
    {
      id: 9,
      category: "Destinasi",
      title: "Masjid Nabawi",
      subtitle: "Kota Madinah",
      description: "Masjid kedua suci umat Islam yang dibangun oleh Nabi Muhammad SAW. Tempat yang penuh berkah dan sejarah.",
      image: kabbah,
      features: [
        "Raudhah yang penuh berkah",
        "Makam Nabi Muhammad SAW",
        "Area shalat yang luas",
        "Fasilitas modern",
        "Taman yang indah",
        "Keamanan maksimal"
      ],
      rating: 5,
      location: "Madinah Al-Munawwarah",
      price: "Gratis"
    },

    // Tim
    {
      id: 10,
      category: "Tim",
      title: "Muthawwif Profesional",
      subtitle: "Pembimbing Ibadah",
      description: "Tim muthawwif berpengalaman yang akan membimbing jamaah dalam setiap tahap ibadah Umrah dan Haji.",
      image: bg4,
      features: [
        "Sertifikasi resmi",
        "Pengalaman 10+ tahun",
        "Bahasa Indonesia & Arab",
        "Pengetahuan fiqh lengkap",
        "Pelayanan ramah",
        "Siap membantu 24/7"
      ],
      rating: 5,
      location: "Sepanjang perjalanan",
      price: "Termasuk dalam paket"
    },

    // Perlengkapan
    {
      id: 11,
      category: "Perlengkapan",
      title: "Perlengkapan Ibadah",
      subtitle: "Kit Umrah & Haji",
      description: "Perlengkapan lengkap untuk ibadah Umrah dan Haji yang disediakan gratis untuk setiap jamaah.",
      image: bg3,
      features: [
        "Mukena/Ihram berkualitas",
        "Tas khusus ibadah",
        "Al-Quran digital",
        "Tasbih elektronik",
        "Peta lokasi ziarah",
        "Buku panduan ibadah",
        "Tas jinjing praktis"
      ],
      rating: 4,
      location: "Dibagikan di Indonesia",
      price: "Gratis"
    }
  ];

  const filteredFacilities = selectedCategory === "Semua" 
    ? facilities 
    : facilities.filter(facility => facility.category === selectedCategory);

  const openModal = (facility: any) => {
    setSelectedFacility(facility.id);
  };

  const closeModal = () => {
    setSelectedFacility(null);
  };

  const nextFacility = () => {
    if (selectedFacility !== null) {
      const currentIndex = filteredFacilities.findIndex(f => f.id === selectedFacility);
      const nextIndex = (currentIndex + 1) % filteredFacilities.length;
      setSelectedFacility(filteredFacilities[nextIndex].id);
    }
  };

  const prevFacility = () => {
    if (selectedFacility !== null) {
      const currentIndex = filteredFacilities.findIndex(f => f.id === selectedFacility);
      const prevIndex = (currentIndex - 1 + filteredFacilities.length) % filteredFacilities.length;
      setSelectedFacility(filteredFacilities[prevIndex].id);
    }
  };

  const selectedFacilityData = facilities.find(f => f.id === selectedFacility);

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
            <span className="text-brandGold font-medium">Fasilitas</span>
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
              Fasilitas Premium
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto mb-8">
              Nikmati fasilitas terbaik untuk perjalanan Umrah & Haji yang nyaman, 
              aman, dan penuh berkah bersama kami.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🏨 Hotel Premium
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                ✈️ Transport VIP
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🍽️ Makanan Halal
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                👥 Tim Profesional
              </span>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Category Filter */}
      <section className="py-12 bg-white/90 border-b border-brandPurple/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl font-bold text-brandPurple-900 mb-4">
              Pilih Kategori Fasilitas
            </h2>
            <p className="text-brandPurple-700">
              Lihat detail fasilitas sesuai kategori yang Anda inginkan
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-brandGold text-brandPurple-900 shadow-lg'
                    : 'bg-white/80 text-brandPurple-700 border border-brandPurple/10 hover:bg-brandPurple-100'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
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
              {selectedCategory === "Semua" ? "Semua Fasilitas" : `Fasilitas ${selectedCategory}`}
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              {filteredFacilities.length} fasilitas tersedia untuk kategori ini
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFacilities.map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-white/95 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-brandPurple/10 overflow-hidden cursor-pointer"
                onClick={() => openModal(facility)}
              >
                {/* Image */}
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={facility.image} 
                    alt={facility.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="bg-brandGold text-brandPurple-900 px-3 py-1 rounded-full text-xs font-medium">
                      {facility.category}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3">
                    <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
                      <Star size={14} className="text-brandGold fill-current" />
                      <span className="text-sm font-medium text-brandPurple-800">{facility.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-brandPurple-900 mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-brandGold font-medium text-sm mb-3">
                    {facility.subtitle}
                  </p>
                  <p className="text-brandPurple-700 text-sm leading-relaxed mb-4 line-clamp-3">
                    {facility.description}
                  </p>

                  {/* Location & Price */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-brandPurple-600">
                      <MapPin size={14} className="mr-1" />
                      {facility.location}
                    </div>
                    <span className="text-brandGold font-medium">
                      {facility.price}
                    </span>
                  </div>

                  {/* Features Preview */}
                  <div className="mt-4 pt-4 border-t border-brandPurple/10">
                    <div className="flex flex-wrap gap-2">
                      {facility.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="bg-brandPurple/5 text-brandPurple-700 px-2 py-1 rounded-full text-xs">
                          {feature}
                        </span>
                      ))}
                      {facility.features.length > 3 && (
                        <span className="bg-brandGold/15 text-brandGold px-2 py-1 rounded-full text-xs">
                          +{facility.features.length - 3} lagi
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredFacilities.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">🏨</div>
              <h3 className="text-xl font-semibold text-brandPurple-700 mb-2">
                Tidak ada fasilitas untuk kategori ini
              </h3>
              <p className="text-brandPurple-500">
                Silakan pilih kategori lain atau lihat semua fasilitas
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
              <h3 className="text-3xl font-bold text-brandPurple-900 mb-6">
                Ingin Tahu Lebih Detail?
              </h3>
              <p className="text-xl text-brandPurple-700 mb-8 max-w-3xl mx-auto">
                Hubungi tim kami untuk informasi lengkap tentang fasilitas dan 
                konsultasi paket Umrah & Haji yang sesuai kebutuhan Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://wa.me/6281234567890?text=Assalamualaikum%2C%20saya%20ingin%20tanya%20tentang%20fasilitas%20dan%20paket%20Umrah/Haji"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                >
                  💬 Konsultasi WhatsApp
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="tel:+6281234567890"
                  className="bg-white/10 text-brandPurple-900 border-2 border-brandGold hover:bg-brandGold hover:text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                >
                  📞 Telepon Langsung
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      {selectedFacility !== null && selectedFacilityData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
            >
              ✕
            </motion.button>

            {/* Navigation Buttons */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevFacility}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
            >
              <ChevronLeft size={28} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextFacility}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
            >
              <ChevronRight size={28} />
            </motion.button>

            {/* Modal Content */}
            <div className="bg-white/95 rounded-3xl overflow-hidden border border-brandPurple/10">
              {/* Image Header */}
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={selectedFacilityData.image} 
                  alt={selectedFacilityData.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-3xl font-bold mb-3">
                      {selectedFacilityData.title}
                    </h3>
                    <p className="text-xl opacity-90">
                      {selectedFacilityData.subtitle}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8">
                {/* Header Info */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-brandPurple-900">
                      {selectedFacilityData.title}
                    </h3>
                    <p className="text-brandGold font-medium">
                      {selectedFacilityData.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="bg-brandGold text-brandPurple-900 px-4 py-2 rounded-full text-sm font-medium">
                      {selectedFacilityData.category}
                    </span>
                    <div className="flex items-center space-x-1 bg-brandGold/15 px-3 py-2 rounded-full">
                      <Star size={16} className="text-brandGold fill-current" />
                      <span className="text-sm font-medium text-brandPurple-900">
                        {selectedFacilityData.rating}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-brandPurple-700 leading-relaxed mb-6">
                  {selectedFacilityData.description}
                </p>

                {/* Location & Price */}
                <div className="flex items-center justify-between mb-8 p-4 bg-brandPurple/5 rounded-xl">
                  <div className="flex items-center text-brandPurple-700">
                    <MapPin size={18} className="mr-2" />
                    <span className="font-medium">{selectedFacilityData.location}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-brandPurple-500">Harga</p>
                    <p className="text-brandGold font-bold">{selectedFacilityData.price}</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-lg font-bold text-brandPurple-900 mb-4">
                    Fasilitas & Keunggulan
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedFacilityData.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <CheckCircle size={18} className="text-brandGold mt-0.5 flex-shrink-0" />
                        <span className="text-brandPurple-800">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white text-lg font-medium">
              {filteredFacilities.findIndex(f => f.id === selectedFacility) + 1} / {filteredFacilities.length}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default FacilitiesPage;

