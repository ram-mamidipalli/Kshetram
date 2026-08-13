import React, { useState } from 'react';
import { Mail, ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';

export function ContactPage() {
  const [category, setCategory] = useState('General Enquiries');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const categories = [
    'General Enquiries',
    'Partnerships',
    'Temple / Organization Partnerships',
    'Media Enquiries',
    'Investor Enquiries',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    // Direct email mailto redirection
    const mailtoUrl = `mailto:contact.kshetram@gmail.com?subject=${encodeURIComponent(
      `[${category}] Message from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCategory: ${category}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoUrl;
  };

  return (
    <div className="pt-32 pb-24 animate-fade-in bg-[#FDFBF7] text-[#1A1918]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Title Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="flex justify-center mb-2">
            <img
              src="/assets/lotus-photoroom.png"
              alt="Kshetram Lotus Emblem"
              className="w-14 h-14 object-contain"
            />
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-heading text-[#1A1918]">
            Get in <span className="text-[#710000]">Touch.</span>
          </h1>
          <p className="text-lg text-[#66615C]">
            Whether you are a devotee, a temple trustee, a prospective partner, or simply curious about Kshetram, we’d love to connect.
          </p>
        </div>

        {/* Direct Email Card */}
        <div className="max-w-xl mx-auto p-6 rounded-2xl bg-[#F5EFE6] border border-[#710000]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#710000]">Official Email Contact</p>
            <p className="text-lg font-bold font-heading text-[#1A1918]">contact.kshetram@gmail.com</p>
          </div>
          <a
            href="mailto:contact.kshetram@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#710000] hover:bg-[#580000] text-white px-6 py-3 rounded-full text-sm font-bold font-heading transition-all shadow-md flex items-center gap-2"
          >
            <Mail size={16} />
            <span>Email Us</span>
          </a>
        </div>

        {/* Stay Connected with WhatsApp Community Card */}
        <div className="max-w-xl mx-auto p-8 rounded-3xl bg-[#25D366]/10 border border-[#25D366]/30 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
            <MessageSquare size={24} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-heading text-[#1A1918]">Stay Connected</h3>
            <p className="text-sm text-[#66615C] max-w-md mx-auto">
              Join the official Kshetram WhatsApp Community to stay connected with fellow devotees and receive early updates.
            </p>
          </div>
          <div>
            <a
              href="https://chat.whatsapp.com/DIxxq5WceYH3zVFDmzUpX6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-7 py-3.5 rounded-full font-bold font-heading text-sm transition-all shadow-md"
            >
              <span>Join WhatsApp Community</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Contact Form Container (Direct Email Redirection) */}
        <div className="max-w-xl mx-auto p-8 sm:p-10 rounded-3xl bg-white border border-[#710000]/15 shadow-xl space-y-6">
          <div className="space-y-1 border-b border-[#710000]/10 pb-4">
            <h3 className="text-2xl font-bold font-heading text-[#1A1918]">Send a Direct Email Message</h3>
            <p className="text-xs text-[#66615C]">
              Filling this form will open your default email app with your message addressed to <span className="font-semibold text-[#710000]">contact.kshetram@gmail.com</span>.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Category Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#710000] mb-2">
                Enquiry Type
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#710000]/20 text-[#1A1918] font-medium focus:outline-none focus:ring-2 focus:ring-[#710000]"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#1A1918] mb-1.5 ml-1">
                Your Name <span className="text-[#710000]">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1A1918]/15 text-[#1A1918] placeholder-[#66615C]/50 focus:outline-none focus:ring-2 focus:ring-[#710000]"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-[#1A1918] mb-1.5 ml-1">
                Email Address <span className="text-[#66615C]/60 font-normal">(optional)</span>
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1A1918]/15 text-[#1A1918] placeholder-[#66615C]/50 focus:outline-none focus:ring-2 focus:ring-[#710000]"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-[#1A1918] mb-1.5 ml-1">
                Message <span className="text-[#710000]">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="How can we collaborate or assist you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#FDFBF7] border border-[#1A1918]/15 text-[#1A1918] placeholder-[#66615C]/50 focus:outline-none focus:ring-2 focus:ring-[#710000]"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#710000] text-white hover:bg-[#580000] font-bold font-heading py-4 rounded-xl text-base transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Open Email to Send</span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
