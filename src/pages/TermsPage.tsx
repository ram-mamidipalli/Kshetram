import { Link } from 'react-router-dom';
import { Scale, ArrowLeft, Mail } from 'lucide-react';

export function TermsPage() {
  return (
    <div className="pt-32 pb-24 animate-fade-in bg-[#FDFBF7] text-[#1A1918]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#710000] hover:underline"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Title Header */}
        <div className="space-y-4 border-b border-[#710000]/15 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#710000]/10 text-[#710000] text-xs font-bold font-heading uppercase tracking-widest">
            <Scale size={14} />
            <span>Legal Document</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading text-[#1A1918]">
            Terms of Use
          </h1>
          <p className="text-sm text-[#66615C]">
            Last updated: August 13, 2026
          </p>
        </div>

        {/* Important Pre-launch Feature Disclaimer Box */}
        <div className="p-6 rounded-2xl bg-[#710000]/5 border border-[#710000]/20 space-y-2">
          <h2 className="text-base font-bold font-heading text-[#710000]">Indicative Product & Feature Notice</h2>
          <p className="text-sm text-[#66615C] leading-relaxed">
            <strong>Features, services and launch timelines described on this website are indicative and may change as Kshetram develops.</strong> Kshetram is currently operating as a pre-launch venture. Waitlist signup does not guarantee immediate platform availability or specific service deliverables.
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-10 text-base text-[#66615C] leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Kshetram website (the "Site") or registering for our waitlist, you agree to comply with and be bound by these Terms of Use. If you do not agree with these terms, please do not access or submit information through this Site.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">2. Pre-Launch Nature & Product Information</h2>
            <p>
              The Site provides promotional and informational content regarding upcoming digital tools for sacred travel, temple discovery, and ritual participation. You acknowledge that:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Descriptions of upcoming features or offerings are conceptual previews.</li>
              <li>Kshetram reserves the right to modify, adapt, or discontinue planned offerings without prior notice.</li>
              <li>Waitlist registration establishes early communication interest only and does not constitute a binding legal contract or commercial transaction.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">3. Intellectual Property Rights</h2>
            <p>
              All content on this Site—including but not limited to the Kshetram name, lotus logo, branding marks, editorial typography, page layouts, and custom graphics—is the intellectual property of Kshetram and its founders. You may not copy, reproduce, distribute, or create derivative works without explicit written permission.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">4. User Conduct & Submissions</h2>
            <p>
              When submitting forms on our Site, you agree to provide accurate, truthful contact information. You agree not to submit malicious scripts, automated bot registrations, or false identity records.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">5. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, Kshetram and its founders shall not be liable for any indirect, incidental, consequential, or punitive damages arising from your access to, or inability to access, this Site or waitlist communications.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">6. Governing Law</h2>
            <p>
              These Terms of Use shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3 border-t border-[#710000]/15 pt-8">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">7. Contact Information</h2>
            <p>
              If you have any questions regarding these Terms of Use, please reach out to:
            </p>
            <div className="inline-flex items-center gap-3 p-4 rounded-xl bg-[#F5EFE6] border border-[#710000]/10 text-sm font-semibold text-[#710000]">
              <Mail size={18} />
              <a href="mailto:contact.kshetram@gmail.com" className="hover:underline">contact.kshetram@gmail.com</a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
