import { Droplet, Sparkles, Zap, Syringe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const treatments = [
  {
    icon: Droplet,
    title: 'HydraFacial',
    description: 'Deep cleansing and hydration treatment that removes impurities while nourishing your skin with essential nutrients.',
    image: 'https://images.pexels.com/photos/3738388/pexels-photo-3738388.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Sparkles,
    title: 'Microneedling',
    description: 'Stimulates collagen production to reduce fine lines, scars, and improve overall skin texture and tone.',
    image: 'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Zap,
    title: 'Laser Skin Resurfacing',
    description: 'Advanced laser technology to diminish sun damage, age spots, and promote smoother, more youthful skin.',
    image: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    icon: Syringe,
    title: 'Injectables',
    description: 'Expert application of dermal fillers and neuromodulators for natural-looking facial rejuvenation.',
    image: 'https://images.pexels.com/photos/3985319/pexels-photo-3985319.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function Treatments() {
  const navigate = useNavigate();

  return (
    <section id="treatments" className="py-16 sm:py-24 bg-gradient-to-b from-white to-rose-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-slate-800 mb-4">
            Popular Treatments to Help You
            <span className="block font-serif italic text-rose-600 mt-2">Glow</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {treatments.map((treatment, index) => {
            const Icon = treatment.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div
                  className="h-40 sm:h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${treatment.image})` }}
                />
                <div className="p-4 sm:p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-100 to-peach-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-rose-600" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-medium text-slate-800 mb-3">
                    {treatment.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {treatment.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate('/treatments')}
            className="text-rose-600 font-medium hover:text-rose-700 transition-colors inline-flex items-center group touch-action-manipulation text-base sm:text-lg px-4 py-2"
          >
            View All Treatments
            <span className="ml-2 transform transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
