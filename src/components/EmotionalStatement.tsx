export const EmotionalStatement: React.FC = () => {
  return (
    <section className="relative py-28 sm:py-40 px-6 sm:px-8 bg-[#1A1918] text-white overflow-hidden">
      {/* Background Sacred Durga Atmosphere with glowing clear visibility */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/assets/durga.jpeg"
          alt="Sacred Goddess Durga Background"
          className="w-full h-full object-cover opacity-65 filter contrast-110 brightness-105 transition-opacity duration-700"
        />
        {/* Soft atmospheric gradient overlay ensuring high text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1918]/70 via-[#710000]/35 to-[#1A1918]/85"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center space-y-8 z-10">
        <div className="w-1.5 h-12 bg-[#C5A059] mx-auto rounded-full mb-6 shadow-lg"></div>

        {/* Large Headline */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-bold font-heading tracking-tight leading-[1.12] drop-shadow-md">
          Not just a destination. <br />
          <span className="text-[#C5A059] italic font-normal">A connection.</span>
        </h2>

        {/* Supporting Text */}
        <p className="text-lg sm:text-2xl text-white/95 font-normal leading-relaxed max-w-2xl mx-auto drop-shadow">
          Kshetram is being built for a generation that wants to stay connected to its roots while living in a modern world.
        </p>
      </div>
    </section>
  );
};
