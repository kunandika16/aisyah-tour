import { motion } from 'framer-motion';
import { MessageCircle, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { site } from '../config/site';
import wa from '../assets/images/wa.png';

const WhatsAppFloatButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const contactOptions = [
    {
      icon: MessageCircle,
      label: "Chat WhatsApp",
      href: `https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20konsultasi%20Umrah/Haji`,
      color: "from-green-500 to-green-600",
      description: "Konsultasi langsung via WhatsApp"
    },
    {
      icon: Phone,
      label: "Telepon",
      href: `tel:${site.contact.phone}`,
      color: "from-blue-500 to-blue-600",
      description: "Hubungi kami langsung"
    }
  ];

  return (
    <>
      {/* Main Floating Button */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.5, delay: 2 }}
        className="fixed bottom-6 right-6 z-[9999]"
      >
        {/* Expanded Options */}
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-20 right-0 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 mb-4 z-[9998]"
          >
            <div className="text-center mb-4">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Hubungi Kami
              </h3>
              <p className="text-sm text-gray-600">
                Pilih cara yang paling nyaman untuk Anda
              </p>
            </div>

            <div className="space-y-3">
              {contactOptions.map((option, index) => (
                <motion.a
                  key={option.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200 group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${option.color} flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-200`}>
                    <option.icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-900 text-sm">
                      {option.label}
                    </div>
                    <div className="text-xs text-gray-500">
                      {option.description}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleExpanded}
              className="absolute top-2 right-2 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              <X size={14} />
            </motion.button>
          </motion.div>
        )}

        {/* Pulse Effect - Moved behind the main button */}
        {!isExpanded && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-green-400 rounded-full opacity-30 -z-10"
          />
        )}

        {/* Main Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleExpanded}
          className={`relative w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
            isExpanded 
              ? 'bg-gray-600 hover:bg-gray-700' 
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isExpanded ? (
              <X size={24} className="text-white" />
            ) : (
              <img src={wa} alt="WhatsApp" className="w-8 h-8 inline-block" />
            )}
          </motion.div>
        </motion.button>
      </motion.div>
    </>
  );
};

export default WhatsAppFloatButton;
