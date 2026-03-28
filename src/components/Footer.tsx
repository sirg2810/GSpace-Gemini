import { Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-gray-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <a href="#home" className="flex items-center gap-2 mb-6">
          <Camera className="w-6 h-6 text-gold" />
          <span className="font-serif text-xl font-bold tracking-wider text-white">
            GSPACE
          </span>
        </a>
        <p className="text-gray-light text-sm text-center max-w-md mb-8">
          Mengabadikan momen berharga dengan sentuhan elegan dan mewah. Kualitas
          premium untuk kenangan abadi Anda.
        </p>
        <div className="text-xs text-gray uppercase tracking-widest">
          &copy; {new Date().getFullYear()} GSpace Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
