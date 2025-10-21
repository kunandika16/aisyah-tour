import { motion } from 'framer-motion';
import { MessageCircle, FileText, Users, Plane, Home, CheckCircle } from 'lucide-react';
import { site } from '../config/site';
import wa from '../assets/images/wa.png';
import orang from '../assets/images/orang.png';
const Steps = () => {
  const steps = [
    {
      icon: MessageCircle,
      title: "Konsultasi",
      description: "Konsultasi gratis via WhatsApp atau datang ke kantor kami untuk informasi lengkap paket Umrah & Haji.",
      color: "from-brandPurple-400 to-brandPurple-600"
    },
    {
      icon: FileText,
      title: "Daftar & DP",
      description: "Pendaftaran dengan DP 30% dan pengisian formulir lengkap dengan dokumen yang diperlukan.",
      color: "from-brandPurple-400 to-brandPurple-600"
    },
    {
      icon: Users,
      title: "Manasik",
      description: "Pelatihan manasik lengkap dengan pembimbing Ustadz berpengalaman sebelum keberangkatan.",
      color: "from-brandPurple-500 to-brandPurple-800"
    },
    {
      icon: Plane,
      title: "Keberangkatan",
      description: "Keberangkatan sesuai jadwal dengan tim muthawwif yang siap membantu selama perjalanan.",
      color: "from-brandPurple-500 to-brandPurple-700"
    },
    {
      icon: Home,
      title: "Kepulangan",
      description: "Kepulangan dengan selamat dan kenangan indah ibadah Umrah & Haji yang tak terlupakan.",
      color: "from-brandPurple-400 to-brandPurple-600"
    }
  ];

  return (
    <section className="py-20 bg-brandWhite relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-brandPurple/30 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border border-brandPurple/20 transform rotate-45"></div>
        <div className="absolute top-1/3 left-1/3 w-16 h-16 bg-brandPurple/10 rounded-full"></div>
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
            Alur Pendaftaran Mudah
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Proses pendaftaran yang sederhana dan transparan. 
            Kami memastikan setiap langkah berjalan lancar dan mudah dipahami.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-brandPurple/20 via-brandPurple/40 to-brandPurple/20 transform -translate-y-1/2"></div>

          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                {/* Step Number */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-brandPurple text-white rounded-full flex items-center justify-center font-bold text-sm z-10"
                >
                  {index + 1}
                </motion.div>

                <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-brandPurple/10 hover:border-brandPurple/30 text-center h-full">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mb-6 mx-auto group-hover:shadow-lg transition-shadow duration-300`}
                  >
                    <step.icon size={32} className="text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-brandBlack mb-3 group-hover:text-brandPurple transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-brandBlack/70 leading-relaxed text-sm">
                    {step.description}
                  </p>

                  {/* Progress Indicator */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
                    viewport={{ once: true }}
                    className="mt-4 h-1 bg-gradient-to-r from-brandPurple-400 to-brandPurple-600 rounded-full"
                  />
                </div>

                {/* Success Checkmark for last step */}
                {index === steps.length - 1 && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="absolute -bottom-2 right-4 w-8 h-8 bg-brandPurple text-white rounded-full flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle size={20} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-brandPurple-50 via-brandWhite to-brandPurple-100 rounded-3xl border border-brandPurple/10 px-4 sm:px-8 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-2 items-center">
              {/* Content - Left Side */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                viewport={{ once: true }}
                className="text-center lg:text-left p-6 sm:p-8 lg:p-8 lg:pl-20"
              >
                <h3 className="text-xl sm:text-2xl font-bold text-brandBlack mb-4">
                  Siap Memulai Perjalanan Ibadah?
                </h3>
                <p className="text-sm sm:text-base text-brandBlack/70 mb-6">
                  Jangan ragu untuk berkonsultasi dengan tim kami. 
                  Kami siap membantu mewujudkan impian ibadah Umrah & Haji Anda.
                </p>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20mendaftar%20Umrah/Haji`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-gold hover:shadow-gold-lg text-sm sm:text-base"
                >
                  <img src={wa} alt="WhatsApp" className="w-5 h-5 inline-block mr-2" />
                  Mulai Konsultasi Sekarang
                </motion.a>
              </motion.div>

              {/* Image - Right Side */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                viewport={{ once: true }}
                className="flex justify-center lg:justify-end lg:pr-20 lg:pt-3 order-first lg:order-last"
              >
                <img
                  src={orang}
                  alt="Tim Kami Siap Membantu"
                  className="w-64 sm:w-80 h-auto drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Steps;
