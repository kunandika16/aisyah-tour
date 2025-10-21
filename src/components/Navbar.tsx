import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { site } from "../config/site";

import wa from "../assets/images/wa.png";
import logo from "../assets/logo/logo_horizontal_white.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Beranda", href: "/", isExternal: false },
    { name: "Layanan", href: "/layanan", isExternal: false },
    { name: "Fasilitas", href: "/fasilitas", isExternal: false },
    { name: "Galeri", href: "/galeri", isExternal: false },
    { name: "Blog", href: "/blog", isExternal: false },
    { name: "Kontak", href: "/kontak", isExternal: false },
  ];

  const handleMenuClick = (item: { href: string; isExternal: boolean }) => {
    if (item.isExternal) {
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brandPurple-900/95 backdrop-blur-md shadow-lg border-b border-brandPurple/40"
          : "bg-brandPurple-900/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <Link to="/" className="flex items-center space-x-2">
              <img src={logo} alt="Aisyah Tour" className="h-12 w-auto" />
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.href;
              return item.isExternal ? (
                <motion.button
                  key={item.name}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMenuClick(item)}
                  className={`transition-colors duration-200 font-medium ${
                    isActive
                      ? "text-brandGold"
                      : "text-white/80 hover:text-brandGold"
                  }`}
                >
                  {item.name}
                </motion.button>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`transition-colors duration-200 font-medium ${
                    isActive
                      ? "text-brandGold"
                      : "text-white/80 hover:text-brandGold"
                  }`}
                >
                  <motion.span
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="block"
                  >
                    {item.name}
                  </motion.span>
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20Umrah/Haji`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center space-x-2 bg-brandGold hover:bg-brandGold-600 text-brandPurple-900 px-4 py-2 rounded-lg transition-all duration-200 font-medium"
          >
            <img src={wa} alt="WhatsApp" className="w-5 h-5 inline-block" />
            <span style={{ color: "white" }}>Booking Sekarang</span>
          </motion.a>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-white/80 hover:text-brandGold hover:bg-white/10 transition-colors duration-200"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={
            isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
          }
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-brandPurple-900/95 border-t border-brandPurple/40"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.href;
              return item.isExternal ? (
                <motion.button
                  key={item.name}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMenuClick(item)}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors duration-200 font-medium ${
                    isActive
                      ? "text-brandGold bg-brandGold/10"
                      : "text-white/80 hover:text-brandGold hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </motion.button>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors duration-200 font-medium ${
                    isActive
                      ? "text-brandGold bg-brandGold/10"
                      : "text-white/80 hover:text-brandGold hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <motion.a
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20Umrah/Haji`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-left px-3 py-2 bg-brandGold text-brandPurple-900 rounded-md font-medium"
            >
              Chat WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
