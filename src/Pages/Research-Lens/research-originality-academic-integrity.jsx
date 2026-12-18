import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Search,
  FileCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  Lock,
  Cpu,
  FileText,
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const INTEGRITY_SERVICES = [
  {
    icon: ShieldCheck,
    title: 'Zero-Repository Turnitin Similarity Audit',
    description:
      'Instructor-level licensed Turnitin screening configured strictly with "No Repository" settings—ensuring your manuscript is never stored in public databases and preventing accidental self-plagiarism.',
    tag: 'Phase 1'
  },
  {
    icon: Cpu,
    title: 'AI Signature & Hallucination Scrubbing',
    description:
      'Eliminating synthetic markers flagged by Turnitin AI, GPTZero, and CopyLeaks through expert human rewriting, injecting nuanced academic reasoning and domain-specific terminology.',
    tag: 'Phase 1'
  },
  {
    icon: FileText,
    title: '100% Human Scholarly Re-Phrasing',
    description:
      'Subject-matter specialists rewrite flagged text from scratch—preserving mathematical formulations, technical precision, and original citations without using automated spinning tools.',
    tag: 'Phase 2'
  },
  {
    icon: Lock,
    title: 'Guaranteed Similarity Reduction (< 10%)',
    description:
      'We bring overall similarity below 10% (or your institution’s required threshold, e.g. <5%) with no single source exceeding 1%, ensuring effortless clearance before the academic dean.',
    tag: 'Phase 2'
  },
  {
    icon: FileCheck,
    title: 'Certified Turnitin Similarity PDF Dossier',
    description:
      'Receive an official, high-resolution Turnitin color-coded report confirming clean similarity percentage and verified originality ready for institutional thesis submission.',
    tag: 'Phase 3'
  },
  {
    icon: ShieldAlert,
    title: 'Publication Integrity & Ethics Review',
    description:
      'Screening for text recycling, dual publication flags, paraphrasing plagiarism, and attribution omissions before journal submission to IEEE, Springer, Elsevier, or MDPI.',
    tag: 'Phase 3'
  }
];

const INTEGRITY_STAGES = [
  {
    number: '01',
    icon: Search,
    stage: 'Non-Repository Diagnostic Scan',
    tagline: 'Deep Similarity Screening',
    points: [
      'Scanning document against billions of web pages, journals, and theses',
      'Generating an initial color-coded similarity map highlighting matched clusters',
      'Assessing AI detection likelihood across Turnitin AI and GPTZero detectors'
    ]
  },
  {
    number: '02',
    icon: FileText,
    stage: 'Subject-Matter Human Rewriting',
    tagline: 'Authentic Scholarly Voice',
    points: [
      'Pairing manuscript with a doctoral writer in your exact discipline',
      'Reconstructing sentence syntax, analytical arguments, and conceptual linkages',
      'Safeguarding scientific formulas, variables, and technical taxonomy'
    ]
  },
  {
    number: '03',
    icon: ShieldCheck,
    stage: 'Second-Pass Verification Scan',
    tagline: 'Rigorous Quality Gate',
    points: [
      'Re-scanning edited drafts through licensed Turnitin (No-Repository active)',
      'Verifying similarity drops below the mandated university threshold (<10%)',
      'Confirming 0% AI detection markers on commercial AI screening tools'
    ]
  },
  {
    number: '04',
    icon: FileCheck,
    stage: 'Official Report & Delivery',
    tagline: 'Submission Assurance',
    points: [
      'Delivering the revised clean Word document ready for institutional binding',
      'Providing official Turnitin similarity PDF report with digital timestamp',
      'Unlimited revisions guarantee should university examiners request adjustments'
    ]
  }
];

