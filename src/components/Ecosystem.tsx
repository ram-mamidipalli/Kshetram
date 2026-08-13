import { Compass, Sparkles, Map } from 'lucide-react';

export const Ecosystem: React.FC = () => {
  const cards = [
    {
      number: '01',
      title: 'Discover',
      description: 'Explore temples, sacred places and spiritual experiences across India.',
      icon: Compass,
    },
    {
      number: '02',
      title: 'Experience',
      description: 'Discover rituals, pujas, traditions and meaningful ways to connect with your faith.',
      icon: Sparkles,
    },
    {
      number: '03',
      title: 'Journey',
      description: 'Plan spiritual journeys and pilgrimages with everything you need in one place.',
      icon: Map,
    },
  ];

  return (
    <section className="py-24 sm:py-32 px-6 sm:px-8 bg-[#FDFBF7]">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-[#1A1918] tracking-tight">
            A new way to experience <span className="text-[#710000]">the sacred.</span>
          </h2>
        </div>

        {/* 3 Minimal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.number}
                className="group bg-[#F5EFE6]/50 hover:bg-[#F5EFE6] border border-[#710000]/10 rounded-2xl p-8 sm:p-10 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-xs font-bold font-heading text-[#710000] tracking-widest uppercase">
                      CARD {card.number}
                    </span>
                    <div className="w-12 h-12 rounded-full bg-[#710000]/5 flex items-center justify-center text-[#710000] group-hover:bg-[#710000] group-hover:text-white transition-colors duration-300">
                      <IconComponent size={22} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-2xl font-bold font-heading text-[#1A1918] mb-3 group-hover:text-[#710000] transition-colors">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-[#66615C] text-base font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Subtle Accent Line */}
                <div className="w-8 h-[2px] bg-[#710000]/20 mt-8 group-hover:w-full group-hover:bg-[#710000] transition-all duration-500"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
