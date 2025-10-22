import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'The team at Radiant Med Spa truly listens. My skin has never looked better, and the whole experience was so relaxing and professional.',
    rating: 5
  },
  {
    name: 'Jennifer L.',
    text: 'I was nervous about my first treatment, but they made me feel so comfortable. The results exceeded my expectations!',
    rating: 5
  },
  {
    name: 'Michael R.',
    text: 'Finally found a place that combines real medical expertise with genuine care. The environment is calm and the staff is exceptional.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-rose-50 via-peach-50/50 to-mint-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-slate-800 mb-4">
            Loved by
            <span className="block font-serif italic text-rose-600 mt-2">Our Clients</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <p className="text-slate-800 font-medium">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
