import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";

export default function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    package: "Premium",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a server
    alert(
      "Terima kasih! Permintaan reservasi Anda telah kami terima. Tim kami akan segera menghubungi Anda.",
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      package: "Premium",
      message: "",
    });
  };

  return (
    <div id="booking-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-serif mb-4">
          Formulir Reservasi
        </h2>
        <p className="text-gray-light">
          Lengkapi data diri Anda untuk menjadwalkan sesi.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="bg-[#0f0f0f] p-8 md:p-12 border border-gray/50 shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Name */}
          <div>
            <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
              Nama Lengkap
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-gold" />
              </div>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-black border-b border-gray text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors"
                placeholder="John Doe"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
              Email
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-gold" />
              </div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-black border-b border-gray text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors"
                placeholder="john@example.com"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
              Nomor Telepon
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone className="h-4 w-4 text-gold" />
              </div>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-black border-b border-gray text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors"
                placeholder="0812 3456 7890"
              />
            </div>
          </div>

          {/* Package */}
          <div>
            <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
              Pilih Paket
            </label>
            <select
              name="package"
              value={formData.package}
              onChange={handleChange}
              className="w-full bg-black border-b border-gray text-white px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none"
            >
              <option value="Esensial">Paket Esensial</option>
              <option value="Premium">Paket Premium</option>
              <option value="Mewah">Paket Mewah</option>
              <option value="Lainnya">Kustom / Lainnya</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
              Tanggal
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Calendar className="h-4 w-4 text-gold" />
              </div>
              <input
                type="date"
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-black border-b border-gray text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
              />
            </div>
          </div>

          {/* Time */}
          <div>
            <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
              Waktu
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Clock className="h-4 w-4 text-gold" />
              </div>
              <input
                type="time"
                name="time"
                required
                value={formData.time}
                onChange={handleChange}
                className="w-full bg-black border-b border-gray text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
              />
            </div>
          </div>
        </div>

        {/* Message */}
        <div className="mb-10">
          <label className="block text-xs text-gray-light mb-3 uppercase tracking-widest">
            Pesan Tambahan
          </label>
          <div className="relative">
            <div className="absolute top-4 left-4 pointer-events-none">
              <MessageSquare className="h-4 w-4 text-gold" />
            </div>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-black border-b border-gray text-white pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors resize-none"
              placeholder="Ceritakan sedikit tentang acara atau konsep yang Anda inginkan..."
            ></textarea>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gold text-black py-4 uppercase tracking-widest font-bold hover:bg-white transition-colors duration-300"
        >
          Kirim Permintaan Reservasi
        </button>
      </motion.form>
    </div>
  );
}
