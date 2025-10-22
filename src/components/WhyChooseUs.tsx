import { Stethoscope, Heart, Sparkles, Leaf } from 'lucide-react';

const features = [
  {
    icon: Stethoscope,
    title: 'Medical Expertise',
    description: 'Board-certified aesthetic specialists with years of advanced training and experience.',
    color: 'from-rose-100 to-peach-100',
    iconColor: 'text-rose-600'
  },
  {
    icon: Heart,
    title: 'Personalized Care',
    description: 'Custom treatment plans tailored to your unique skin type, concerns, and goals.',
    color: 'from-pink-100 to-rose-100',
    iconColor: 'text-pink-600'
  },
  {
    icon: Sparkles,
    title: 'Advanced Technology',
    description: 'State-of-the-art equipment and the latest proven techniques for optimal results.',
    color: 'from-mint-100 to-teal-100',
    iconColor: 'text-teal-600'
  },
  {
    icon: Leaf,
    title: 'Calming Environment',
    description: 'Spa comfort meets clinical precision in our serene, thoughtfully designed space.',
    color: 'from-amber-100 to-orange-100',
    iconColor: 'text-amber-600'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-br from-mint-50 via-peach-50/30 to-rose-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">
            Why Choose
            <span className="block font-serif italic text-rose-600 mt-2">Radiant Med Spa</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center hover:bg-white transition-all duration-300 shadow-md hover:shadow-lg"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6`}>
                  <Icon className={`w-8 h-8 ${feature.iconColor}`} />
                </div>
                <h3 className="text-xl font-medium text-slate-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
