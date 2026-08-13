import { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { saveWaitlistEntry } from '../lib/supabase';

export const Waitlist: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Form Validation
    if (!name.trim()) {
      setErrorMessage('Please enter your name.');
      setStatus('error');
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      // Save data directly to Supabase project (Project: Kshetram, ID: kgbizjeuzdmmxwdrimqi)
      await saveWaitlistEntry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });

      // Trigger subtle celebration confetti
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#710000', '#FDFBF7', '#C5A059'],
      });

      setStatus('success');

      // Automatically open WhatsApp Community link
      setTimeout(() => {
        window.open('https://chat.whatsapp.com/DIxxq5WceYH3zVFDmzUpX6', '_blank');
      }, 1200);
    } catch (err) {
      console.error('Waitlist submission notice:', err);
      setErrorMessage('Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section id="waitlist" className="py-28 sm:py-36 px-6 sm:px-8 bg-[#710000] text-white relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/30"></div>
      </div>

      <div className="max-w-2xl mx-auto text-center space-y-8 relative z-10">
        {/* Lotus Emblem */}
        <div className="flex justify-center mb-2">
          <img
            src="/assets/lotus-photoroom.png"
            alt="Kshetram Lotus Emblem"
            className="w-16 h-16 object-contain"
          />
        </div>

        {/* Large Heading */}
        <h2 className="text-4xl sm:text-6xl font-bold font-heading text-white tracking-tight leading-[1.12]">
          Be among the first to <br />
          <span className="italic font-normal text-[#FDFBF7]">experience Kshetram.</span>
        </h2>

        {/* Supporting Text */}
        <p className="text-lg sm:text-xl text-white/80 font-normal leading-relaxed max-w-xl mx-auto">
          Join the waitlist and be the first to know when Kshetram opens its doors.
        </p>

        {/* Form or Success State */}
        <div className="pt-4 max-w-md mx-auto">
          {status === 'success' ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl text-center space-y-5 animate-fade-in shadow-2xl">
              <div className="w-16 h-16 bg-[#C5A059]/20 text-[#C5A059] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={36} />
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                You’re on the list.
              </h3>
              <p className="text-base text-white/90 font-medium">
                Welcome to Kshetram.
              </p>
              <p className="text-xs text-white/60 pt-1">
                We'll reach out to <span className="font-semibold text-white">{email}</span> as soon as early access opens.
              </p>
              
              {/* WhatsApp Community Direct Action Button */}
              <div className="pt-3">
                <a
                  href="https://chat.whatsapp.com/DIxxq5WceYH3zVFDmzUpX6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white hover:bg-[#20bd5a] font-bold font-heading py-3.5 px-6 rounded-2xl text-sm transition-all shadow-xl flex items-center justify-center gap-2"
                >
                  <span>Join Kshetram WhatsApp Community</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5 ml-1">
                  Name <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:bg-white/15 transition-all text-base"
                  required
                />
              </div>

              {/* Email Address Field */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5 ml-1">
                  Email address <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:bg-white/15 transition-all text-base"
                  required
                />
              </div>

              {/* Phone Number (Optional) */}
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-white/80 mb-1.5 ml-1">
                  Phone number <span className="text-white/40 font-normal">(optional)</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C5A059] focus:bg-white/15 transition-all text-base"
                />
              </div>

              {/* Error Message Display */}
              {status === 'error' && errorMessage && (
                <p className="text-xs text-rose-200 bg-rose-900/40 p-3 rounded-xl border border-rose-400/30">
                  {errorMessage}
                </p>
              )}

              {/* CTA Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full mt-2 bg-white text-[#710000] hover:bg-[#FDFBF7] font-bold font-heading py-4 rounded-2xl text-base transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Adding to waitlist...</span>
                  </>
                ) : (
                  <>
                    <span>Join the Waitlist</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Privacy Reassurance */}
          <p className="text-xs text-white/60 text-center mt-6">
            We’ll only use your details to keep you updated about Kshetram.
          </p>
        </div>
      </div>
    </section>
  );
};
