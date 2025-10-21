import { motion } from 'framer-motion';
import { MessageCircle, Star, Shield, Heart, ArrowRight } from 'lucide-react';
import { site } from '../config/site';

const CTASection = () => {
  const benefits = [
    {
      icon: Star,
      title: "Layanan Premium",
      description: "Standar layanan tertinggi dengan tim profesional"
    },
    {
      icon: Shield,
      title: "Keamanan Maksimal",
      description: "Asuransi lengkap dan tim keamanan 24 jam"
    },
    {
      icon: Heart,
      title: "Pelayanan Ramah",
      description: "Tim muthawwif yang sabar dan membantu"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-brandPurple-700 via-brandPurple-900 to-brandBlack relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 border-2 border-brandPurple/40 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 border border-brandPurple/30 transform rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-brandPurple/20 rounded-full"></div>
        <div className="absolute top-10 right-10 w-20 h-20 border-2 border-brandPurple/30 transform rotate-12"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Siap Berangkat
              <br />
              <span className="text-brandPurple">Umrah &amp; Haji?</span>
            </h2>
            <p className="text-xl md:text-2xl text-brandWhite/80 max-w-4xl mx-auto leading-relaxed">
              Jangan lewatkan kesempatan emas untuk melaksanakan ibadah Umrah & Haji. 
              Tim kami siap membantu mewujudkan impian spiritual Anda.
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-brandWhite/10 border border-brandWhite/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                <benefit.icon size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-brandWhite/70 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="mb-8"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20siap%20berangkat%20Umrah/Haji%20dan%20ingin%20daftar%20sekarang`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-12 py-6 bg-brandPurple text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 group"
            >
              <MessageCircle size={28} className="mr-3 group-hover:scale-110 transition-transform duration-200" />
              Mulai Perjalanan Ibadah Sekarang
              <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-brandWhite/80 text-lg mb-4">
              ⚡ Konsultasi Gratis • ⚡ DP Hanya 30% • ⚡ Pelunasan Bertahap
            </p>
            <p className="text-brandWhite/60 text-sm">
              Tim kami siap melayani 24/7 untuk membantu Anda
            </p>
          </motion.div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
          className="bg-brandWhite/5 backdrop-blur-sm rounded-3xl p-8 border border-brandWhite/20"
        >
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                {site.stats.experience}
              </div>
              <p className="text-brandWhite/70 text-sm">Tahun Pengalaman</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                {site.stats.jamaah}
              </div>
              <p className="text-brandWhite/70 text-sm">Jamaah Puas</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                {site.stats.satisfaction}%
              </div>
              <p className="text-brandWhite/70 text-sm">Kepuasan</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">
                24/7
              </div>
              <p className="text-brandWhite/70 text-sm">Layanan Support</p>
            </div>
          </div>
        </motion.div>

        {/* Urgency Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="bg-brandWhite/10 backdrop-blur-sm rounded-3xl p-6 border border-brandWhite/20">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
              <span className="text-brandWhite font-semibold">PENTING!</span>
            </div>
            <p className="text-brandWhite/80 text-lg">
              Kuota terbatas untuk setiap jadwal keberangkatan. 
              Daftar sekarang untuk mendapatkan slot terbaik!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
