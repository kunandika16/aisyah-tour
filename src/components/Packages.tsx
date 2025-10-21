import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plane, Hotel, Users, Clock, X } from "lucide-react";
import { packages } from "../data";
import { site } from "../config/site";
import regulerImage from "../assets/images/poster.png";
import plusImage from "../assets/images/poster2.png";
import vipImage from "../assets/images/poster3.png";

const packageGallery: Record<string, { image: string; alt: string }> = {
  reguler: {
    image: regulerImage,
    alt: "Jamaah Umrah Reguler beribadah di Masjidil Haram",
  },
  plus: {
    image: plusImage,
    alt: "City tour eksklusif untuk paket Umrah Plus",
  },
  vip: {
    image: vipImage,
    alt: "Pelayanan premium paket Umrah VIP",
  },
};

const gradientClass = "from-brandPurple-400 to-brandPurple-600";

const Packages = () => {
  const [previewData, setPreviewData] = useState<{
    image: string;
    alt: string;
    name: string;
    features: string[];
  } | null>(null);

  const openPreview = (pkgId: string, pkgName: string, features: string[]) => {
    const gallery = packageGallery[pkgId];
    if (!gallery) return;

    setPreviewData({
      image: gallery.image,
      alt: gallery.alt,
      name: pkgName,
      features,
    });
  };

  const closePreview = () => setPreviewData(null);

  return (
    <>
      <section
        id="paket"
        className="py-20 bg-brandWhite relative overflow-hidden"
      >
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
              Pilih Paket Umrah & Haji
            </h2>
            <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
              Berbagai pilihan paket sesuai budget dan kebutuhan Anda. Semua
              paket sudah termasuk fasilitas lengkap dan sesuai syariah.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {packages.map((pkg, index) => {
              const gallery = packageGallery[pkg.id];

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className={`relative group ${
                    pkg.popular ? "lg:scale-105" : ""
                  }`}
                >
                  {/* Popular Badge */}
                  {pkg.popular && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.6, delay: 0.5 }}
                      viewport={{ once: true }}
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                    >
                      <div className="bg-gradient-to-r from-brandPurple-500 to-brandPurple-700 text-white px-6 py-2 rounded-full font-semibold text-sm shadow-lg">
                        ⭐ Paling Populer
                      </div>
                    </motion.div>
                  )}

                  <div
                    className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border ${
                      pkg.popular
                        ? "border-brandPurple/40 shadow-brandPurple/20"
                        : "border-brandPurple/10 hover:border-brandPurple/30"
                    } h-full`}
                  >
                    {/* Header */}
                    <div className="text-center mb-8">
                      <motion.div
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${gradientClass} flex items-center justify-center mb-6 mx-auto group-hover:shadow-lg transition-shadow duration-300 border border-white/20`}
                      >
                        <Plane size={40} className="text-white" />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-brandBlack mb-2 group-hover:text-brandPurple transition-colors duration-300">
                        {pkg.name}
                      </h3>

                      <div className="text-3xl font-bold text-brandPurple mb-2">
                        {pkg.price}
                      </div>

                      <div className="flex items-center justify-center space-x-4 text-sm text-brandBlack/70">
                        <div className="flex items-center">
                          <Clock size={16} className="mr-1 text-brandPurple" />
                          {pkg.duration}
                        </div>
                        <div className="flex items-center">
                          <Hotel size={16} className="mr-1 text-brandPurple" />
                          {pkg.hotel}
                        </div>
                        {/* <div className="flex items-center">
                        <Users size={16} className="mr-1" />
                        {pkg.room}
                      </div> */}
                      </div>
                    </div>

                    {/* Preview Image & CTA */}
                    <div className="space-y-4">
                      {gallery && (
                        <motion.button
                          type="button"
                          whileHover={{ y: -4 }}
                          onClick={() =>
                            openPreview(pkg.id, pkg.name, pkg.features)
                          }
                          className="block w-full"
                        >
                          <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl border border-brandPurple/15">
                            <img
                              src={gallery.image}
                              alt={gallery.alt}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-brandBlack/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-sm font-medium tracking-wide">
                              Klik untuk preview fasilitas
                            </div>
                          </div>
                        </motion.button>
                      )}

                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20daftar%20paket%20${pkg.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                          pkg.popular
                            ? "bg-brandPurple text-white hover:bg-brandPurple-700 shadow-gold hover:shadow-gold-lg"
                            : "bg-brandPurple/10 text-brandPurple hover:bg-brandPurple hover:text-white"
                        }`}
                      >
                        Daftar Sekarang
                      </motion.a>

                      <p className="text-xs text-brandBlack/50 text-center">
                        Klik gambar untuk melihat fasilitas yang termasuk di
                        paket ini.
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Package Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-brandPurple-50 via-brandWhite to-brandPurple-100 rounded-3xl p-8 border border-brandPurple/10"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-brandBlack mb-4">
                Masih Bingung Memilih Paket?
              </h3>
              <p className="text-brandBlack/70 max-w-2xl mx-auto">
                Tim kami siap membantu Anda memilih paket yang paling sesuai
                dengan budget, waktu, dan kebutuhan ibadah Anda.
              </p>
            </div>

            {/* <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  title: "Fasilitas Lengkap",
                  description:
                    "Tiap paket mencakup fasilitas sesuai kebutuhan jamaah",
                },
                {
                  title: "Foto Aktual",
                  description:
                    "Preview fasilitas real sebagai bahan pertimbangan Anda",
                },
                {
                  title: "Pendampingan Total",
                  description:
                    "Cs kami siap menjelaskan detail paket dan proses pendaftaran",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="text-center p-6 rounded-2xl border border-brandPurple/15 bg-white/60"
                >
                  <h4 className="font-semibold text-brandBlack mb-2 text-lg">
                    {item.title}
                  </h4>
                  <p className="text-brandBlack/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div> */}

            <div className="text-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20butuh%20bantuan%20memilih%20paket%20Umrah/Haji`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-gold hover:shadow-gold-lg"
              >
                Konsultasi Sekarang
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {previewData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brandBlack/70 backdrop-blur-sm px-4"
          onClick={closePreview}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-xl w-full rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={closePreview}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-brandPurple text-white flex items-center justify-center shadow-lg hover:bg-brandPurple-600 transition-colors duration-200"
              aria-label="Tutup preview"
            >
              <X size={20} />
            </button>

            <div className="mb-6">
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border border-brandPurple/15">
                <img
                  src={previewData.image}
                  alt={previewData.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default Packages;
