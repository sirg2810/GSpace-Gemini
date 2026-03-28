import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Sarah & David",
    event: "Pernikahan",
    text: "GSpace benar-benar menangkap esensi hari istimewa kami. Setiap foto terasa hidup dan penuh emosi. Profesionalisme mereka luar biasa!",
    rating: 5,
  },
  {
    name: "PT. Cipta Rasa",
    event: "Fotografi Produk",
    text: "Hasil foto produk sangat elegan dan mewah, sesuai dengan citra brand kami. Sangat merekomendasikan layanan mereka untuk bisnis yang mencari kualitas premium.",
    rating: 5,
  },
  {
    name: "Keluarga Wijaya",
    event: "Potret Keluarga",
    text: "Sesi foto yang sangat menyenangkan. Fotografer sangat sabar mengatur pose anak-anak kami. Hasilnya akan menjadi kenangan berharga selamanya.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Ulasan Klien</h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              key={index}
              className="bg-black p-8 border border-gray relative hover:border-gold/50 transition-colors duration-500"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-dark opacity-50" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-gray-light italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div>
                <h4 className="font-serif text-xl text-white">
                  {testimonial.name}
                </h4>
                <p className="text-gold text-sm uppercase tracking-wider mt-1">
                  {testimonial.event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
