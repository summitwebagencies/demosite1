import { useNavigate } from 'react-router-dom';

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-mint-50 via-rose-50 to-peach-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-slate-800 mb-6">
            Let's Begin Your
            <span className="block font-serif italic text-rose-600 mt-2">Skin Journey</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-10 leading-relaxed">
            Schedule your complimentary consultation and discover how we can help you achieve your aesthetic goals.
          </p>
          <button
            onClick={() => navigate('/book')}
            className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 bg-rose-500 hover:bg-rose-600 text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 touch-action-manipulation"
          >
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
