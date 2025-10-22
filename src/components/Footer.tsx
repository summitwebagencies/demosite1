import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-800 text-slate-300 pt-12 sm:pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          <div>
            <h3 className="text-xl sm:text-2xl font-light mb-4">
              Radiant <span className="font-serif italic text-rose-400">Med Spa</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Where science meets serenity. Experience transformative aesthetic treatments in a calming, luxurious environment.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-medium text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-sm hover:text-rose-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="text-sm hover:text-rose-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#treatments" className="text-sm hover:text-rose-400 transition-colors">Treatments</a>
              </li>
              <li>
                <a href="#gallery" className="text-sm hover:text-rose-400 transition-colors">Gallery</a>
              </li>
              <li>
                <a href="#contact" className="text-sm hover:text-rose-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">123 Wellness Boulevard<br />Suite 200, Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <a href="tel:+15551234567" className="text-sm hover:text-rose-400 transition-colors">(555) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <span className="text-sm">hello@radiantmedspa.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-rose-500 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-rose-500 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-700 hover:bg-rose-500 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>&copy; 2024 Radiant Med Spa. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-rose-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
