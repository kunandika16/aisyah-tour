import { motion } from 'framer-motion';
import { Shield, Award, Hotel, Plane, FileText, Users } from 'lucide-react';
import { site } from '../config/site';

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "Berizin PPIU & PIHK",
      description: "Resmi dari Kementerian Agama RI",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Award,
      title: "Pembimbing Bersertifikat",
      description: "Ustadz berpengalaman & bersertifikat",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Hotel,
      title: "Hotel Premium",
      description: "Dekat Masjidil Haram & Nabawi",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Plane,
      title: "Maskapai Terpercaya",
      description: "Garuda Indonesia & Saudi Airlines",
      color: "from-red-500 to-red-600"
    },
    {
      icon: FileText,
      title: "Asuransi Lengkap",
      description: "Proteksi perjalanan maksimal",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      icon: Users,
      title: "Tim Muthawwif 24 Jam",
      description: "Siap membantu kapan saja",
      color: "from-gold to-gold-600"
    }
  ];

  return (
    <section id="layanan" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mengapa Memilih{' '}
            <span className="text-gold">{site.siteName}</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kami berkomitmen memberikan layanan terbaik dengan standar tinggi 
            sesuai syariah dan regulasi yang berlaku.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gold/30">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${badge.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <badge.icon size={32} className="text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gold transition-colors duration-300">
                  {badge.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {badge.description}
                </p>

                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-full h-1 bg-gradient-to-r from-gold to-gold-600 rounded-full"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Trust Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-gold-50 to-gold-100 rounded-2xl p-8 border border-gold/20">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <Shield size={24} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600">Izin PPIU</p>
                  <p className="font-semibold text-gray-900">{site.izinPPIU}</p>
                </div>
              </div>
              
              <div className="hidden md:block w-px h-12 bg-gold/30"></div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                  <Award size={24} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-600">Izin PIHK</p>
                  <p className="font-semibold text-gray-900">{site.izinPIHK}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBadges;
