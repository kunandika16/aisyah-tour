import { motion } from 'framer-motion';
import { Check, Star, Users, Calendar, MapPin, Clock, Shield, Heart, Plane, Hotel, Bus, Utensils, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import wa from '../assets/images/wa.png';
import { site } from '../config/site';

const Services = () => {
  const hajiPackages = [
    {
      id: 1,
      name: "Paket Haji Reguler",
      duration: "40 Hari",
      price: "Rp 45.000.000",
      features: [
        "Tiket pesawat PP Jakarta-Jeddah",
        "Hotel 3★ dekat Masjidil Haram",
        "Makan 3x sehari",
        "Transport AC VIP",
        "Muthawwif berpengalaman",
        "Dokumentasi lengkap",
        "Asuransi perjalanan",
        "Visa haji resmi"
      ],
      highlights: ["Best Seller", "Terjangkau", "Lengkap"],
      color: "from-brandPurple-400 to-brandPurple-600"
    },
    {
      id: 2,
      name: "Paket Haji Premium",
      duration: "40 Hari",
      price: "Rp 65.000.000",
      features: [
        "Tiket pesawat PP Jakarta-Jeddah",
        "Hotel 5★ dekat Masjidil Haram",
        "Makan 3x sehari premium",
        "Transport AC VIP",
        "Muthawwif berpengalaman",
        "Dokumentasi lengkap",
        "Asuransi perjalanan",
        "Visa haji resmi",
        "City tour Makkah & Madinah",
        "Manasik intensif"
      ],
      highlights: ["Premium", "Nyaman", "Eksklusif"],
      color: "from-brandGold-400 to-brandGold-600"
    },
    {
      id: 3,
      name: "Paket Haji VIP",
      duration: "40 Hari",
      price: "Rp 85.000.000",
      features: [
        "Tiket pesawat PP Jakarta-Jeddah",
        "Hotel 5★ mewah dekat Masjidil Haram",
        "Makan 3x sehari gourmet",
        "Transport AC VIP dengan driver pribadi",
        "Muthawwif berpengalaman",
        "Dokumentasi lengkap",
        "Asuransi perjalanan",
        "Visa haji resmi",
        "City tour Makkah & Madinah",
        "Manasik intensif",
        "Konsultasi kesehatan",
        "Layanan concierge 24/7"
      ],
      highlights: ["VIP", "Mewah", "Eksklusif"],
      color: "from-brandPurple-600 to-brandPurple-800"
    }
  ];

  const umrohPackages = [
    {
      id: 1,
      name: "Paket Umroh Reguler",
      duration: "12 Hari",
      price: "Rp 18.000.000",
      features: [
        "Tiket pesawat PP Jakarta-Jeddah",
        "Hotel 3★ dekat Masjidil Haram",
        "Makan 3x sehari",
        "Transport AC VIP",
        "Muthawwif berpengalaman",
        "Dokumentasi lengkap",
        "Asuransi perjalanan",
        "Visa umroh resmi"
      ],
      highlights: ["Best Seller", "Terjangkau", "Lengkap"],
      color: "from-brandPurple-400 to-brandPurple-600"
    },
    {
      id: 2,
      name: "Paket Umroh Premium",
      duration: "12 Hari",
      price: "Rp 25.000.000",
      features: [
        "Tiket pesawat PP Jakarta-Jeddah",
        "Hotel 4★ dekat Masjidil Haram",
        "Makan 3x sehari premium",
        "Transport AC VIP",
        "Muthawwif berpengalaman",
        "Dokumentasi lengkap",
        "Asuransi perjalanan",
        "Visa umroh resmi",
        "City tour Makkah & Madinah",
        "Manasik intensif"
      ],
      highlights: ["Premium", "Nyaman", "Eksklusif"],
      color: "from-brandGold-400 to-brandGold-600"
    },
    {
      id: 3,
      name: "Paket Umroh VIP",
      duration: "12 Hari",
      price: "Rp 35.000.000",
      features: [
        "Tiket pesawat PP Jakarta-Jeddah",
        "Hotel 5★ mewah dekat Masjidil Haram",
        "Makan 3x sehari gourmet",
        "Transport AC VIP dengan driver pribadi",
        "Muthawwif berpengalaman",
        "Dokumentasi lengkap",
        "Asuransi perjalanan",
        "Visa umroh resmi",
        "City tour Makkah & Madinah",
        "Manasik intensif",
        "Konsultasi kesehatan",
        "Layanan concierge 24/7"
      ],
      highlights: ["VIP", "Mewah", "Eksklusif"],
      color: "from-brandPurple-600 to-brandPurple-800"
    }
  ];

  const services = [
    {
      icon: Plane,
      title: "Tiket Pesawat",
      description: "Tiket pesawat PP Jakarta-Jeddah dengan maskapai terpercaya dan jadwal yang nyaman"
    },
    {
      icon: Hotel,
      title: "Akomodasi Hotel",
      description: "Hotel bintang 3-5 dengan lokasi strategis dekat Masjidil Haram dan Masjid Nabawi"
    },
    {
      icon: Utensils,
      title: "Makanan Halal",
      description: "Makanan halal 3x sehari dengan menu Indonesia dan Arab yang lezat dan bergizi"
    },
    {
      icon: Bus,
      title: "Transport VIP",
      description: "Transport AC VIP dengan driver berpengalaman untuk perjalanan yang nyaman"
    },
    {
      icon: Users,
      title: "Muthawwif",
      description: "Tim muthawwif profesional dan berpengalaman untuk bimbingan ibadah"
    },
    {
      icon: Shield,
      title: "Asuransi & Visa",
      description: "Asuransi perjalanan lengkap dan pengurusan visa haji/umroh resmi"
    }
  ];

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
            <span className="text-brandGold font-medium">Layanan</span>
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
              Layanan Haji & Umroh
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto mb-8">
              Nikmati perjalanan ibadah yang nyaman dan berkah dengan layanan premium kami
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                ✈️ Tiket Pesawat
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🏨 Hotel Premium
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🚌 Transport VIP
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                👥 Muthawwif Profesional
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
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
              Layanan Lengkap Kami
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              Kami menyediakan semua kebutuhan perjalanan ibadah Anda dengan standar kualitas tertinggi
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white/95 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-brandPurple/10"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brandGold-400 to-brandGold-600 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-brandPurple-900" />
                </div>
                <h3 className="text-xl font-bold text-brandPurple-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-brandPurple-700 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Haji Packages */}
      <section className="py-20 bg-gradient-to-br from-brandWhite via-brandPurple-50 to-brandWhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brandPurple-900 mb-4">
              Paket Haji
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              Pilih paket haji yang sesuai dengan kebutuhan dan budget Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {hajiPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-brandPurple/10"
              >
                {/* Package Header */}
                <div className={`bg-gradient-to-r ${pkg.color} p-8 text-white text-center`}>
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <div className="flex items-center justify-center space-x-4 text-sm">
                    <span className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {pkg.duration}
                    </span>
                    <span className="flex items-center">
                      <Users size={16} className="mr-1" />
                      Max 40 Jamaah
                    </span>
                  </div>
                </div>

                {/* Package Price */}
                <div className="p-8 text-center border-b border-brandPurple/10">
                  <div className="text-4xl font-bold text-brandPurple-900 mb-2">
                    {pkg.price}
                  </div>
                  <p className="text-brandPurple-700">per orang</p>
                </div>

                {/* Package Features */}
                <div className="p-8">
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-brandGold mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-brandPurple-900/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Package Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {pkg.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="bg-brandGold/15 text-brandGold px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {highlight}
                    </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20tertarik%20dengan%20paket%20haji%20ini`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-brandPurple-600 hover:bg-brandPurple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 text-center"
                  >
                  <img src={wa} alt="WhatsApp" className="w-5 h-5 inline-block mr-4" /> Hubungi Kami
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Umroh Packages */}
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
              Paket Umroh
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              Pilih paket umroh yang sesuai dengan kebutuhan dan budget Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {umrohPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-brandPurple/10"
              >
                {/* Package Header */}
                <div className={`bg-gradient-to-r ${pkg.color} p-8 text-white text-center`}>
                  <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                  <div className="flex items-center justify-center space-x-4 text-sm">
                    <span className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {pkg.duration}
                    </span>
                    <span className="flex items-center">
                      <Users size={16} className="mr-1" />
                      Max 40 Jamaah
                    </span>
                  </div>
                </div>

                {/* Package Price */}
                <div className="p-8 text-center border-b border-brandPurple/10">
                  <div className="text-4xl font-bold text-brandPurple-900 mb-2">
                    {pkg.price}
                  </div>
                  <p className="text-brandPurple-700">per orang</p>
                </div>

                {/* Package Features */}
                <div className="p-8">
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-brandGold mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-brandPurple-900/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Package Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {pkg.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="bg-brandGold/15 text-brandGold px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {highlight}
                    </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20tertarik%20dengan%20paket%20umroh%20ini`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-brandPurple-600 hover:bg-brandPurple-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 text-center"
                  >
                  <img src={wa} alt="WhatsApp" className="w-5 h-5 inline-block mr-4" /> Hubungi Kami
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-brandPurple-900 via-brandPurple-800 to-brandPurple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center text-white mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Mengapa Memilih Kami?
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Kami berkomitmen memberikan layanan terbaik untuk perjalanan ibadah Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Heart,
                title: "Berpengalaman",
                description: "Lebih dari 10 tahun melayani jamaah haji dan umroh"
              },
              {
                icon: Shield,
                title: "Terpercaya",
                description: "Terdaftar resmi di Kementerian Agama RI"
              },
              {
                icon: Star,
                title: "Kualitas Premium",
                description: "Standar layanan tinggi dengan fasilitas terbaik"
              },
              {
                icon: Users,
                title: "Tim Profesional",
                description: "Muthawwif dan staff berpengalaman dan ramah"
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-brandGold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-brandPurple-800 via-brandPurple-700 to-brandPurple-800 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Siap Memulai Perjalanan Ibadah?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Hubungi kami sekarang untuk konsultasi gratis dan informasi lengkap paket haji & umroh
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20paket%20haji%20dan%20umroh`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
              >
              <img src={wa} alt="WhatsApp" className="w-5 h-5 inline-block mr-4" /> WhatsApp
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`tel:${site.contact.phone}`}
                className="bg-white/10 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center border border-white/20"
              >
                Telepon Langsung
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
