import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { site } from '../config/site';
import bg3Image from '../assets/images/bg4.png';
const Counters = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [counts, setCounts] = useState({
    experience: 0,
    jamaah: 0,
    satisfaction: 0
  });

  useEffect(() => {
    if (isInView) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setCounts({
          experience: Math.floor(parseInt(site.stats.experience) * progress),
          jamaah: Math.floor(parseInt(site.stats.jamaah.replace(/\D/g, '')) * progress),
          satisfaction: Math.floor(parseInt(site.stats.satisfaction) * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounts({
            experience: parseInt(site.stats.experience),
            jamaah: parseInt(site.stats.jamaah.replace(/\D/g, '')),
            satisfaction: parseInt(site.stats.satisfaction)
          });
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  const stats = [
    {
      number: counts.experience,
      suffix: '+',
      label: 'Tahun Pengalaman',
      icon: '🌟',
      color: 'from-blue-500 to-blue-600'
    },
    {
      number: counts.jamaah,
      suffix: '+',
      label: 'Jamaah Puas',
      icon: '👥',
      color: 'from-green-500 to-green-600'
    },
    {
      number: counts.satisfaction,
      suffix: '%',
      label: 'Tingkat Kepuasan',
      icon: '💯',
      color: 'from-gold to-gold-600'
    }
  ];

  return (
    <section className="py-20  relative overflow-hidden" style={{
      backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 152, 55, 0.5)), url(${bg3Image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 border-2 border-gold rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 border border-gold transform rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gold rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Bukti Kepercayaan Jamaah
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Angka-angka yang membuktikan komitmen kami dalam memberikan 
            layanan terbaik untuk ibadah Umrah & Haji.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gold/30 text-center">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl mb-6"
                >
                  {stat.icon}
                </motion.div>

                {/* Number */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                  className="mb-4"
                >
                  <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gold to-gold-600 bg-clip-text text-transparent">
                    {stat.number}
                  </span>
                  <span className="text-4xl md:text-5xl font-bold text-gold">
                    {stat.suffix}
                  </span>
                </motion.div>

                {/* Label */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gold transition-colors duration-300">
                  {stat.label}
                </h3>

                {/* Decorative Line */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: '100%' } : { width: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 1 }}
                  className="h-1 bg-gradient-to-r from-gold to-gold-600 rounded-full mx-auto"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-gold-50 to-gold-100 rounded-2xl p-8 border border-gold/20">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-2">100%</div>
                <p className="text-gray-700">Jamaah Aman</p>
              </div>
              
              <div className="hidden md:block w-px h-16 bg-gold/30"></div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-2">24/7</div>
                <p className="text-gray-700">Layanan Support</p>
              </div>
              
              <div className="hidden md:block w-px h-16 bg-gold/30"></div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-2">0</div>
                <p className="text-gray-700">Keluhan Serius</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Counters;
