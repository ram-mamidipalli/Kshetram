import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {

  const scrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center pt-32 pb-16 px-6 sm:px-8 text-center overflow-hidden bg-[#FDFBF7]">
      <div className="relative max-w-5xl mx-auto space-y-8 animate-fade-in z-10">
        {/* Sacred Lotus Emblem Badge */}
        <div className="flex justify-center">
          <div className="w-14 h-14 p-1">
            <img
              src="/assets/lotus-photoroom.png"
              alt="Sacred Lotus"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Main Welcoming Headline */}
        <div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold font-heading text-[#1A1918] tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Welcome to <span className="text-[#710000]">Kshetram.</span>
          </h1>
        </div>

        {/* Temple Image (Shifted upward to sit snugly under headline) */}
        <div className="w-full -mt-12 sm:-mt-20 md:-mt-24">
          <img
            src="/assets/temple-photoroom.png"
            alt="Welcome to Kshetram Sacred Temple Architecture"
            className="w-full h-auto max-h-[580px] sm:max-h-[700px] md:max-h-[820px] object-contain mx-auto filter drop-shadow-xl scale-105 sm:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Supporting Text */}
        <p className="text-lg sm:text-xl md:text-2xl text-[#66615C] font-normal max-w-2xl mx-auto leading-relaxed -mt-2">
          Kshetram is building a modern way to experience India’s temples, traditions, rituals and spiritual journeys, all in one place.
        </p>

        {/* Primary CTA Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToWaitlist}
            className="group bg-[#710000] hover:bg-[#580000] text-white px-9 py-4 rounded-full text-base font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-3 cursor-pointer"
          >
            <span>Join the Waitlist</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};
