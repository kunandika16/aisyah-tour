import { motion } from 'framer-motion';
import { Heart, MessageCircle, MapPin, Phone, Mail, Instagram, Youtube } from 'lucide-react';
import { site } from '../config/site';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Layanan', href: '#layanan' },
    { name: 'Jadwal', href: '#jadwal' },
    { name: 'Paket', href: '#paket' },
    { name: 'Fasilitas', href: '#fasilitas' },
    { name: 'Testimoni', href: '#testimoni' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontak', href: '#kontak' }
  ];

  const services = [
    'Umrah Reguler',
    'Umrah Plus',
    'Umrah VIP',
    'Haji Reguler',
    'Haji Plus',
    'Haji VIP'
  ];

  const support = [
    'Konsultasi Gratis',
    'Manasik',
    'Visa & Dokumen',
    'Asuransi',
    'Tim Muthawwif',
    'Support 24/7'
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-brandPurple-900 via-brandPurple-800 to-brandPurple-900 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-brandGold/60 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-brandGold/50 transform rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brandGold/50 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <img 
                src="/src/assets/logo/logo_horizontal_white.png" 
                alt="Logo" 
                className="h-12 mb-5 w-auto"
              />
              <p className="text-white/75 mb-6 leading-relaxed">
                Layanan Umrah & Haji terpercaya dengan standar premium. 
                Kami berkomitmen memberikan pengalaman ibadah terbaik 
                sesuai syariah dan regulasi yang berlaku.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-white/75">
                  <MapPin size={16} className="text-brandGold mr-3" />
                  <span className="text-sm">{site.alamat}</span>
                </div>
                <div className="flex items-center text-white/75">
                  <Phone size={16} className="text-brandGold mr-3" />
                  <span className="text-sm">{site.contact.phone}</span>
                </div>
                <div className="flex items-center text-white/75">
                  <Mail size={16} className="text-brandGold mr-3" />
                  <span className="text-sm">{site.email}</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-6 text-brandGold">Tautan Cepat</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                  >
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-white/70 hover:text-brandGold transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-6 text-brandGold">Layanan Kami</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={service}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-white/70 text-sm">{service}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support & Social */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold mb-6 text-brandGold">Support & Sosial</h3>
              
              {/* Support */}
              <div className="mb-6">
                <ul className="space-y-3">
                  {support.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-white/70 text-sm">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-sm font-medium text-white/60 mb-3">Ikuti Kami</h4>
                <div className="flex space-x-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href={site.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-brandGold hover:text-brandPurple-900 transition-all duration-200"
                  >
                    <Instagram size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href={site.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-brandGold hover:text-brandPurple-900 transition-all duration-200"
                  >
                    <Youtube size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href={site.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center hover:bg-brandGold hover:text-brandPurple-900 transition-all duration-200"
                  >
                    <span className="text-white font-bold text-sm">T</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="py-8 border-t border-white/10"
        >
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">
              Butuh Bantuan Cepat?
            </h3>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20butuh%20bantuan%20cepat`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <MessageCircle size={20} className="mr-2" />
              Chat WhatsApp Sekarang
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="py-6 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/60 text-sm mb-4 md:mb-0">
              © {currentYear} {site.siteName}. Semua hak dilindungi.
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-white/60">
              <span>Dibuat dengan</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span>untuk jamaah Indonesia</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
