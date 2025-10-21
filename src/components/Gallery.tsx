import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Hotel, Building2, Bus, Utensils, Users, Plane, Map, Play } from 'lucide-react';
import LazyImage from './LazyImage';
import { preloadImages } from '../utils/imageOptimization';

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

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const galleryData = [
    {
      title: "Masjidil Haram",
      location: "Makkah Al-Mukarramah",
      icon: Building2,
      images: [masjidilharam1, masjidilharam2, masjidilharam3]
    },
    {
      title: "Masjid Nabawi",
      location: "Madinah Al-Munawwarah",
      icon: Building2,
      images: [masjidnabawi1, masjidnabawi2, masjidnabawi3]
    },
    {
      title: "Hotel Premium",
      location: "Dekat Masjid Suci",
      icon: Hotel,
      images: [hotel1, hotel2, hotel3]
    },
    {
      title: "Transportasi VIP",
      location: "Makkah & Madinah",
      icon: Bus,
      images: [transport1, transport2]
    },
    {
      title: "Pelatihan Manasik",
      location: "Jakarta",
      icon: Users,
      images: [manasik1, manasik2]
    },
    {
      title: "Makanan Premium",
      location: "Hotel & Restoran",
      icon: Utensils,
      images: [makanan1, makanan2]
    },
    {
      title: "Transfer Bandara",
      location: "Jeddah & Madinah",
      icon: Plane,
      images: [bandara1, bandara2]
    },
    {
      title: "City Tour",
      location: "Makkah & Madinah",
      icon: Map,
      images: [citytour1, citytour2]
    }
  ];

  const openSlider = (index: number) => {
    setSelectedCategory(index.toString());
    setCurrentSlide(0);
    // Preload images when modal opens
    const category = galleryData[index];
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
      const category = galleryData[categoryIndex];
      if (category) {
        setCurrentSlide((prev) => (prev + 1) % category.images.length);
      }
    }
  };

  const prevSlide = () => {
    if (selectedCategory !== null) {
      const categoryIndex = parseInt(selectedCategory);
      const category = galleryData[categoryIndex];
      if (category) {
        setCurrentSlide((prev) => (prev - 1 + category.images.length) % category.images.length);
      }
    }
  };

  const selectedCategoryData = useMemo(() => 
    selectedCategory !== null ? galleryData[parseInt(selectedCategory)] : null,
    [selectedCategory]
  );

  return (
    <section id="galeri" className="py-20 bg-brandWhite relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-16 left-8 w-40 h-40 border border-brandPurple/30 rounded-full"></div>
        <div className="absolute bottom-16 right-10 w-32 h-32 border border-brandPurple/20 transform rotate-45"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brandBlack mb-4">
            Galeri Perjalanan Ibadah
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Lihat langsung suasana dan fasilitas yang akan Anda nikmati selama 
            perjalanan Umrah & Haji bersama kami.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {galleryData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-brandPurple/10"
              onClick={() => openSlider(index)}
            >
              <div className="aspect-square relative overflow-hidden">
                <LazyImage 
                  src={item.images[0]} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  placeholder="Loading..."
                />
                
                <div className="absolute inset-0 bg-brandBlack/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Play size={24} className="mx-auto mb-2" />
                    <p className="text-sm">{item.images.length} Foto</p>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brandBlack/70 via-brandBlack/40 to-transparent p-4">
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

        {/* Gallery Info */}
        
      </div>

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

              <div className="bg-brandBlack rounded-3xl overflow-hidden border border-brandPurple/20">
                <div className="aspect-video relative">
                  <LazyImage 
                    src={selectedCategoryData.images[currentSlide]} 
                    alt={selectedCategoryData.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brandBlack/90 via-brandBlack/50 to-transparent p-6">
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
                          currentSlide === index ? 'bg-brandGold' : 'bg-brandWhite/30'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {selectedCategoryData.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-brandBlack/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm">
                  {currentSlide + 1} / {selectedCategoryData.images.length}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;