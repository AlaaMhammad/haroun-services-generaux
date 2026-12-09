import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="text-2xl font-bold">
              <span className={`transition-colors ${
                isScrolled ? 'text-[#1A1A1A]' : 'text-white'
              }`}>
                HAROUN SERVICES
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`font-light transition-colors ${
                isScrolled
                  ? 'text-[#666666] hover:text-[#1A1A1A]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              الرئيسية
            </Link>
            <Link
              to="/blog"
              className={`font-light transition-colors ${
                isScrolled
                  ? 'text-[#666666] hover:text-[#1A1A1A]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              المدونة
            </Link>
            <Link
              to="/contact"
              className={`font-light transition-colors ${
                isScrolled
                  ? 'text-[#666666] hover:text-[#1A1A1A]'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              تواصل معنا
            </Link>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-light transition-colors ${
                isScrolled
                  ? 'text-[#C9A860] hover:text-[#B8975A]'
                  : 'text-[#C9A860] hover:text-white'
              }`}
            >
              Hoska Dev
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/app"
              className={`px-8 py-3 rounded-full font-medium transition-all ${
                isScrolled
                  ? 'bg-[#C9A860] text-white hover:bg-[#B8975A]'
                  : 'bg-white text-[#1A1A1A] hover:bg-[#F2F2F2]'
              }`}
            >
              ابدأ الآن
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden transition-colors ${
              isScrolled ? 'text-[#1A1A1A]' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-black/10">
            <div className="flex flex-col gap-6">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-light transition-colors ${
                  isScrolled
                    ? 'text-[#666666] hover:text-[#1A1A1A]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                الرئيسية
              </Link>
              <Link
                to="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-light transition-colors ${
                  isScrolled
                    ? 'text-[#666666] hover:text-[#1A1A1A]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                المدونة
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-light transition-colors ${
                  isScrolled
                    ? 'text-[#666666] hover:text-[#1A1A1A]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                تواصل معنا
              </Link>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`font-light transition-colors ${
                  isScrolled
                    ? 'text-[#C9A860] hover:text-[#B8975A]'
                    : 'text-[#C9A860] hover:text-white'
                }`}
              >
                Hoska Dev
              </a>
              <Link
                to="/app"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-[#C9A860] text-white px-8 py-3 rounded-full font-medium hover:bg-[#B8975A] transition-all text-center"
              >
                ابدأ الآن
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}