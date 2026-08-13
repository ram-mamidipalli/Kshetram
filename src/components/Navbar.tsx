import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJoinWaitlist = () => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const element = document.getElementById('waitlist');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#waitlist');
    }
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 max-w-6xl mx-auto">
      <div
        className={`transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between border ${
          scrolled
            ? 'bg-[#FDFBF7]/90 backdrop-blur-xl border-[#710000]/20 shadow-xl'
            : 'bg-[#FDFBF7]/80 backdrop-blur-md border-[#710000]/15 shadow-md'
        }`}
      >
        {/* Brand Logo with transparent lotus icon */}
        <Link
          to="/"
          className="group flex items-center gap-3 text-2xl font-bold font-heading tracking-tight text-[#1A1918]"
        >
          <img
            src="/assets/lotus-photoroom.png"
            alt="Kshetram Lotus Logo"
            className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <span className="tracking-wide text-[#710000]">Kshetram</span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-[#66615C]">
          <Link
            to="/about"
            className="hover:text-[#710000] transition-colors cursor-pointer"
          >
            About & Vision
          </Link>
          <Link
            to="/contact"
            className="hover:text-[#710000] transition-colors cursor-pointer"
          >
            Contact
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={handleJoinWaitlist}
            className="bg-[#710000] hover:bg-[#580000] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-sm hover:shadow cursor-pointer"
          >
            Join Waitlist
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#1A1918] p-2 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-[#FDFBF7]/95 backdrop-blur-xl border border-[#710000]/20 rounded-3xl p-6 animate-fade-in shadow-2xl">
          <div className="flex flex-col space-y-4 text-base font-medium text-[#1A1918]">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left py-2 hover:text-[#710000] transition-colors"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left py-2 hover:text-[#710000] transition-colors"
            >
              About & Vision
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-left py-2 hover:text-[#710000] transition-colors"
            >
              Contact
            </Link>
            <button
              onClick={handleJoinWaitlist}
              className="w-full text-center bg-[#710000] text-white py-3.5 rounded-full text-sm font-medium mt-2 shadow-md cursor-pointer"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
