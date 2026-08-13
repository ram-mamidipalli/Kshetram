import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, ArrowLeft } from 'lucide-react';

export function PrivacyPage() {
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
            <ShieldCheck size={14} />
            <span>Legal Document</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading text-[#1A1918]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#66615C]">
            Last updated: August 13, 2026
          </p>
        </div>

        {/* Pre-launch Legal Identity Clarification */}
        <div className="p-6 rounded-2xl bg-[#F5EFE6] border border-[#710000]/15 space-y-2">
          <h2 className="text-base font-bold font-heading text-[#710000]">Pre-Launch Notice</h2>
          <p className="text-sm text-[#66615C] leading-relaxed">
            <strong>Kshetram</strong> is currently an independent pre-launch venture and brand operated by its founders. This Privacy Policy governs your use of our landing page, waitlist signup, and early communications.
          </p>
        </div>

        {/* Main Privacy Policy Sections */}
        <div className="space-y-10 text-base text-[#66615C] leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">1. Information We Collect</h2>
            <p>
              When you visit our website or interact with our waitlist, we may collect the following categories of information:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Contact Information:</strong> Your full name, email address, and optional phone number provided when signing up for the Kshetram waitlist.</li>
              <li><strong>Usage & Technical Data:</strong> Standard browser type, IP address, device specifications, and referrer headers automatically provided by your web browser when visiting our pages.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">2. How We Use Your Information</h2>
            <p>
              We collect and process your personal data exclusively for legitimate pre-launch communication purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To manage your waitlist position and send early access invitations.</li>
              <li>To notify you of important updates regarding Kshetram’s features, launch dates, and spiritual travel tools.</li>
              <li>To respond to your direct support or partnership inquiries.</li>
              <li>To prevent fraudulent submissions or unauthorized abuse of our waitlist forms.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">3. Data Storage & Protection</h2>
            <p>
              Your information is stored in secure, encrypted cloud databases. We maintain reasonable technical and organizational safeguards to prevent unauthorized access, disclosure, or loss of your personal details.
            </p>
            <p>
              <strong>Zero Selling Policy:</strong> We do not sell, rent, trade, or monetize your personal information to third-party advertisers or brokers.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">4. Sharing with Third-Party Infrastructure</h2>
            <p>
              We may share your data strictly with trusted service providers who assist us in operating our pre-launch web application (such as cloud hosting, transactional email delivery, and form database infrastructure). These providers operate under confidentiality obligations and are prohibited from using your data for independent marketing.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">5. Cookies & Analytics</h2>
            <p>
              Our landing page uses minimal essential cookies and session storage necessary to remember your waitlist submission state and basic preference settings. We do not employ intrusive cross-site tracking cookies.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">6. Your Rights & Data Deletion</h2>
            <p>
              You maintain full control over your data. At any time, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request a copy of the personal information we hold about you.</li>
              <li>Request correction of inaccurate contact details.</li>
              <li>Request complete deletion of your name, email, and phone number from our waitlist systems.</li>
            </ul>
            <p>
              To exercise any of these rights, please email us at <a href="mailto:contact.kshetram@gmail.com" className="text-[#710000] font-bold underline">contact.kshetram@gmail.com</a>.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">7. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically as Kshetram evolves from pre-launch to platform release. Any changes will be posted on this page with an updated revision date.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3 border-t border-[#710000]/15 pt-8">
            <h2 className="text-2xl font-bold font-heading text-[#1A1918]">8. Contact Us</h2>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or your data, please contact the founders at:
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
