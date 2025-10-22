import { Award, Calendar, Heart, Shield } from 'lucide-react';

const teamMembers = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Medical Director',
    bio: 'Board-certified dermatologist with 15+ years specializing in aesthetic medicine and laser treatments.',
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    name: 'Dr. Michael Torres',
    role: 'Aesthetic Specialist',
    bio: 'Expert in injectables and facial rejuvenation with advanced training in minimally invasive procedures.',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Lead Esthetician',
    bio: 'Licensed medical esthetician specializing in advanced skincare treatments and client wellness.',
    image: 'https://images.pexels.com/photos/5273043/pexels-photo-5273043.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    name: 'Jessica Park',
    role: 'Wellness Coordinator',
    bio: 'Dedicated to creating personalized treatment plans and ensuring exceptional client experiences.',
    image: 'https://images.pexels.com/photos/6724393/pexels-photo-6724393.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

const milestones = [
  { year: '2015', title: 'Founded', icon: Calendar },
  { year: '2017', title: 'Board Certified', icon: Award },
  { year: '2019', title: 'Expanded Services', icon: Heart },
  { year: '2023', title: 'FDA Approved Tech', icon: Shield }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 to-sage-50">
      <section
        className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3737583/pexels-photo-3737583.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-800/70" />
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Science Meets
            <span className="block font-serif italic text-rose-300 mt-2">Serenity</span>
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div
              className="h-64 sm:h-96 rounded-2xl sm:rounded-3xl bg-cover bg-center shadow-xl"
              style={{
                backgroundImage: 'url(https://images.pexels.com/photos/3985321/pexels-photo-3985321.jpeg?auto=compress&cs=tinysrgb&w=1200)'
              }}
            />
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-slate-800 mb-6">
                Personalized Care,
                <span className="block font-serif italic text-rose-600 mt-2">Proven Results</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                At Radiant Med Spa, we believe beauty begins with healthy, confident skin. Our mission is to combine medical expertise with a holistic approach to wellness, creating treatment plans that honor your unique needs and goals.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We use only FDA-approved technologies and evidence-based techniques, delivered in an environment designed for your comfort and peace of mind. Your safety and satisfaction are our highest priorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-gradient-to-r from-stone-100 to-sage-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="text-3xl sm:text-4xl font-light text-slate-800 text-center mb-12">
            Our <span className="font-serif italic text-rose-600">Journey</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-200 to-peach-200 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-rose-700" />
                  </div>
                  <div className="text-3xl font-light text-rose-600 mb-2">{milestone.year}</div>
                  <div className="text-slate-700 font-medium">{milestone.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <h2 className="text-3xl sm:text-4xl font-light text-slate-800 text-center mb-4">
            Meet the <span className="font-serif italic text-rose-600">Experts</span>
          </h2>
          <p className="text-center text-slate-600 mb-16 max-w-2xl mx-auto">
            Our team brings together years of specialized training, clinical expertise, and a genuine passion for helping you feel your best.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-medium text-slate-800 mb-1">{member.name}</h3>
                  <p className="text-rose-600 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gradient-to-r from-rose-100 to-peach-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h3 className="text-2xl font-light text-slate-800 mb-6">
            Experience care that feels <span className="font-serif italic text-rose-600">personal</span>
          </h3>
          <a href="/treatments">
            <button className="px-8 sm:px-10 py-3 sm:py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl touch-action-manipulation">
              Explore Treatments
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
