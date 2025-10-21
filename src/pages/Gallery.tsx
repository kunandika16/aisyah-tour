import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, ArrowLeft, Hotel, Building2, Bus, Utensils, Users, Plane, Map, Play } from 'lucide-react';
import LazyImage from '../components/LazyImage';
import { preloadImages } from '../utils/imageOptimization';
import { Link } from 'react-router-dom';
import { site } from '../config/site';

// Import gambar dari folder gallery
import masjidilharam1 from '../assets/images/gallery/masjidilharam1.jpg';
import masjidilharam2 from '../assets/images/gallery/masjidilharam2.jpeg';
import masjidilharam3 from '../assets/images/gallery/masjidilharam3.png';
import masjidnabawi1 from '../assets/images/gallery/masjidnabawi1.webp';
import masjidnabawi2 from '../assets/images/gallery/masjidnabawi2.jpg';
import masjidnabawi3 from '../assets/images/gallery/masjidnabawi3.jpg';
import hotel1 from '../assets/images/gallery/hotel1.jpg';
import hotel2 from '../assets/images/gallery/hotel2.jpg';
import hotel3 from '../assets/images/gallery/hotel3.jpeg';
import transport1 from '../assets/images/gallery/transport1.jpeg';
import transport2 from '../assets/images/gallery/transport2.jpg';
import manasik1 from '../assets/images/gallery/manasik1.jpg';
import manasik2 from '../assets/images/gallery/manasik2.jpg';
import makanan1 from '../assets/images/gallery/makanan1.jpeg';
import makanan2 from '../assets/images/gallery/makanan2.png';
import bandara1 from '../assets/images/gallery/bandara1.jpg';
import bandara2 from '../assets/images/gallery/bandara2.jpg';
import citytour1 from '../assets/images/gallery/citytour1.webp';
import citytour2 from '../assets/images/gallery/citytour2.jpeg';

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const galleryData = [
    {
      title: "Masjidil Haram",
      location: "Makkah Al-Mukarramah",
      icon: Building2,
      category: "Masjid",
      images: [masjidilharam1, masjidilharam2, masjidilharam3]
    },
    {
      title: "Masjid Nabawi",
      location: "Madinah Al-Munawwarah",
      icon: Building2,
      category: "Masjid",
      images: [masjidnabawi1, masjidnabawi2, masjidnabawi3]
    },
    {
      title: "Hotel Premium",
      location: "Dekat Masjid Suci",
      icon: Hotel,
      category: "Akomodasi",
      images: [hotel1, hotel2, hotel3]
    },
    {
      title: "Transportasi VIP",
      location: "Makkah & Madinah",
      icon: Bus,
      category: "Transport",
      images: [transport1, transport2]
    },
    {
      title: "Transfer Bandara",
      location: "Jeddah & Madinah",
      icon: Plane,
      category: "Transport",
      images: [bandara1, bandara2]
    },
    {
      title: "Pelatihan Manasik",
      location: "Jakarta",
      icon: Users,
      category: "Pelatihan",
      images: [manasik1, manasik2]
    },
    {
      title: "Makanan Premium",
      location: "Hotel & Restoran",
      icon: Utensils,
      category: "Makanan",
      images: [makanan1, makanan2]
    },
    {
      title: "City Tour",
      location: "Makkah & Madinah",
      icon: Map,
      category: "Wisata",
      images: [citytour1, citytour2]
    }
  ];

  const categories = ["Semua", "Masjid", "Akomodasi", "Transport", "Pelatihan", "Makanan", "Wisata"];
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filteredData = useMemo(() => 
    activeFilter === "Semua" 
      ? galleryData 
      : galleryData.filter(item => item.category === activeFilter),
    [activeFilter]
  );

  const openSlider = (index: number) => {
    setSelectedCategory(index.toString());
    setCurrentSlide(0);
    // Preload images when modal opens
    const category = filteredData[index];
    if (category) {
      preloadImages(category.images);
    }
  };

  const closeSlider = () => {
    setSelectedCategory(null);
    setCurrentSlide(0);
  };

  const nextSlide = () => {
    if (selectedCategory !== null) {
      const categoryIndex = parseInt(selectedCategory);
      const category = filteredData[categoryIndex];
      if (category) {
        setCurrentSlide((prev) => (prev + 1) % category.images.length);
      }
    }
  };

  const prevSlide = () => {
    if (selectedCategory !== null) {
      const categoryIndex = parseInt(selectedCategory);
      const category = filteredData[categoryIndex];
      if (category) {
        setCurrentSlide((prev) => (prev - 1 + category.images.length) % category.images.length);
      }
    }
  };

  const selectedCategoryData = selectedCategory !== null ? filteredData[parseInt(selectedCategory)] : null;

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
            <span className="text-brandGold font-medium">Galeri</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-brandPurple-900 via-brandPurple-800 to-brandPurple-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-12 right-16 w-40 h-40 border-2 border-brandPurple/40 rounded-full"></div>
          <div className="absolute bottom-12 left-12 w-32 h-32 border border-brandPurple/30 transform rotate-45"></div>
          <div className="absolute top-1/3 left-1/3 w-20 h-20 bg-brandGold/40 rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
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
              Galeri Perjalanan Ibadah
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto mb-8">
              Lihat langsung suasana dan fasilitas yang akan Anda nikmati selama 
              perjalanan Umrah & Haji bersama kami.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white/90 border-b border-brandPurple/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-brandPurple-900 mb-4">
              Filter Kategori
            </h2>
            <p className="text-brandPurple-700">
              Pilih kategori untuk melihat foto yang sesuai
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeFilter === category
                    ? 'bg-brandGold text-brandPurple-900 shadow-lg'
                    : 'bg-white/80 text-brandPurple-700 border border-brandPurple/10 hover:bg-brandPurple-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brandPurple-900 mb-4">
              {activeFilter === "Semua" ? "Semua Galeri" : `Galeri ${activeFilter}`}
            </h2>
            <p className="text-xl text-brandPurple-700">
              {filteredData.length} kategori tersedia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group cursor-pointer bg-white/95 border border-brandPurple/10 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
                onClick={() => openSlider(index)}
              >
                <div className="aspect-square relative overflow-hidden">
                  <LazyImage 
                    src={item.images[0]} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    placeholder="Loading..."
                  />
                  
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Play size={24} className="mx-auto mb-2" />
                      <p className="text-sm">{item.images.length} Foto</p>
                    </div>
                  </div>

                  <div className="absolute top-3 left-3">
                    <span className="bg-brandGold text-brandPurple-900 px-3 py-1 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="flex items-center mb-2">
                      <item.icon size={16} className="text-brandGold mr-2" />
                      <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                    </div>
                    <p className="text-white/80 text-xs flex items-center">
                      <MapPin size={12} className="mr-1" />
                      {item.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredData.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📸</div>
              <h3 className="text-xl font-semibold text-brandPurple-700 mb-2">
                Tidak ada foto untuk kategori ini
              </h3>
              <p className="text-brandPurple-500">
                Silakan pilih kategori lain atau lihat semua foto
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brandWhite via-brandPurple-50 to-brandWhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-white/95 rounded-2xl p-12 shadow-lg border border-brandPurple/10">
              <h3 className="text-3xl font-bold text-brandPurple-900 mb-6">
                Ingin Melihat Lebih Banyak Foto?
              </h3>
              <p className="text-xl text-brandPurple-700 mb-8 max-w-3xl mx-auto">
                Tim kami memiliki ribuan foto dokumentasi perjalanan jamaah. 
                Hubungi kami untuk melihat galeri lengkap dan detail fasilitas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20lihat%20galeri%20lengkap%20foto%20perjalanan%20Umrah/Haji`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200"
                >
                  📸 Lihat Galeri Lengkap
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20paket%20Umrah/Haji`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 text-brandPurple-900 border-2 border-brandGold hover:bg-brandGold hover:text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200"
                >
                  💬 Konsultasi Paket
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Slider Modal */}
      <AnimatePresence>
        {selectedCategory !== null && selectedCategoryData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeSlider}
          >
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={closeSlider}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X size={20} />
              </button>

              {selectedCategoryData.images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              <div className="bg-white/95 rounded-xl overflow-hidden border border-brandPurple/10">
                <div className="aspect-video relative">
                  <LazyImage 
                    src={selectedCategoryData.images[currentSlide]} 
                    alt={selectedCategoryData.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <div className="flex items-center text-white">
                      <selectedCategoryData.icon size={20} className="text-brandGold mr-3" />
                      <div>
                        <h3 className="text-xl font-bold">{selectedCategoryData.title}</h3>
                        <p className="text-white/80 flex items-center mt-1">
                          <MapPin size={14} className="mr-1" />
                          {selectedCategoryData.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {selectedCategoryData.images.length > 1 && (
                  <div className="p-4 flex justify-center space-x-2">
                    {selectedCategoryData.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                          className={`w-2 h-2 rounded-full transition-colors ${
                          currentSlide === index ? 'bg-brandGold' : 'bg-white/30'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {selectedCategoryData.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm">
                  {currentSlide + 1} / {selectedCategoryData.images.length}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;