const INTEGRITY_APPROACH_PILLARS = [
  {
    step: '01',
    icon: Lock,
    badge: 'Step 01 • No-Repository Safe',
    title: 'Zero Risk of Accidental Self-Plagiarism',
    desc: 'Using free or unverified plagiarism checkers often saves your thesis into global databases—causing a 100% similarity score when your university scans it. We operate certified instructor accounts with permanent "No Repository" protection.',
    highlight: 'Guaranteed No Repository Database Storage'
  },
  {
    step: '02',
    icon: FileText,
    badge: 'Step 02 • 100% Human Expertise',
    title: 'No Automated Spinners or Bot Paraphrasers',
    desc: 'Automated spinning tools mangle technical terminology and insert bizarre synonyms. Our doctoral rewrites are 100% human-crafted, ensuring crisp scientific prose, logical cohesion, and exact mathematical accuracy.',
    highlight: 'Human Subject-Matter Specialists in STEM & Humanities'
  },
  {
    step: '03',
    icon: Cpu,
    badge: 'Step 03 • 0% AI Detection',
    title: 'Natural Academic Cadence & Logic',
    desc: 'AI detectors look for uniform perplexity and burstiness. Our human editors inject natural human variability, personal voice, and contextual citations that permanently resolve AI flags across Turnitin AI and GPTZero.',
    highlight: 'Guaranteed 0% AI Detection Without Distorting Concepts'
  },
  {
    step: '04',
    icon: ShieldCheck,
    badge: 'Step 04 • Single-Digit Similarity Guarantee',
    title: 'Sub-10% Similarity Score Guaranteed',
    desc: 'We do not stop at 15%. We reduce total similarity to under 10%—and ensure no single internet source accounts for more than 1%—surpassing UGC, IEEE, and European university guidelines.',
    highlight: 'Guaranteed <10% Overall Similarity Index'
  },
  {
    step: '05',
    icon: FileCheck,
    badge: 'Step 05 • Certified Verification Report',
    title: 'Official Turnitin PDF Documentation',
    desc: 'You receive the complete, official Turnitin digital receipt and color-coded PDF breakdown showing every matched source excluded, ready to submit alongside your final thesis defense dossier.',
    highlight: 'Official Color-Coded Turnitin PDF Verification Dossier'
  }
];

const INTEGRITY_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Manuscript Confidentially',
    desc: 'Upload your complete thesis, chapter, or research paper under a legally binding Non-Disclosure Agreement (NDA).'
  },
  {
    step: '02',
    title: 'Receive Initial Turnitin Scan',
    desc: 'Within 2 hours, receive an initial diagnostic report displaying your current similarity index and highlighted matched clusters.'
  },
  {
    step: '03',
    title: 'Human Scholarly Rewriting',
    desc: 'Our doctoral editors reconstruct flagged passages, re-phrase complex theories, and eradicate AI markers from your draft.'
  },
  {
    step: '04',
    title: 'Download Clean Doc & Final Report',
    desc: 'Download your finalized, publication-ready manuscript along with the certified sub-10% Turnitin verification report.'
  }
];

