import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

const treatmentCategories = [
  {
    category: 'Facials & Hydration',
    treatments: [
      {
        name: 'HydraFacial MD',
        description: 'Deep cleansing, exfoliation, and intense hydration using patented vortex technology to remove impurities and nourish skin.',
        image: 'https://images.pexels.com/photos/3738388/pexels-photo-3738388.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'Signature Oxygen Facial',
        description: 'Infuses oxygen, vitamins, and antioxidants to plump skin, reduce fine lines, and enhance radiance.',
        image: 'https://images.pexels.com/photos/5240606/pexels-photo-5240606.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'LED Light Therapy',
        description: 'Non-invasive treatment using different light wavelengths to reduce acne, inflammation, and signs of aging.',
        image: 'https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=800'
      }
    ]
  },
  {
    category: 'Rejuvenation & Anti-Aging',
    treatments: [
      {
        name: 'Microneedling with PRP',
        description: 'Stimulates collagen production to improve texture, tone, and reduce scarring using your own platelet-rich plasma.',
        image: 'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'Laser Skin Resurfacing',
        description: 'Advanced fractional laser technology to diminish sun damage, age spots, and smooth skin texture.',
        image: 'https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'Chemical Peels',
        description: 'Medical-grade peels tailored to your skin type to exfoliate, brighten, and reveal fresh, youthful skin.',
        image: 'https://images.pexels.com/photos/3985333/pexels-photo-3985333.jpeg?auto=compress&cs=tinysrgb&w=800'
      }
    ]
  },
  {
    category: 'Body Sculpting & Contouring',
    treatments: [
      {
        name: 'CoolSculpting',
        description: 'Non-surgical fat reduction using controlled cooling to eliminate stubborn fat cells permanently.',
        image: 'https://images.pexels.com/photos/4474052/pexels-photo-4474052.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'RF Body Tightening',
        description: 'Radiofrequency technology to tighten loose skin and improve body contours without surgery.',
        image: 'https://images.pexels.com/photos/6663334/pexels-photo-6663334.jpeg?auto=compress&cs=tinysrgb&w=800'
      }
    ]
  },
  {
    category: 'Injectables & Fillers',
    treatments: [
      {
        name: 'Neuromodulators',
        description: 'FDA-approved injections to smooth wrinkles and prevent new lines from forming with natural-looking results.',
        image: 'https://images.pexels.com/photos/3985319/pexels-photo-3985319.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'Dermal Fillers',
        description: 'Hyaluronic acid fillers to restore volume, enhance facial contours, and soften deep lines.',
        image: 'https://images.pexels.com/photos/5069433/pexels-photo-5069433.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      {
        name: 'Lip Enhancement',
        description: 'Subtle, natural-looking lip augmentation to add volume and define shape with expert precision.',
        image: 'https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg?auto=compress&cs=tinysrgb&w=800'
      }
    ]
  }
];

const faqs = [
  {
    question: 'Are your treatments safe?',
    answer: 'Absolutely. We only use FDA-approved devices and products. Our board-certified specialists follow strict safety protocols and conduct thorough consultations before any treatment.'
  },
  {
    question: 'Do you offer free consultations?',
    answer: 'Yes! We offer complimentary consultations where we assess your skin, discuss your goals, and recommend a personalized treatment plan with no obligation.'
  },
  {
    question: 'How long do results last?',
    answer: 'Results vary by treatment type and individual factors. During your consultation, we\'ll provide realistic timelines and maintenance recommendations for lasting results.'
  }
];

export default function TreatmentsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-100 to-sage-50">
      <section
        className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3757952/pexels-photo-3757952.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-stone-800/60" />
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
            Advanced Treatments for
            <span className="block font-serif italic text-rose-300 mt-2">Every Skin Goal</span>
          </h1>
        </div>
      </section>

      {treatmentCategories.map((category, categoryIndex) => (
        <section
          key={categoryIndex}
          className={`py-12 sm:py-20 ${categoryIndex % 2 === 0 ? 'bg-stone-50' : 'bg-gradient-to-r from-stone-100 to-sage-100'}`}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-800 mb-8 sm:mb-12 text-center">
              {category.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {category.treatments.map((treatment, treatmentIndex) => (
                <div
                  key={treatmentIndex}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div
                    className="h-48 sm:h-56 bg-cover bg-center"
                    style={{ backgroundImage: `url(${treatment.image})` }}
                  />
                  <div className="p-4 sm:p-6">
                    <h3 className="text-xl font-medium text-slate-800 mb-3">{treatment.name}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">{treatment.description}</p>
                    <button
                      onClick={() => window.open('/book', '_self')}
                      className="text-rose-600 text-sm font-medium hover:text-rose-700 transition-colors"
                    >
                      Book Now →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-12 sm:py-20 bg-stone-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-3xl">
          <h2 className="text-3xl font-light text-slate-800 mb-8 text-center">
            Frequently Asked <span className="font-serif italic text-rose-600">Questions</span>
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <h3 className="text-2xl font-light text-slate-800 mb-6">
            Not sure what's right for you?
          </h3>
          <a href="/book">
            <button className="px-8 sm:px-10 py-3 sm:py-4 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl touch-action-manipulation">
              Book a Free Consultation
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
