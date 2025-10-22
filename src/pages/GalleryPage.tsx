import { useState } from 'react';

const galleryItems = [
  {
    type: 'before-after',
    before: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3762633/pexels-photo-3762633.jpeg?auto=compress&cs=tinysrgb&w=800',
    treatment: 'HydraFacial Series',
    category: 'facials'
  },
  {
    type: 'before-after',
    before: 'https://images.pexels.com/photos/3763884/pexels-photo-3763884.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3985330/pexels-photo-3985330.jpeg?auto=compress&cs=tinysrgb&w=800',
    treatment: 'Microneedling with PRP',
    category: 'rejuvenation'
  },
  {
    type: 'before-after',
    before: 'https://images.pexels.com/photos/3807755/pexels-photo-3807755.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3985334/pexels-photo-3985334.jpeg?auto=compress&cs=tinysrgb&w=800',
    treatment: 'Laser Resurfacing',
    category: 'rejuvenation'
  },
  {
    type: 'interior',
    image: 'https://images.pexels.com/photos/3737583/pexels-photo-3737583.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Reception Area',
    category: 'interior'
  },
  {
    type: 'interior',
    image: 'https://images.pexels.com/photos/3764568/pexels-photo-3764568.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Treatment Room',
    category: 'interior'
  },
  {
    type: 'interior',
    image: 'https://images.pexels.com/photos/6663450/pexels-photo-6663450.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Relaxation Lounge',
    category: 'interior'
  },
  {
    type: 'team',
    image: 'https://images.pexels.com/photos/3985327/pexels-photo-3985327.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Expert Care in Action',
    category: 'team'
  },
  {
    type: 'team',
    image: 'https://images.pexels.com/photos/6627381/pexels-photo-6627381.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Consultation',
    category: 'team'
  },
  {
    type: 'before-after',
    before: 'https://images.pexels.com/photos/3807733/pexels-photo-3807733.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/3985331/pexels-photo-3985331.jpeg?auto=compress&cs=tinysrgb&w=800',
    treatment: 'Chemical Peel',
    category: 'rejuvenation'
  }
];

const filters = ['all', 'facials', 'rejuvenation', 'interior', 'team'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 to-sage-50">
      <section
        className="relative h-[35vh] sm:h-[40vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3985322/pexels-photo-3985322.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-stone-800/60" />
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            See the
            <span className="block font-serif italic text-rose-300 mt-2">Transformation</span>
          </h1>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 touch-action-manipulation ${
                  activeFilter === filter
                    ? 'bg-rose-600 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-stone-100'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                {item.type === 'before-after' ? (
                  <>
                    <div className="grid grid-cols-2 h-56 sm:h-72">
                      <div className="relative overflow-hidden">
                        <div
                          className="h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url(${item.before})` }}
                        />
                        <div className="absolute top-3 left-3 bg-slate-800/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                          Before
                        </div>
                      </div>
                      <div className="relative overflow-hidden">
                        <div
                          className="h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url(${item.after})` }}
                        />
                        <div className="absolute top-3 right-3 bg-rose-600/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                          After
                        </div>
                      </div>
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-sm font-medium text-slate-700">{item.treatment}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative overflow-hidden h-56 sm:h-72">
                      <div
                        className="h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                        style={{ backgroundImage: `url(${item.image})` }}
                      />
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-sm font-medium text-slate-700">{item.title}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gradient-to-r from-rose-100 to-peach-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h3 className="text-2xl font-light text-slate-800 mb-6">
            Ready to start your own transformation?
          </h3>
          <a href="/book">
            <button className="px-8 sm:px-10 py-3 sm:py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl touch-action-manipulation">
              Book Your Visit
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
