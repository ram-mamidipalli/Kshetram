import React, { useEffect, useRef, useState } from 'react';

export const VishnuGrandFinale: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#1A1918] py-20 sm:py-32 w-full overflow-hidden text-center text-white"
    >
      {/* Top Lotus & Sacred Caption */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-6 relative z-10 mb-12">
        <div className="flex justify-center">
          <img
            src="/assets/lotus-photoroom.png"
            alt="Sacred Lotus"
            className="w-14 h-14 object-contain filter drop-shadow-md"
          />
        </div>

        <h3 className="text-3xl sm:text-5xl font-bold font-heading text-[#FDFBF7] tracking-tight">
          Preserving Sacred Heritage for Generations.
        </h3>
      </div>

      {/* Full Screen Width Lord Vishnu Artwork (Fully Mobile Responsive) */}
      <div className="relative w-full overflow-hidden flex items-center justify-center min-h-[340px] sm:min-h-[500px]">
        {/* Ambient Blur Background for Mobile Aspect Ratio Fill */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-xl scale-125 pointer-events-none"
          style={{ backgroundImage: "url('/assets/vishnu.jpeg')" }}
        ></div>

        <img
          src="/assets/vishnu.jpeg"
          alt="Lord Vishnu Sacred Artwork"
          className={`relative z-10 w-full h-auto max-h-[75vh] sm:h-[80vh] md:h-[90vh] object-contain sm:object-cover mx-auto transform transition-transform duration-1000 ease-out ${
            isVisible ? 'scale-105 sm:scale-108 brightness-105' : 'scale-100 brightness-95'
          }`}
        />
        
        {/* Soft edge-to-edge top and bottom fade overlays */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-[#1A1918] via-transparent to-[#1A1918] pointer-events-none"></div>
      </div>

      {/* Bottom Tagline */}
      <div className="relative z-10 pt-12 max-w-4xl mx-auto px-6">
        <p className="text-xs sm:text-sm text-[#C5A059] font-heading tracking-[0.3em] uppercase">
          — KSHETRAM • A MODERN WAY TO EXPERIENCE SPIRITUALITY —
        </p>
      </div>
    </section>
  );
};
