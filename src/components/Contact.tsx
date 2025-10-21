import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Shield,
} from "lucide-react";
import { site } from "../config/site";
import wa from "../assets/images/wa.png";

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Telepon",
      value: site.contact.phone,
      description: "Hubungi kami untuk konsultasi langsung",
      color: "from-brandPurple-400 to-brandPurple-600",
    },
    {
      icon: Mail,
      title: "Email",
      value: site.email,
      description: "Kirim pertanyaan via email",
      color: "from-brandPurple-400 to-brandPurple-600",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: `+${site.whatsAppNumber}`,
      description: "Chat langsung dengan admin kami",
      color: "from-brandPurple-400 to-brandPurple-600",
    },
  ];

  const officeHours = [
    { day: "Senin - Jumat", time: "08:00 - 17:00 WIB" },
    { day: "Sabtu", time: "08:00 - 15:00 WIB" },
    { day: "Minggu", time: "Tutup" },
  ];

  const quickLinks = [
    { name: "Paket Umrah", href: "#paket" },
    { name: "Jadwal Keberangkatan", href: "#jadwal" },
    { name: "Fasilitas", href: "#fasilitas" },
    { name: "Testimoni", href: "#testimoni" },
    { name: "FAQ", href: "#faq" },
    { name: "Galeri", href: "#galeri" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="kontak"
      className="py-20 bg-brandWhite relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-40 h-40 border-2 border-brandPurple/30 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 border border-brandPurple/20 transform rotate-45"></div>
        <div className="absolute top-1/3 left-1/3 w-20 h-20 bg-brandPurple/10 rounded-full"></div>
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
            Hubungi Kami
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Tim kami siap membantu Anda 24/7. Jangan ragu untuk menghubungi kami
            untuk konsultasi, informasi paket, atau pertanyaan lainnya.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-brandPurple/10 h-full">
              <h3 className="text-2xl font-bold text-brandBlack mb-6">
                Informasi Kontak
              </h3>

              {/* Contact Methods */}
              <div className="space-y-6 mb-8">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -2 }}
                    className="flex items-start group"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${method.color} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <method.icon size={24} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-brandBlack mb-1">
                        {method.title}
                      </h4>
                      <p className="text-lg font-medium text-brandGold mb-1">
                        {method.value}
                      </p>
                      <p className="text-brandBlack/70 text-sm">
                        {method.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="border-t border-brandPurple/10 pt-6">
                <h4 className="font-semibold text-brandBlack mb-4 flex items-center">
                  <Clock size={20} className="text-brandGold mr-2" />
                  Jam Operasional
                </h4>
                <div className="space-y-2">
                  {officeHours.map((schedule, index) => (
                    <motion.div
                      key={schedule.day}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex justify-between items-center"
                    >
                      <span className="text-brandBlack/70">{schedule.day}</span>
                      <span className="font-medium text-brandBlack">
                        {schedule.time}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map & Address */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-brandPurple/10 h-full">
              <h3 className="text-2xl font-bold text-brandBlack mb-6">
                Lokasi Kantor
              </h3>

              {/* Address */}
              <div className="mb-6">
                <div className="flex items-start mb-4">
                  <MapPin size={24} className="text-brandGold mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-brandBlack mb-2">
                      Alamat Kantor
                    </h4>
                    <p className="text-brandBlack/70 leading-relaxed">
                      {site.alamat}
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-brandPurple/5 rounded-3xl h-64 mb-4 overflow-hidden">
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
              <div className="text-center mb-6">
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

              {/* Quick Action */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20datang%20ke%20kantor%20untuk%20konsultasi%20langsung`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-gold hover:shadow-gold-lg"
              >
                <img
                  src={wa}
                  alt="WhatsApp"
                  className="w-5 h-5 inline-block mr-2"
                />
                Konsultasi Langsung di Kantor
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {["Layanan Premium", "Keamanan Terjamin", "Support 24/7"].map(
            (title) => (
              <div key={title} className="text-center">
                <div className="w-16 h-16 bg-brandPurple rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield size={32} className="text-white" />
                </div>
                <h4 className="font-semibold text-brandBlack mb-2">{title}</h4>
                <p className="text-brandBlack/70 text-sm">
                  Standar layanan tertinggi dengan tim profesional berpengalaman
                </p>
              </div>
            )
          )}
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-brandPurple-50 via-brandWhite to-brandPurple-100 rounded-3xl p-8 border border-brandPurple/10">
            <h3 className="text-2xl font-bold text-brandBlack mb-6">
              Akses Cepat
            </h3>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {quickLinks.map((link) => (
                <motion.button
                  key={link.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(link.href)}
                  className="px-4 py-2 bg-brandWhite hover:bg-brandPurple hover:text-brandWhite text-brandPurple border border-brandPurple/40 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-lg"
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
            <p className="text-brandBlack/70">
              Gunakan menu di atas untuk navigasi cepat ke bagian yang Anda
              inginkan
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
