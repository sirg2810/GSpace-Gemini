import { Check } from "lucide-react";
import { motion } from "motion/react";

const packages = [
  {
    name: "Esensial",
    price: "Rp 2.500.000",
    description: "Sempurna untuk potret singkat atau produk skala kecil.",
    features: [
      "Sesi pemotretan 2 Jam",
      "1 Fotografer Profesional",
      "20 Foto Edit Resolusi Tinggi",
      "Semua File Mentah (Softcopy)",
      "Akses Galeri Online Pribadi",
    ],
  },
  {
    name: "Premium",
    price: "Rp 5.500.000",
    description: "Pilihan terpopuler untuk acara keluarga dan pre-wedding.",
    isPopular: true,
    features: [
      "Sesi pemotretan 5 Jam",
      "2 Fotografer Profesional",
      "50 Foto Edit Resolusi Tinggi",
      "Semua File Mentah (Softcopy)",
      "Album Cetak Eksklusif (20 Halaman)",
      "Akses Galeri Online Pribadi",
    ],
  },
  {
    name: "Mewah",
    price: "Rp 12.000.000",
    description: "Layanan lengkap untuk pernikahan dan acara besar.",
    features: [
      "Sesi pemotretan Seharian (10 Jam)",
      "3 Fotografer & 1 Videografer",
      "100+ Foto Edit Resolusi Tinggi",
      "Video Highlight Sinematik (3-5 Menit)",
      "Album Cetak Premium (40 Halaman)",
      "Akses Galeri Online Pribadi",
    ],
  },
];

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((pkg, index) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            key={index}
            className={`relative bg-black border ${pkg.isPopular ? "border-gold shadow-[0_0_30px_rgba(212,175,55,0.15)]" : "border-gray"} p-8 flex flex-col hover:border-gold transition-colors duration-500`}
          >
            {pkg.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-black px-4 py-1 text-xs uppercase tracking-widest font-bold">
                Terpopuler
              </div>
            )}
            <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
            <div className="text-3xl text-gold font-light mb-4">
              {pkg.price}
            </div>
            <p className="text-gray-light text-sm mb-8 flex-grow">
              {pkg.description}
            </p>

            <ul className="space-y-4 mb-8">
              {pkg.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-light">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => {
                document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`w-full py-3 text-center text-sm uppercase tracking-widest font-medium transition-colors ${
                pkg.isPopular
                  ? "bg-gold text-black hover:bg-white"
                  : "border border-gold text-gold hover:bg-gold hover:text-black"
              }`}
            >
              Pilih Paket
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
