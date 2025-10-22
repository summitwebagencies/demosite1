import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    scrollToTop();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" onClick={scrollToTop} className="text-xl sm:text-2xl font-light tracking-wide">
            <span className={`transition-colors duration-300 ${
              isScrolled ? 'text-slate-800' : 'text-slate-800'
            }`}>
              Radiant <span className="font-serif italic text-rose-500">Med Spa</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-4 lg:gap-8">
            <button
              onClick={() => handleNavigation('/')}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-800'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavigation('/about')}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-800'
              }`}
            >
              About
            </button>
            <button
              onClick={() => handleNavigation('/treatments')}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-800'
              }`}
            >
              Treatments
            </button>
            <button
              onClick={() => handleNavigation('/gallery')}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-800'
              }`}
            >
              Gallery
            </button>
            <button
              onClick={() => handleNavigation('/contact')}
              className={`text-sm font-medium transition-colors hover:text-rose-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-800'
              }`}
            >
              Contact
            </button>
            <a
              href="tel:+15551234567"
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-rose-500 ${
                isScrolled ? 'text-slate-700' : 'text-slate-800'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">(555) 123-4567</span>
            </a>
            <button
              onClick={() => handleNavigation('/book')}
              className="px-4 lg:px-6 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-sm font-medium rounded-full transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Book Consultation
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
