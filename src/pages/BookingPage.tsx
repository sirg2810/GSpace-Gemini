import Services from '../components/Services';
import Booking from '../components/Booking';

export default function BookingPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Elegant Header */}
      <div className="relative pt-40 pb-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop"
            alt="Booking Header"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/90 to-black"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gold uppercase tracking-[0.3em] text-sm font-medium mb-4">
            Investasi Momen Anda
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light mb-6">Harga & Reservasi</h1>
          <div className="w-24 h-px bg-gold mx-auto mb-8"></div>
          <p className="text-gray-light max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Pilih paket yang sesuai dengan kebutuhan Anda dan jadwalkan sesi pemotretan eksklusif bersama GSpace.
          </p>
        </div>
      </div>

      <div className="pb-24">
        <Services />
        <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-gray-dark to-transparent my-24"></div>
        <Booking />
      </div>
    </div>
  );
}
