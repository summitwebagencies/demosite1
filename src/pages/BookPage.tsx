import { useState } from 'react';
import { Award, Shield, Users, Star } from 'lucide-react';

const treatments = [
  'HydraFacial',
  'Microneedling',
  'Laser Resurfacing',
  'Chemical Peel',
  'Injectables',
  'Dermal Fillers',
  'Body Sculpting',
  'Not Sure - Need Guidance'
];

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'The consultation was thorough and helped me feel confident about my treatment plan.',
    rating: 5
  },
  {
    name: 'Jennifer L.',
    text: 'Professional, caring, and no pressure. They truly listened to my concerns.',
    rating: 5
  }
];

export default function BookPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: '',
    date: '',
    time: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Consultation booked:', formData);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-peach-50 to-mint-50 flex items-center justify-center px-6 pt-20">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-200 to-peach-200 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-light text-slate-800 mb-4">
            We've Received Your Request!
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            Thank you for choosing Radiant Med Spa. We'll get back to you within 24 hours to confirm your consultation appointment.
          </p>
          <a href="/">
            <button className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-full transition-all duration-300 shadow-md hover:shadow-lg mr-4">
              Return Home
            </button>
          </a>
          <a href="/treatments">
            <button className="px-8 py-3 border-2 border-rose-600 text-rose-600 hover:bg-rose-50 font-medium rounded-full transition-all duration-300">
              View Treatments
            </button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-peach-50 to-mint-50">
      <section className="pt-24 sm:pt-28 pb-8 sm:pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-slate-800 mb-4">
            Book Your Complimentary
            <span className="block font-serif italic text-rose-600 mt-2">Consultation</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Start your journey to radiant skin with a personalized consultation. No obligation, just expert guidance.
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl p-6 sm:p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="treatment" className="block text-sm font-medium text-slate-700 mb-2">
                      Desired Treatment *
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                    >
                      <option value="">Select a treatment</option>
                      {treatments.map((treatment, index) => (
                        <option key={index} value={treatment}>
                          {treatment}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-slate-700 mb-2">
                        Preferred Time
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                      >
                        <option value="">Select a time</option>
                        <option value="9:00 AM">9:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="1:00 PM">1:00 PM</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="3:00 PM">3:00 PM</option>
                        <option value="4:00 PM">4:00 PM</option>
                        <option value="5:00 PM">5:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all resize-none"
                      placeholder="Tell us about your skin concerns or goals..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-3 sm:py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-lg touch-action-manipulation text-base sm:text-lg"
                  >
                    Request Consultation
                  </button>

                  <p className="text-xs text-slate-500 text-center">
                    By submitting this form, you agree to be contacted by Radiant Med Spa regarding your consultation request.
                  </p>
                </form>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-medium text-slate-800 mb-4">Why Book With Us?</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-peach-100 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Expert Guidance</p>
                      <p className="text-xs text-slate-600">Board-certified specialists</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-mint-100 to-teal-100 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Safe & Approved</p>
                      <p className="text-xs text-slate-600">FDA-approved treatments</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Trusted by Many</p>
                      <p className="text-xs text-slate-600">1,000+ happy clients</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h3 className="text-lg font-medium text-slate-800 mb-4">Client Reviews</h3>
                {testimonials.map((testimonial, index) => (
                  <div key={index} className={`${index > 0 ? 'mt-4 pt-4 border-t border-stone-200' : ''}`}>
                    <div className="flex gap-1 mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 italic mb-2">"{testimonial.text}"</p>
                    <p className="text-xs font-medium text-slate-800">{testimonial.name}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-rose-100 to-peach-100 rounded-2xl p-6 text-center">
                <p className="text-sm text-slate-700 mb-3">
                  Have questions before booking?
                </p>
                <a href="/treatments">
                  <button className="text-rose-600 text-sm font-medium hover:text-rose-700 transition-colors">
                    View Our Treatments →
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
