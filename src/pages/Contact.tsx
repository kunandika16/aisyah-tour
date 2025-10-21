import { motion } from "framer-motion";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
  ArrowLeft,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "../config/site";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Format pesan untuk WhatsApp
      const whatsappMessage = `*PESAN BARU DARI WEBSITE IDETOUR TRAVEL*

*Nama:* ${formData.name}
*Email:* ${formData.email}
*Telepon:* ${formData.phone}
*Subjek:* ${formData.subject}

*Pesan:*
${formData.message}

---
Pesan ini dikirim dari form kontak website IDETour Travel.`;

      // Encode pesan untuk URL WhatsApp
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/${site.whatsAppNumber}?text=${encodedMessage}`;

      // Simulasi loading
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Buka WhatsApp
      window.open(whatsappUrl, "_blank");

      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form setelah 3 detik
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      }, 3000);
    } catch (error) {
      console.error("Error:", error);
      setIsSubmitting(false);
      alert(
        "Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung."
      );
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat Kantor",
      details: site.alamat,
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Phone,
      title: "Telepon & WhatsApp",
      details: site.contact.phone,
      color: "from-green-500 to-green-600",
    },
    {
      icon: Mail,
      title: "Email",
      details: site.email,
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      details: site.contact.hours,
      color: "from-orange-500 to-orange-600",
    },
  ];

  const socialMedia = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://instagram.com/idetourtravel",
      color: "from-pink-500 to-purple-600",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "https://facebook.com/idetourtravel",
      color: "from-blue-500 to-blue-700",
    },
    {
      name: "YouTube",
      icon: Youtube,
      href: "https://youtube.com/idetourtravel",
      color: "from-red-500 to-red-700",
    },
  ];

  const subjects = [
    "Konsultasi Paket Umrah",
    "Konsultasi Paket Haji",
    "Informasi Jadwal Keberangkatan",
    "Konsultasi Visa & Dokumen",
    "Informasi Fasilitas & Hotel",
    "Konsultasi Manasik",
    "Lainnya",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-brandPurple-50 via-brandWhite to-brandPurple-100">
      {/* Breadcrumb */}
      <div className="bg-brandPurple-900/90 border-b border-brandPurple/40 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-white/80">
            <Link
              to="/"
              className="hover:text-brandGold transition-colors duration-200"
            >
              Beranda
            </Link>
            <span>/</span>
            <span className="text-brandGold font-medium">Kontak</span>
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
              Hubungi Kami
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto mb-8">
              Kami siap membantu Anda untuk perjalanan Umrah & Haji yang berkah.
              Jangan ragu untuk menghubungi tim kami.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                📞 Konsultasi Gratis
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                💬 WhatsApp 24/7
              </span>
              <span className="bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-white">
                🏢 Kantor Pusat Jakarta
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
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
              Informasi Kontak
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              Pilih cara yang paling nyaman untuk menghubungi kami
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white/95 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-brandPurple/10"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mb-4 mx-auto`}
                >
                  <info.icon className="w-8 h-8 text-brandPurple-900" />
                </div>
                <h3 className="text-lg font-bold text-brandPurple-900 mb-2 text-center">
                  {info.title}
                </h3>
                <p className="text-brandPurple-700 text-center leading-relaxed">
                  {info.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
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
              Kirim Pesan
            </h2>
            <p className="text-xl text-brandPurple-700 max-w-3xl mx-auto">
              Isi form di bawah ini dan WhatsApp akan terbuka dengan pesan yang
              sudah diformat
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/95 rounded-3xl p-8 shadow-2xl border border-brandPurple/10"
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-20 h-20 text-brandGold mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-brandPurple-900 mb-4">
                    Pesan Siap Dikirim!
                  </h3>
                  <p className="text-brandPurple-700 mb-6">
                    Terima kasih telah mengisi form. WhatsApp akan terbuka
                    dengan pesan yang sudah diformat. Silakan kirim pesan
                    tersebut ke tim kami.
                  </p>
                  <div className="bg-brandGold/15 border border-brandGold/30 rounded-lg p-4">
                    <p className="text-brandPurple-900 text-sm">
                      💬 WhatsApp telah terbuka dengan pesan yang sudah diformat
                    </p>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-brandPurple-800 mb-2"
                      >
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-brandPurple/20 rounded-xl focus:ring-2 focus:ring-brandGold focus:border-transparent transition-all duration-200 bg-white"
                        placeholder="Masukkan nama lengkap"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-brandPurple-800 mb-2"
                      >
                        Nomor Telepon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-brandPurple/20 rounded-xl focus:ring-2 focus:ring-brandGold focus:border-transparent transition-all duration-200 bg-white"
                        placeholder="+62 812-3456-7890"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-brandPurple-800 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-brandPurple/20 rounded-xl focus:ring-2 focus:ring-brandGold focus:border-transparent transition-all duration-200 bg-white"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-brandPurple-800 mb-2"
                    >
                      Subjek *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-brandPurple/20 rounded-xl focus:ring-2 focus:ring-brandGold focus:border-transparent transition-all duration-200 bg-white"
                    >
                      <option value="">Pilih subjek</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-brandPurple-800 mb-2"
                    >
                      Pesan *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-brandPurple/20 rounded-xl focus:ring-2 focus:ring-brandGold focus:border-transparent transition-all duration-200 resize-none bg-white"
                      placeholder="Tulis pesan Anda di sini..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Mengirim...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle size={20} />
                        <span>Buka WhatsApp</span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Map & Social Media */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="bg-white/95 rounded-3xl p-6 shadow-2xl border border-brandPurple/10">
                <h3 className="text-xl font-bold text-brandPurple-900 mb-4">
                  Lokasi Kantor
                </h3>
                <div className="bg-brandPurple-100 rounded-2xl h-64 mb-4 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13079.988815684188!2d119.43942758715819!3d-5.157094999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dbee394bcbc588d%3A0x8cc2830fbabd8e0b!2sPT.%20AISYAH%20NURSARI%20BERKAH%20TOUR%20TRAVEL!5e1!3m2!1sid!2sid!4v1761047878123!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Kantor"
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="text-center">
                  <a
                    href="https://maps.app.goo.gl/K6dmsRaf6QEtXEkp7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-brandGold hover:text-brandGold-600 font-medium transition-colors duration-200"
                  >
                    <MapPin size={16} />
                    <span>Lihat di Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white/95 rounded-3xl p-6 shadow-2xl border border-brandPurple/10">
                <h3 className="text-xl font-bold text-brandPurple-900 mb-4">
                  Ikuti Kami
                </h3>
                <div className="space-y-3">
                  {socialMedia.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className={`flex items-center space-x-3 p-3 rounded-xl bg-gradient-to-r ${social.color} text-white hover:shadow-lg transition-all duration-200`}
                    >
                      <social.icon size={20} />
                      <span className="font-medium">{social.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-brandPurple-800 via-brandPurple-700 to-brandPurple-800 rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Butuh Bantuan Cepat?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">
              Chat langsung dengan tim kami melalui WhatsApp. Kami siap membantu
              24/7!
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/6281234567890?text=Assalamualaikum%2C%20saya%20butuh%20bantuan%20untuk%20paket%20Umrah/Haji"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold py-4 px-8 rounded-xl transition-all duration-200 inline-flex items-center justify-center space-x-2"
            >
              <MessageCircle size={20} />
              <span>Chat WhatsApp Sekarang</span>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
