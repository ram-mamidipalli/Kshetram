export const Vision: React.FC = () => {
  return (
    <section id="vision" className="py-28 sm:py-36 px-6 sm:px-8 bg-[#FDFBF7] relative">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Label (Refined Traditional Organic Style) */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 bg-[#710000]/30"></span>
          <span className="text-xs font-bold font-heading text-[#710000] tracking-[0.3em] uppercase">
            OUR VISION
          </span>
          <span className="h-[1px] w-8 bg-[#710000]/30"></span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-heading text-[#1A1918] tracking-tight leading-[1.18] max-w-3xl mx-auto">
          Making spirituality more accessible, meaningful and <span className="text-[#710000]">beautifully simple.</span>
        </h2>

        {/* Paragraph */}
        <p className="text-lg sm:text-xl text-[#66615C] font-normal leading-relaxed max-w-2xl mx-auto pt-2">
          We believe technology can help preserve traditions, discover sacred places and make spiritual experiences easier to access without taking away what makes them meaningful.
        </p>
      </div>
    </section>
  );
};
