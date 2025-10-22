export default function BeforeAfter() {
  const showcases = [
    {
      before: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/3762633/pexels-photo-3762633.jpeg?auto=compress&cs=tinysrgb&w=600',
      treatment: 'HydraFacial + LED Therapy'
    },
    {
      before: 'https://images.pexels.com/photos/3763884/pexels-photo-3763884.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/3985330/pexels-photo-3985330.jpeg?auto=compress&cs=tinysrgb&w=600',
      treatment: 'Microneedling Series'
    },
    {
      before: 'https://images.pexels.com/photos/3807755/pexels-photo-3807755.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/3985334/pexels-photo-3985334.jpeg?auto=compress&cs=tinysrgb&w=600',
      treatment: 'Laser Resurfacing'
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">
            Real Results.
            <span className="block font-serif italic text-rose-600 mt-2">Real Confidence.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {showcases.map((showcase, index) => (
            <div key={index} className="bg-gradient-to-b from-rose-50 to-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
              <div className="grid grid-cols-2">
                <div className="relative">
                  <div
                    className="h-64 bg-cover bg-center"
                    style={{ backgroundImage: `url(${showcase.before})` }}
                  />
                  <div className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    Before
                  </div>
                </div>
                <div className="relative">
                  <div
                    className="h-64 bg-cover bg-center"
                    style={{ backgroundImage: `url(${showcase.after})` }}
                  />
                  <div className="absolute top-4 right-4 bg-rose-600/90 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                    After
                  </div>
                </div>
              </div>
              <div className="p-4 text-center">
                <p className="text-sm font-medium text-slate-700">{showcase.treatment}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 italic max-w-2xl mx-auto">
          Individual results may vary. Photos shown are for illustrative purposes. Consult with our specialists to discuss your specific goals and expected outcomes.
        </p>
      </div>
    </section>
  );
}
