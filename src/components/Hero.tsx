import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  CalendarDays,
  Headphones,
  MapPin,
} from "lucide-react";
import { site } from "../config/site";
import kabbahImage from "../assets/images/wellcome.png";
import bg2Image from "../assets/images/bg3.png";
import wa from "../assets/images/wa.png";

const Hero = () => {
  const highlights = [
    {
      icon: CalendarDays,
      title: "Jadwal Keberangkatan Rutin",
      description:
        "Pilihan jadwal eksklusif setiap bulan dengan kuota terbatas.",
    },
    {
      icon: MapPin,
      title: "Akomodasi Premium",
      description: "Hotel dekat Masjidil Haram & Nabawi sesuai paket pilihan.",
    },
    {
      icon: Headphones,
      title: "Concierge 24/7",
      description: "Pendampingan profesional sepanjang perjalanan ibadah.",
    },
  ];

  const stats = [
    { value: site.stats.experience, label: "Tahun Mendampingi" },
    { value: site.stats.jamaah, label: "Jamaah Puas" },
    { value: site.stats.satisfaction, label: "Tingkat Kepuasan" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        className="relative min-h-screen flex items-center pt-24 pb-24 overflow-hidden text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(12, 3, 22, 0.92), rgba(10, 2, 18, 0.94)), url(${bg2Image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-brandPurple/40 rounded-full"></div>
          <div className="absolute top-32 right-20 w-28 h-28 border border-brandPurple/30 transform rotate-45"></div>
          <div className="absolute bottom-24 left-20 w-20 h-20 bg-brandPurple/30 rounded-full"></div>
          <div className="absolute bottom-10 right-12 w-32 h-32 border border-brandPurple/20 transform rotate-12"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="inline-flex items-center px-5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white/10 text-white border border-white/20 uppercase tracking-wider backdrop-blur-sm">
                  <Shield size={16} className="mr-2" />
                  Aisyah Tour Travel · Terakreditasi ✨
                </span>
                <p className="text-sm text-white/70 font-medium">
                  IZIN PPIU 260821002619512612
                </p>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
                >
                  Biro Perjalanan Ibadah Umrah & Haji
                  <br />
                  <span className="block text-brandPurple">
                    Aman & Terpercaya
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                  className="text-lg md:text-xl text-white/85 max-w-2xl"
                >
                  Kami merangkai perjalanan ibadah berkelas dengan layanan
                  premium, proses profesional, dan pendampingan penuh sehingga
                  jamaah fokus beribadah tanpa kekhawatiran.
                </motion.p>
              </div>

              {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4"
            >
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5 backdrop-blur-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-brandPurple/30 flex items-center justify-center shrink-0">
                    <item.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-sm text-white/70 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </motion.div> */}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20Umrah/Haji`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-gold hover:shadow-gold-lg"
                >
                  <img src={wa} alt="WhatsApp" className="mr-2 w-5 h-5" />
                  Konsultasi via WhatsApp
                  <ArrowRight size={20} className="ml-2" />
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection("#paket")}
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/40 text-white hover:bg-white hover:text-brandPurple font-semibold rounded-lg transition-all duration-200"
                >
                  Lihat Paket
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative pt-10 lg:pt-0"
            >
              <div className="absolute -top-14 -left-6 w-40 h-40 bg-brandPurple/30 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-20 -right-4 w-48 h-48 bg-brandPurple/20 blur-3xl rounded-full"></div>

              <div className="relative rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
                <img
                  src={kabbahImage}
                  alt="Aisyah Tour Travel"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brandBlack/90 via-brandBlack/40 to-transparent" />

                {/* <div className="absolute top-6 left-6 bg-white/10 border border-white/20 rounded-2xl px-5 py-3 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-widest text-white/70">
                    Luxury Spiritual Journey
                  </p>
                  <p className="text-lg font-semibold text-white mt-1">
                    Aisyah Tour Travel
                  </p>
                </div> */}

                <div className="absolute bottom-6 left-6 right-6 bg-white/10 border border-white/20 rounded-3xl p-6 backdrop-blur-sm">
                  <p className="text-sm text-white/70 mb-3">
                    Pendampingan Personal
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-2xl font-semibold text-white">
                        Batch Oktober 2025
                      </p>
                      <p className="text-sm text-white/60">
                        Kuota terbatas, segera amankan kursi Anda.
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection("#paket")}
                      className="px-5 py-3 rounded-xl bg-brandPurple text-white font-semibold"
                    >
                      Lihat Jadwal
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-72 bg-white text-brandBlack rounded-3xl shadow-2xl border border-white/40 p-6"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-brandPurple/70 font-semibold">
                Exclusive
              </p>
              <p className="text-lg font-bold mt-2">
                Private Concierge untuk setiap rombongan
              </p>
              <p className="text-sm text-brandBlack/70 mt-3">
                Bantuan airport handling, layanan bagasi, dan briefing mendetail
                sebelum keberangkatan.
              </p>
            </motion.div> */}
            </motion.div>
          </div>

          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-24 grid sm:grid-cols-3 gap-4"
          >
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur-sm p-6"
              >
                <p className="text-3xl font-bold text-white mb-2">
                  {item.value}
                </p>
                <p className="text-sm text-white/70">{item.label}</p>
              </motion.div>
            ))}
          </motion.div> */}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;
