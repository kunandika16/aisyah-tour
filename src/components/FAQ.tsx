import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqs } from '../data';
import wa from '../assets/images/wa.png';
import { site } from '../config/site';
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-brandWhite relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-brandPurple/30 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-brandPurple/20 transform rotate-45"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-brandPurple/10 rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brandBlack mb-4">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Temukan jawaban untuk pertanyaan umum seputar perjalanan Umrah & Haji. 
            Jika ada yang belum terjawab, tim kami siap membantu.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-4 mb-16"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -2 }}
              className="bg-white rounded-3xl shadow-lg border border-brandPurple/10 hover:border-brandGold/40 transition-all duration-300 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-brandPurple/5 transition-colors duration-200"
              >
                <div className="flex items-start">
                  <HelpCircle size={20} className="text-brandGold mr-3 mt-0.5 flex-shrink-0" />
                  <h3 className="font-semibold text-brandBlack text-left">
                    {faq.question}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-brandGold flex-shrink-0 ml-4"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-brandBlack/70 leading-relaxed border-t border-brandPurple/10">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* FAQ Categories */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        > */}
          {/* <div className="bg-gradient-to-r from-gold-50 to-gold-100 rounded-2xl p-8 border border-gold/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Kategori Pertanyaan
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">📋</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Dokumen & Syarat</h4>
                <p className="text-gray-600 text-sm">
                  Syarat dokumen, paspor, visa, dan persiapan administrasi
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">💰</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Biaya & Pembayaran</h4>
                <p className="text-gray-600 text-sm">
                  Informasi biaya, DP, pelunasan, dan kebijakan pembatalan
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">🏥</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Kesehatan & Keamanan</h4>
                <p className="text-gray-600 text-sm">
                  Syarat kesehatan, asuransi, dan keamanan perjalanan
                </p>
              </div>
            </div>
          </div> */}
        {/* </motion.div> */}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-brandPurple/10">
            <h3 className="text-2xl font-bold text-brandBlack mb-4">
              Masih Ada Pertanyaan?
            </h3>
            <p className="text-brandBlack/70 mb-6 max-w-2xl mx-auto">
              Tim kami siap membantu menjawab semua pertanyaan Anda. 
              Jangan ragu untuk menghubungi kami via WhatsApp untuk konsultasi lebih lanjut.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ada%20pertanyaan%20tentang%20Umrah/Haji`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-gold hover:shadow-gold-lg"
            >
              <img src={wa} alt="WhatsApp" className="mr-4 w-8 h-8 inline-block" />
              Tanya Langsung via WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
