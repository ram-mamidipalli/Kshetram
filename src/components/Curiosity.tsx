import React from 'react';

export const Curiosity: React.FC = () => {
  const items = ['Temples', 'Rituals', 'Journeys', 'Experiences'];

  return (
    <section className="py-24 sm:py-32 bg-[#F5EFE6]/60 border-y border-[#710000]/10 overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6 mb-16">
        <h2 className="text-3xl sm:text-5xl font-bold font-heading text-[#1A1918] tracking-tight">
          Kshetram is <span className="text-[#710000]">just beginning.</span>
        </h2>
        <p className="text-lg sm:text-xl text-[#66615C] max-w-2xl mx-auto leading-relaxed">
          We’re building something for millions of people who carry a connection to something greater.
        </p>
      </div>

      {/* Subtle Animated Text Ticker */}
      <div className="relative w-full py-6 bg-[#710000] text-white overflow-hidden">
        <div className="flex w-[200%] animate-ticker whitespace-nowrap">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-8 mx-4">
              {items.map((item, i) => (
                <React.Fragment key={i}>
                  <span className="text-xl sm:text-2xl font-bold font-heading uppercase tracking-widest text-white/90">
                    {item}
                  </span>
                  <span className="text-[#C5A059] text-xl font-serif">•</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
