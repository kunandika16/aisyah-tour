import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '../data';
import { site } from '../config/site';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating: number) => (
    Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={20}
        className={`${index < rating ? 'text-brandPurple fill-current' : 'text-brandPurple/20'}`}
      />
    ))
  );

  return (
    <section id="testimoni" className="py-20 bg-brandWhite relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-brandPurple/30 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-brandPurple/20 transform rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brandPurple/10 rounded-full"></div>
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
            Testimoni Jamaah Puas
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Dengarkan langsung pengalaman jamaah yang telah berangkat Umrah & Haji bersama kami. 
            Bukti nyata kepuasan dan kepercayaan jamaah.
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative mb-12"
        >
          <div className="bg-gradient-to-br from-brandPurple-50 via-brandWhite to-brandPurple-100 rounded-2xl p-8 md:p-12 border border-brandPurple/15">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute top-6 left-8 text-brandPurple/20"
            >
              <Quote size={48} />
            </motion.div>

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center relative z-10"
            >
              <div className="flex justify-center mb-4">
                {renderStars(testimonials[currentIndex].rating)}
              </div>
              <blockquote className="text-lg md:text-xl text-brandBlack/80 leading-relaxed mb-8 italic">
                “{testimonials[currentIndex].text}”
              </blockquote>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-brandPurple rounded-full flex items-center justify-center mb-4 text-white font-bold text-lg">
                  {testimonials[currentIndex].name.charAt(0)}
                </div>
                <h4 className="text-lg font-semibold text-brandBlack mb-1">
                  {testimonials[currentIndex].name}
                </h4>
                <p className="text-brandBlack/60 text-sm">
                  {testimonials[currentIndex].location}
                </p>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brandPurple hover:bg-brandPurple hover:text-white transition-all duration-200"
            >
              <ChevronLeft size={24} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-brandPurple hover:bg-brandPurple hover:text-white transition-all duration-200"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </motion.div>

        {/* Dots Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center space-x-2 mb-12"
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-brandPurple scale-125'
                  : 'bg-brandPurple/20 hover:bg-brandPurple/40'
              }`}
            />
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            { value: '5.0', label: 'Rating Rata-rata', desc: 'Dari semua testimoni jamaah' },
            { value: '98%', label: 'Jamaah Puas', desc: 'Merekomendasikan layanan kami' },
            { value: '100%', label: 'Keamanan', desc: 'Jamaah pulang dengan selamat' }
          ].map((item, index) => (
            <div key={item.label} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                viewport={{ once: true }}
                className="w-16 h-16 bg-brandPurple rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <span className="text-white font-bold text-2xl">{item.value}</span>
              </motion.div>
              <h3 className="text-xl font-semibold text-brandBlack mb-2">{item.label}</h3>
              <p className="text-brandBlack/60">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-brandPurple-50 via-brandWhite to-brandPurple-100 rounded-3xl p-8 border border-brandPurple/10">
            <h3 className="text-2xl font-bold text-brandBlack mb-4">
              Bergabung dengan Jamaah Puas Lainnya
            </h3>
            <p className="text-brandBlack/70 mb-6 max-w-2xl mx-auto">
              Jangan ragu untuk bergabung dengan ribuan jamaah yang telah merasakan 
              layanan terbaik kami. Mulai perjalanan ibadah Anda sekarang.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20tertarik%20dengan%20testimoni%20jamaah%20dan%20ingin%20daftar%20Umrah/Haji`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-gold hover:shadow-gold-lg"
            >
              Mulai Perjalanan Ibadah
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
