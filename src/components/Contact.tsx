import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-dark border-t border-gray overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              Hubungi Kami
            </h2>
            <div className="w-24 h-1 bg-gold mb-8"></div>
            <p className="text-gray-light mb-12 max-w-md leading-relaxed">
              Kami siap mendiskusikan visi Anda dan menjawab segala pertanyaan.
              Kunjungi studio kami atau hubungi melalui kontak di bawah ini.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black border border-gray flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm font-medium mb-1">
                    Lokasi Studio
                  </h4>
                  <p className="text-gray-light">
                    Jl. Sudirman No. 123, Kawasan Bisnis Terpadu
                    <br />
                    Jakarta Selatan, 12190
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black border border-gray flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-300">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm font-medium mb-1">
                    Telepon / WhatsApp
                  </h4>
                  <p className="text-gray-light">+62 812 3456 7890</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black border border-gray flex items-center justify-center shrink-0 group-hover:border-gold transition-colors duration-300">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm font-medium mb-1">
                    Email
                  </h4>
                  <p className="text-gray-light">hello@gspace.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="text-white uppercase tracking-widest text-sm font-medium mb-4">
                Ikuti Kami
              </h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-black border border-gray flex items-center justify-center text-gray-light hover:text-gold hover:border-gold transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-black border border-gray flex items-center justify-center text-gray-light hover:text-gold hover:border-gold transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-black border border-gray flex items-center justify-center text-gray-light hover:text-gold hover:border-gold transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[400px] lg:h-auto bg-black border border-gray relative group overflow-hidden"
          >
            {/* Using a static map image as placeholder for actual iframe to keep it clean */}
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
              alt="Map Location"
              className="w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity duration-500 grayscale group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/80 backdrop-blur-sm border border-gold p-6 text-center shadow-2xl">
                <MapPin className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="text-white font-serif text-xl">GSpace Studio</p>
                <a
                  href="#"
                  className="text-xs text-gold uppercase tracking-widest mt-2 block hover:text-white transition-colors"
                >
                  Buka di Google Maps
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
