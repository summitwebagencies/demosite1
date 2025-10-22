import { Award, Shield, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-rose-50 via-peach-50 to-mint-50 px-4 sm:px-0"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3985333/pexels-photo-3985333.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: '0.3'
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-rose-50/90 via-peach-50/85 to-transparent z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 pt-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-slate-800 mb-6 leading-tight">
            Rediscover Confidence
            <span className="block font-serif italic text-rose-600 mt-2">in Your Own Skin</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-light max-w-2xl">
            Personalized med spa treatments designed to rejuvenate, restore, and reveal your natural glow — backed by advanced technology and expert care.
          </p>

          <button
            onClick={() => navigate('/book')}
            className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-rose-500 hover:bg-rose-600 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mb-16 touch-action-manipulation"
          >
            Book Your Consultation
          </button>

          <div className="flex flex-wrap items-center gap-4 sm:gap-8 pt-8 border-t border-rose-200/50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-100 to-peach-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-rose-600" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700">Board-Certified Experts</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-mint-100 to-teal-100 flex items-center justify-center">
                <Shield className="w-6 h-6 text-teal-600" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700">FDA-Approved Treatments</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-amber-600" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-700">Over 1,000 Happy Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
