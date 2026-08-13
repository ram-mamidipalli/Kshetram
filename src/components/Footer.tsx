import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {

  return (
    <footer className="bg-[#FDFBF7] text-[#1A1918] py-16 px-6 sm:px-8 border-t border-[#710000]/10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Top Footer Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left: Brand & Tagline */}
          <div className="space-y-2">
            <a href="#" className="flex items-center gap-3 text-2xl font-bold font-heading text-[#1A1918]">
              <img
                src="/assets/lotus-photoroom.png"
                alt="Kshetram Lotus Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-[#710000]">Kshetram</span>
            </a>
            <p className="text-sm text-[#66615C] font-normal">
              A modern way to experience spirituality.
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#66615C]">
            <Link to="/about" className="hover:text-[#710000] transition-colors">
              About & Vision
            </Link>
            <Link to="/contact" className="hover:text-[#710000] transition-colors">
              Contact
            </Link>
            <Link to="/privacy" className="hover:text-[#710000] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#710000] transition-colors">
              Terms of Use
            </Link>
            <a
              href="https://www.instagram.com/kshetram.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#710000] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-8 border-t border-[#1A1918]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#66615C]">
          <p>© 2026 Kshetram. All rights reserved.</p>
          <p className="text-xs text-[#66615C]/80">
            A modern way to experience spirituality.
          </p>
        </div>
      </div>
    </footer>
  );
};
