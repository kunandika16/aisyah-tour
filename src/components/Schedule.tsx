import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Plane,
  Users,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { schedules } from "../data";
import { site } from "../config/site";

const Schedule = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-11-20T00:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    {
      label: "Hari",
      value: timeLeft.days,
      color: "from-brandPurple-400 to-brandPurple-600",
    },
    {
      label: "Jam",
      value: timeLeft.hours,
      color: "from-brandPurple-400 to-brandPurple-600",
    },
    {
      label: "Menit",
      value: timeLeft.minutes,
      color: "from-brandPurple-400 to-brandPurple-600",
    },
    {
      label: "Detik",
      value: timeLeft.seconds,
      color: "from-brandPurple-400 to-brandPurple-600",
    },
  ];

  return (
    <section
      id="jadwal"
      className="py-20 bg-brandWhite relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-2 border-brandPurple/30 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 border border-brandPurple/20 transform rotate-45"></div>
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
            Jadwal Keberangkatan
          </h2>
          <p className="text-xl text-brandBlack/70 max-w-3xl mx-auto">
            Pilih jadwal yang sesuai dengan waktu luang Anda. Daftar sekarang
            untuk mendapatkan harga terbaik.
          </p>
        </motion.div>

        {/* Countdown Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-brandPurple-50 via-brandWhite to-brandPurple-100 rounded-3xl p-8 border border-brandPurple/10">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-brandBlack mb-2">
                Countdown Keberangkatan Berikutnya
              </h3>
              <p className="text-brandBlack/70">
                Keberangkatan Umrah Plus - 20 September 2025
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {countdownItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div
                    className={`w-full h-24 rounded-xl bg-gradient-to-b ${item.color} flex flex-col items-center justify-center text-white shadow-lg`}
                  >
                    <div className="text-3xl md:text-4xl font-bold mb-1">
                      {item.value.toString().padStart(2, "0")}
                    </div>
                    <div className="text-sm font-medium">{item.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="mt-8 text-center"
            >
              <p className="text-brandBlack/70 mb-4">
                Hanya tersisa beberapa slot untuk jadwal ini
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20daftar%20Umrah%20Plus%2015%20Oktober%202025`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-brandPurple hover:bg-brandPurple-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-gold hover:shadow-gold-lg"
              >
                <Calendar size={18} className="mr-2" />
                Daftar Sekarang
              </motion.a>
            </motion.div>
          </div>
        </motion.div>

        {/* Schedule Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-3xl shadow-xl border border-brandPurple/10 overflow-hidden">
            <div className="bg-gradient-to-r from-brandPurple-500 via-brandPurple-700 to-brandPurple-900 px-6 py-4">
              <h3 className="text-xl font-bold text-white flex items-center">
                <Calendar size={24} className="mr-3" />
                Jadwal Keberangkatan 2025
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-brandPurple/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brandBlack">
                      Bulan
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brandBlack">
                      Maskapai
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brandBlack">
                      Durasi
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brandBlack">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-brandBlack">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {schedules.map((schedule, index) => (
                    <motion.tr
                      key={schedule.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ backgroundColor: "rgb(249 250 251)" }}
                      className="transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Calendar
                            size={16}
                            className="text-brandPurple mr-2"
                          />
                          <span className="font-medium text-brandBlack">
                            {schedule.month}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Plane size={16} className="text-brandPurple mr-2" />
                          <span className="text-brandBlack">
                            {schedule.airline}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Clock size={16} className="text-brandPurple mr-2" />
                          <span className="text-brandBlack">
                            {schedule.duration}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {schedule.available ? (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-brandPurple/10 text-brandPurple">
                            <CheckCircle size={16} className="mr-1" />
                            Tersedia
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-brandBlack/10 text-brandBlack/70">
                            <XCircle size={16} className="mr-1" />
                            Penuh
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {schedule.available ? (
                          <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20ingin%20daftar%20Umrah%20${schedule.month}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-brandPurple hover:bg-brandPurple-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 shadow-gold"
                          >
                            <Users size={16} className="mr-2" />
                            Daftar
                          </motion.a>
                        ) : (
                          <span className="text-brandBlack/40 text-sm">
                            Tidak tersedia
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Butuh Jadwal Khusus?
            </h3>
            <p className="text-gray-600 mb-6">
              Jika Anda membutuhkan jadwal keberangkatan di luar yang tersedia, 
              kami dapat membantu mengatur jadwal khusus sesuai kebutuhan Anda.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${site.whatsAppNumber}?text=Assalamualaikum%2C%20saya%20butuh%20jadwal%20khusus%20untuk%20Umrah/Haji`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-gold hover:bg-gold-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Calendar size={18} className="mr-2" />
              Konsultasi Jadwal Khusus
            </motion.a>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Schedule;
