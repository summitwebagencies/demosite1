import { Mail, Phone, MapPin, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'What should I bring to my first appointment?',
    answer: 'Please bring a valid ID, your insurance card (if applicable), and a list of any medications or skincare products you currently use. Arrive 10 minutes early to complete paperwork.'
  },
  {
    question: 'How soon can I book an appointment?',
    answer: 'We typically have availability within 1-2 weeks. For urgent consultations or specific time preferences, please call us directly and we\'ll do our best to accommodate you.'
  },
  {
    question: 'Do you offer virtual consultations?',
    answer: 'Yes! We offer complimentary virtual consultations via video call. This is a great way to discuss your goals and learn about treatment options from the comfort of your home.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We ask for at least 24 hours notice for cancellations or rescheduling. This allows us to offer the time slot to other clients. Late cancellations may be subject to a fee.'
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 to-sage-50">
      <section
        className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3737583/pexels-photo-3737583.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-stone-800/70" />
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            We're Here to Help You
            <span className="block font-serif italic text-rose-300 mt-2">Glow with Confidence</span>
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-slate-800 mb-6 sm:mb-8">
                Get in <span className="font-serif italic text-rose-600">Touch</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name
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
                    Email Address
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

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 sm:py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-lg touch-action-manipulation"
                >
                  Send Message
                </button>
              </form>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-slate-800 mb-6 sm:mb-8">
                Visit <span className="font-serif italic text-rose-600">Us</span>
              </h2>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-100 to-peach-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-rose-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-800 mb-1">Location</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      123 Wellness Boulevard<br />
                      Suite 200<br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-mint-100 to-teal-100 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-800 mb-1">Phone</h3>
                    <p className="text-slate-600 text-sm">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-800 mb-1">Email</h3>
                    <p className="text-slate-600 text-sm">hello@radiantmedspa.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-slate-800 mb-1">Hours</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Mon - Fri: 9:00 AM - 7:00 PM<br />
                      Sat: 10:00 AM - 5:00 PM<br />
                      Sun: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full h-48 sm:h-64 bg-stone-200 rounded-xl overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4266633654634!2d-118.40157548478826!3d34.06372208060559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bbf5d6927b1d%3A0x41e1a558bfd2cb5b!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-stone-100 to-sage-100">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">
            Common <span className="font-serif italic text-rose-600">Questions</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-stone-50 transition-colors"
                >
                  <span className="font-medium text-slate-800">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gradient-to-r from-rose-100 to-peach-100">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h3 className="text-2xl font-light text-slate-800 mb-6">
            Prefer to talk? Call us directly.
          </h3>
          <a href="tel:+15551234567">
            <button className="px-8 sm:px-10 py-3 sm:py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl touch-action-manipulation">
              (555) 123-4567
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
