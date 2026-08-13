import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Sparkles, Map } from 'lucide-react';
import { KolamDivider } from '../components/KolamDivider';

export function AboutPage() {
  return (
    <div className="pt-32 pb-20 animate-fade-in bg-[#FDFBF7]">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8">
        <div className="flex justify-center">
          <img
            src="/assets/lotus-photoroom.png"
            alt="Kshetram Lotus Logo"
            className="w-16 h-16 object-contain"
          />
        </div>

        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 bg-[#710000]/30"></span>
          <span className="text-xs font-bold font-heading text-[#710000] tracking-[0.3em] uppercase">
            OUR STORY & VISION
          </span>
          <span className="h-[1px] w-8 bg-[#710000]/30"></span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-heading text-[#1A1918] tracking-tight leading-[1.12]">
          Reimagining how the world connects with <span className="text-[#710000]">the sacred.</span>
        </h1>

        <p className="text-xl sm:text-2xl text-[#66615C] font-serif italic max-w-3xl mx-auto leading-relaxed pt-2">
          "India has thousands of years of spiritual heritage. Technology has changed how we travel, communicate and discover the world. We believe it can also change how we experience the sacred."
        </p>
      </section>

      {/* Main Illustration */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8 my-12">
        <img
          src="/assets/temple-photoroom.png"
          alt="Kshetram Sacred Temple Architecture"
          className="w-full h-auto max-h-[600px] sm:max-h-[720px] object-contain mx-auto filter drop-shadow-xl scale-105"
        />
      </div>

      <KolamDivider />

      {/* Deep Story Content */}
      <section className="max-w-3xl mx-auto px-6 sm:px-8 py-20 space-y-12">
        <div className="space-y-6 text-lg text-[#66615C] leading-relaxed font-normal">
          <h2 className="text-3xl font-bold font-heading text-[#1A1918]">
            Why We Are Building Kshetram
          </h2>
          <p>
            For centuries, millions of seekers have journeyed across India to discover temples, perform ancient rituals, and seek spiritual peace. Yet, navigating pilgrimage routes, understanding sacred traditions, and accessing authentic experiences in today's fast-paced digital era remains disjointed and unnecessarily complex.
          </p>
          <p>
            Kshetram is currently a pre-launch venture and brand operated by its founders — a passionate team of technology builders, cultural preservationists, and spiritual seekers. We believe technology should not replace sanctity; rather, it should preserve it, make it discoverable, and bring it closer to how people live today.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-2xl bg-[#F5EFE6]/60 border border-[#710000]/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#710000]/10 text-[#710000] flex items-center justify-center">
              <Compass size={20} />
            </div>
            <h3 className="text-xl font-bold font-heading text-[#1A1918]">Discover</h3>
            <p className="text-sm text-[#66615C]">
              Discover sacred temples, hidden spiritual sanctuaries, and historical heritage across India.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F5EFE6]/60 border border-[#710000]/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#710000]/10 text-[#710000] flex items-center justify-center">
              <Sparkles size={20} />
            </div>
            <h3 className="text-xl font-bold font-heading text-[#1A1918]">Experience</h3>
            <p className="text-sm text-[#66615C]">
              Participate in authentic pujas, rituals, and traditional offerings with complete transparency and reverence.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F5EFE6]/60 border border-[#710000]/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#710000]/10 text-[#710000] flex items-center justify-center">
              <Map size={20} />
            </div>
            <h3 className="text-xl font-bold font-heading text-[#1A1918]">Journey</h3>
            <p className="text-sm text-[#66615C]">
              Plan sacred travel itineraries with seamless logistics, stays, and guided spiritual journeys.
            </p>
          </div>
        </div>

        {/* Ganesha Illustration */}
        <div className="pt-6 flex justify-center">
          <img
            src="/assets/ganesha-photoroom.png"
            alt="Lord Ganesha Sacred Icon"
            className="w-full max-w-xl h-auto max-h-[480px] sm:max-h-[560px] object-contain mx-auto filter drop-shadow-md scale-105"
          />
        </div>

        {/* CTA Card */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#710000] text-white text-center space-y-6 shadow-xl">
          <h3 className="text-3xl font-bold font-heading">Be among the first to experience Kshetram.</h3>
          <p className="text-white/80 max-w-lg mx-auto text-base">
            We are building something meaningful for millions who carry a deep connection to something greater.
          </p>
          <div>
            <Link
              to="/#waitlist"
              className="inline-flex items-center gap-2 bg-white text-[#710000] hover:bg-[#FDFBF7] px-8 py-3.5 rounded-full font-bold font-heading transition-all shadow-md"
            >
              <span>Join the Waitlist</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
