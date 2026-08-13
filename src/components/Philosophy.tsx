export const Philosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-28 sm:py-36 px-6 sm:px-8 bg-[#FDFBF7] relative">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        {/* Label (Refined Traditional Organic Style) */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 bg-[#710000]/30"></span>
          <span className="text-xs font-bold font-heading text-[#710000] tracking-[0.3em] uppercase">
            WHY KSHETRAM
          </span>
          <span className="h-[1px] w-8 bg-[#710000]/30"></span>
        </div>

        {/* Large Statement */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-heading text-[#1A1918] leading-[1.18] tracking-tight">
          India has always been a land of sacred places. <br className="hidden sm:inline" />
          <span className="text-[#710000]">We’re building a better way to experience them.</span>
        </h2>

        {/* Short Paragraph */}
        <p className="text-lg sm:text-xl text-[#66615C] font-normal leading-relaxed max-w-2xl mx-auto pt-2">
          From discovering sacred places to experiencing rituals and planning spiritual journeys, Kshetram brings the spiritual side of India closer to the way people live today.
        </p>

        {/* Sacred Ganesha Illustration (Enlarged for prominent spiritual presence) */}
        <div className="-mt-4 sm:-mt-8 w-full flex justify-center">
          <img
            src="/assets/ganesha-photoroom.png"
            alt="Sacred Lord Ganesha"
            className="w-full max-w-2xl h-auto max-h-[460px] sm:max-h-[580px] object-contain mx-auto filter drop-shadow-md opacity-95 hover:opacity-100 transition-opacity scale-105 sm:scale-110"
          />
        </div>
      </div>
    </section>
  );
};
