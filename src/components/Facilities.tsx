import { motion } from 'framer-motion';
import {
  Check,
  X,
  Building2,
  ShieldCheck,
  UsersRound,
  HeartPulse,
  MapPin,
  Briefcase
} from 'lucide-react';
import { facilities } from '../data';
import hotelImage from '../assets/images/gallery/hotel2.jpg';
import transportImage from '../assets/images/gallery/transport2.jpg';
import makananImage from '../assets/images/gallery/makanan1.jpeg';
import manasikImage from '../assets/images/gallery/manasik1.jpg';

const serviceHighlights = [
  {
    icon: ShieldCheck,
    title: 'Proteksi Lengkap',
    description: 'Asuransi perjalanan, dokumentasi, dan pendampingan keamanan 24 jam'
  },
  {
    icon: HeartPulse,
    title: 'Kenyamanan Jamaah',
    description: 'Kesehatan jamaah diutamakan dengan konsumsi berkualitas dan support medis'
  },
  {
    icon: Building2,
    title: 'Akomodasi Strategis',
    description: 'Hotel bintang 4-5 pilihan dekat Masjidil Haram & Nabawi'
  },
  {
    icon: UsersRound,
    title: 'Tim Berpengalaman',
    description: 'Muthawwif bersertifikat, ustadz senior, dan concierge profesional'
  }
];

const visualStories = [
  {
    image: hotelImage,
    title: 'Kamar Hotel Premium',
    badge: 'Akomodasi',
    description: 'Interior modern dengan fasilitas lengkap untuk kenyamanan istirahat'
  },
  {
    image: transportImage,
    title: 'Transportasi Eksekutif',
    badge: 'Mobilitas',
    description: 'Armada bus full AC, pengemudi profesional, dan airport handling'
  },
  {
    image: makananImage,
    title: 'Kuliner Bergizi Halal',
    badge: 'Konsumsi',
    description: 'Menu internasional dan Nusantara dengan standar gizi seimbang'
  },
  {
    image: manasikImage,
    title: 'Manasik Eksklusif',
    badge: 'Pembinaan',
    description: 'Pembekalan detail bersama ustadz sebelum keberangkatan'
  }
];

const infoTiles = [
  {
    title: 'City Tour Eksklusif',
    description: 'Kunjungi lokasi bersejarah di Makkah & Madinah ditemani guide berlisensi'
  },
  {
    title: 'Pendampingan Profesional',
    description: 'Admin concierge membantu kebutuhan jamaah mulai dari berangkat hingga pulang'
  },
  {
    title: 'Dokumentasi Perjalanan',
    description: 'Tim dokumentasi siap mengabadikan momen ibadah Anda dan keluarga'
  }
];

const Facilities = () => {
  return (
    <section id="fasilitas" className="py-20 bg-brandWhite relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-16 right-24 w-40 h-40 border-2 border-brandPurple/30 rounded-full" />
        <div className="absolute bottom-20 left-16 w-28 h-28 border border-brandPurple/20 transform rotate-45" />
        <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-brandPurple/10 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold bg-brandPurple/10 text-brandPurple border border-brandPurple/20 mb-4">
            Fasilitas Unggulan Aisyah Tour Travel
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-brandBlack mb-4">
            Semua Kebutuhan Anda Kami Siapkan
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Layanan terintegrasi mulai dari akomodasi, konsumsi, transportasi, hingga pendampingan ibadah.
            Setiap paket dirancang menyeluruh agar jamaah fokus beribadah dengan tenang.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 mb-16"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            {serviceHighlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-brandPurple/15 bg-white p-6 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-brandPurple/15 flex items-center justify-center mb-4">
                  <item.icon size={24} className="text-brandPurple" />
                </div>
                <h3 className="text-lg font-semibold text-brandBlack mb-2">{item.title}</h3>
                <p className="text-brandBlack/60 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="relative rounded-[32px] overflow-hidden border border-brandPurple/20 bg-gradient-to-br from-brandPurple-700 via-brandPurple-600 to-brandPurple-500 shadow-xl text-white"
          >
            <div className="p-8 h-full flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/30 text-white text-xs font-medium mb-4">
                  Concierge Signature
                </div>
                <h3 className="text-2xl font-semibold mb-3">
                  Pendampingan Pribadi Sepanjang Perjalanan
                </h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Mulai dari pra-keberangkatan, selama ibadah, hingga kepulangan, tim concierge kami siap membantu segala kebutuhan jamaah, termasuk koordinasi jadwal, briefing ibadah, hingga kebutuhan khusus lansia.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-white/80 text-sm">
                <div className="rounded-2xl bg-white/10 border border-white/20 p-4 backdrop-blur-sm">
                  <p className="font-semibold text-white">Briefing & Manasik</p>
                  <p>Pembekalan intensif sebelum keberangkatan</p>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/20 p-4 backdrop-blur-sm">
                  <p className="font-semibold text-white">Emergency Support</p>
                  <p>Tim siap membantu 24 jam selama perjalanan</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-4 gap-6 mb-16"
        >
          {visualStories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden border border-brandPurple/15 bg-white shadow-md"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brandPurple text-white text-xs font-semibold">
                  {story.badge}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-brandBlack mb-2">{story.title}</h3>
                <p className="text-brandBlack/60 text-sm leading-relaxed">{story.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-8 mb-12"
        >
          <div className="rounded-3xl border border-brandPurple/15 bg-white p-8 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-brandPurple/15 flex items-center justify-center">
                <MapPin size={24} className="text-brandPurple" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-brandBlack">Fasilitas Termasuk</h3>
                <p className="text-brandBlack/60 text-sm">
                  Semua paket sudah mencakup layanan utama berikut:
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {facilities.included.map((facility) => (
                <div key={facility} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brandPurple/10 flex items-center justify-center">
                    <Check size={16} className="text-brandPurple" />
                  </div>
                  <span className="text-sm text-brandBlack/70 leading-relaxed">{facility}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-brandPurple/15 bg-white p-8 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-brandPurple/15 flex items-center justify-center">
                <Briefcase size={24} className="text-brandPurple" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-brandBlack">Tidak Termasuk</h3>
                <p className="text-brandBlack/60 text-sm">
                  Biaya tambahan di luar paket utama:
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {facilities.excluded.map((facility) => (
                <div key={facility} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brandPurple/10 flex items-center justify-center">
                    <X size={16} className="text-brandPurple" />
                  </div>
                  <span className="text-sm text-brandBlack/70 leading-relaxed">{facility}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-3 gap-4"
        >
          {infoTiles.map((tile) => (
            <div
              key={tile.title}
              className="rounded-3xl border border-brandPurple/15 bg-white p-6 text-center shadow-sm"
            >
              <h4 className="text-lg font-semibold text-brandBlack mb-2">{tile.title}</h4>
              <p className="text-sm text-brandBlack/60 leading-relaxed">{tile.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Facilities;