const ResearchOriginalityAcademicIntegrity = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('integrity-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Research Originality & Plagiarism Removal | Turnitin & AI Fixing"
        description="Eliminate plagiarism and AI detection markers from your PhD thesis. Research Lens offers certified Turnitin similarity reduction (<10%) with No Repository safety and 100% human scholarly rewriting."
        canonicalPath="/research-originality-academic-integrity-review"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Research Originality & Integrity', path: '/research-originality-academic-integrity-review' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH ACADEMIC SECURITY BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1769794370964-78412732f1cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Research Originality & Academic Integrity Review
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Safeguard your academic reputation. Reduce Turnitin similarity below 10% and eliminate AI detection markers through 100% human doctoral rewriting with strict No-Repository data protection.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Upload for Plagiarism Scan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Integrity Standards</span>
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: COMPREHENSIVE INTEGRITY SERVICES (6 CARDS)
            ======================================================== */}
        <section id="integrity-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-xs font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Academic Protection Capabilities</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Academic Integrity & Similarity Removal
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From pre-submission similarity diagnostics to domain-specific human rewriting and certified Turnitin verification reports, we ensure your thesis is cleared without institutional delay.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {INTEGRITY_SERVICES.map((srv, idx) => {
                const IconComponent = srv.icon;
                return (
                  <div
                    key={idx}
                    className="group bg-white rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 border border-slate-200/80 hover:border-brand-orange/50 flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-brand-orange" />
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <IconComponent className="w-5 h-5 text-brand-orange" />
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-brand-slate group-hover:text-brand-orange transition-colors leading-snug">
                            {srv.title}
                          </h3>
                        </div>
                      </div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-50 text-brand-orange border border-orange-100 mb-3">
                        {srv.tag}
                      </span>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 3: PHASED CONNECTED ROADMAP (HORIZONTAL)
            ======================================================== */}
        <section className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-xs font-bold tracking-wide uppercase mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>Verification Pipeline</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Similarity Reduction Process
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A transparent, step-by-step workflow from non-repository scanning to human scholarly restructuring and verified sub-10% Turnitin clearance.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {INTEGRITY_STAGES.map((stg, i) => {
                  const IconComp = stg.icon;
                  return (
                    <div
                      key={i}
                      className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center font-bold text-brand-orange text-base">
                            <IconComp className="w-5 h-5 text-brand-orange" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-50 text-brand-orange border border-orange-100">
                            Stage {stg.number}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-brand-slate mb-1">
                          {stg.stage}
                        </h3>
                        <p className="text-xs font-semibold text-brand-orange mb-4">
                          {stg.tagline}
                        </p>
                        <ul className="space-y-2 mb-6 text-xs text-slate-600">
                          {stg.points.map((pt, pIdx) => (
                            <li key={pIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 4: A STRUCTURED AND SCHOLARLY APPROACH (VERTICAL ROADMAP)
            ======================================================== */}
        <section className="py-20 sm:py-24 bg-gradient-to-b from-slate-50 via-brand-peach/15 to-slate-50 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-xs font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Integrity Standards</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Research Originality
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why researchers and faculty members trust Research Lens for licensed Turnitin verification and 100% ethical originality restoration.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {INTEGRITY_APPROACH_PILLARS.map((item, idx) => {
                  const Icon = item.icon;
                  const isEven = idx % 2 === 0;

                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col sm:flex-row items-center gap-6 sm:gap-10 ${
                        isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                      }`}
                    >
                      <div
                        className={`w-full sm:w-1/2 pl-14 sm:pl-0 ${
                          isEven ? 'sm:text-right sm:pr-10' : 'sm:text-left sm:pl-10'
                        }`}
                      >
                        <div
                          className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-brand-orange border border-orange-100 mb-2 ${
                            isEven ? 'sm:justify-end' : ''
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.badge}</span>
                        </div>
                        <h3
                          className="text-lg sm:text-xl font-bold text-brand-slate mb-2 font-serif"
                          style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-3">
                          {item.desc}
                        </p>
                        <div
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold text-brand-orange bg-orange-50/80 px-3 py-1 rounded-md border border-orange-100 ${
                            isEven ? 'sm:ml-auto' : ''
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{item.highlight}</span>
                        </div>
                      </div>

                      <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white border-2 border-brand-orange shadow-md flex items-center justify-center z-10">
                        <span className="text-xs font-extrabold text-brand-orange">
                          {item.step}
                        </span>
                      </div>

                      <div className="hidden sm:block w-1/2" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 5: STEP-BY-STEP WORKFLOW
            ======================================================== */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-xs font-bold tracking-wide uppercase mb-3">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Confidential Workflow</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Four Steps to Guaranteed Academic Clearance
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From initial confidential upload to receiving your human-rewritten manuscript and official sub-10% Turnitin similarity certificate.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {INTEGRITY_PROCESS_STEPS.map((step, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/80 hover:border-brand-orange/40 hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-orange-100/70 text-brand-orange font-extrabold text-sm flex items-center justify-center mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-brand-slate mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 6: FREQUENTLY ASKED QUESTIONS
            ======================================================== */}
        <FaqSection service="ai-removal-plagiarism-fixing" />

        {/* ========================================================
            SECTION 7: FINAL CALL TO ACTION BANNER
            ======================================================== */}
        <section className="py-16 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-orange/20 via-transparent to-transparent opacity-60" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4 font-serif"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Protect Your Research with Certified Originality
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Upload your thesis or research paper now for a rapid, confidential Turnitin scan with strict No-Repository protection.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Upload Document Confidentially</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Call Integrity Officer: +91 6268558700</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ResearchOriginalityAcademicIntegrity;
