export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className="h-96 md:h-[500px] rounded-3xl bg-cover bg-center shadow-xl"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/3764568/pexels-photo-3764568.jpeg?auto=compress&cs=tinysrgb&w=1200)'
            }}
          />

          <div>
            <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-6">
              Your Wellness,
              <span className="block font-serif italic text-rose-600 mt-2">Reimagined</span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              At Radiant Med Spa, we combine science and serenity. Every treatment plan is tailored to your unique needs — so you leave not only looking renewed, but feeling restored.
            </p>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Our team of certified specialists brings years of expertise in aesthetic medicine, utilizing the latest technology in a calming, spa-like environment designed for your comfort and privacy.
            </p>

            <button className="text-rose-600 font-medium hover:text-rose-700 transition-colors inline-flex items-center group">
              Learn More About Us
              <span className="ml-2 transform transition-transform group-hover:translate-x-1">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
