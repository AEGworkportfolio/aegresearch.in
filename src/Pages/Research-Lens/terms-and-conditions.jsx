import React from 'react';
import Header from '../../Components/common/Navigation';
import Footer from '../../Components/common/NewFooter';
import SEO from '../../Components/common/SEO';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans">
      <SEO
        title="Terms & Conditions | Research Lens - AEG Group"
        description="Terms & Conditions for Research Lens, an initiative of AEG Group. Covers services, academic integrity, publication disclaimers, payments, confidentiality, and governing law."
        canonicalPath="/terms-and-conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' }
        ]}
      />

      {/* Global Navigation Header */}
      <Header />

      {/* Main Document Content */}
      <main className="flex-1 pt-36 sm:pt-44 pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          
          {/* Main Title */}
          <h1
            className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight font-serif mb-2"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          >
            Terms and Conditions
          </h1>

          {/* Last Updated */}
          <p className="text-sm text-gray-500 mb-6 font-normal">
            Last Updated: 19 November 2026
          </p>

          {/* Welcome / Preamble */}
          <p className="text-base sm:text-[17px] text-gray-800 leading-relaxed mb-10">
            Welcome to Research Lens, an initiative of AEG Group. By accessing our website or using our services, you agree to the following Terms &amp; Conditions. Please review them carefully before using our services.
          </p>

          {/* Section 1 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              1. Acceptance of Terms
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              By using our website and services, you agree to comply with these terms. Research Lens reserves the right to update them when necessary.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Continued use of our platform constitutes agreement to any subsequent revisions.</li>
              <li>Please check this page periodically for updates.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              2. Our Services
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              Research Lens provides research paper assistance, thesis guidance, journal publication support, technical research consultancy, data analysis, conferences, workshops, and academic development services.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Doctoral and Master&apos;s thesis and dissertation guidance.</li>
              <li>Research proposal and synopsis preparation.</li>
              <li>Manuscript editing, proofreading, and citation structuring.</li>
              <li>Statistical data analysis and modeling support.</li>
              <li>Academic publication guidance aligned with international university standards.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              3. Academic Integrity
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              We promote ethical research practices. Clients are responsible for the originality, accuracy, and authenticity of their research materials. Plagiarism, fabricated data, and academic misconduct are strictly discouraged.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Clients must provide authentic and verified research datasets.</li>
              <li>All guidance is intended to assist authors in learning and adhering to scholarly standards.</li>
              <li>Any form of academic dishonesty or unethical submission is prohibited.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              4. Publication Disclaimer
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              Research Lens provides manuscript preparation and publication guidance but does not guarantee journal acceptance, indexing, or publication timelines. Final decisions are made by the respective publishers and editorial boards.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Journal acceptance depends entirely on independent peer review and editorial discretion.</li>
              <li>Indexing in databases (such as Scopus, SCI, or IEEE) is governed solely by the respective indexing agencies.</li>
              <li>Publication timeframes are determined by the respective journals and publishers.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              5. Payments and Refunds
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              Service charges depend on project requirements and are communicated before work begins. Refunds and cancellations are subject to the agreed service terms, completed work, and applicable laws.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Fees are communicated and confirmed prior to project commencement.</li>
              <li>Refund assessments take into account the milestone stages completed and specialist time invested.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              6. Revisions and Project Changes
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              Revisions are provided according to the agreed project scope. Additional requirements or major modifications may involve extra charges.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Constructive revisions within original project objectives are carried out as agreed.</li>
              <li>Substantial modifications in topic, experimental data, or methodology after milestone approval will be treated as additional scope.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              7. Confidentiality and Privacy
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              We respect the confidentiality of client information and research documents. Personal information is handled in accordance with applicable data protection laws and our Privacy Policy.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Client drafts, raw data, and research hypotheses are treated with strict confidentiality.</li>
              <li>Personal and contact details are safeguarded and never sold or shared with external parties.</li>
            </ul>
          </section>

          {/* Section 8 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              8. Intellectual Property
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              All website content, logos, and designs belong to Research Lens or their respective owners. Ownership and permitted use of client deliverables are governed by the applicable service agreement.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Website text, branding, and layout are the intellectual property of Research Lens / AEG Group.</li>
              <li>Deliverable ownership and usage rights are defined under the individual project agreement.</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              9. Limitation of Liability
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              Research Lens is not responsible for decisions made by journals, universities, publishers, or third-party platforms. Liability is limited to the extent permitted by applicable law.
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base text-gray-700 leading-relaxed">
              <li>Institutional examination, viva evaluations, and supervisor approvals remain the client&apos;s responsibility.</li>
              <li>Liability of Research Lens is restricted to the maximum extent permitted under applicable law.</li>
            </ul>
          </section>

          {/* Section 10 */}
          <section className="mb-8">
            <h2
              className="text-2xl sm:text-[26px] font-bold text-gray-900 font-serif mb-3"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              10. Governing Law
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-3">
              These Terms &amp; Conditions are governed by the laws of India. Disputes will be subject to the jurisdiction of competent courts in Bhopal, Madhya Pradesh, subject to applicable law.
            </p>
          </section>

        </div>
      </main>

      {/* Global Navigation Footer */}
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
