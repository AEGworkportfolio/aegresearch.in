import React from 'react';
import {
  CheckCircle2,
  FileCheck,
  Search,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  GraduationCap,
  BookmarkCheck,
  Edit3,
  AlignLeft,
  SpellCheck,
  Layers
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const EDITING_SERVICES = [
  {
    icon: Edit3,
    title: 'Substantive Academic Editing',
    description:
      'In-depth restructuring of complex arguments, paragraph transitions, logical sentence sequencing, and scholarly voice calibration for international peer-review standards.',
    tag: 'Level 1'
  },
  {
    icon: SpellCheck,
    title: 'Grammar, Syntax & Linguistic Polish',
    description:
      'Elimination of passive voice overuse, subject-verb disagreements, punctuation errors, tense inconsistencies, and linguistic ambiguities common in ESL academic drafts.',
    tag: 'Level 1'
  },
  {
    icon: BookmarkCheck,
    title: 'Citation Style Manual Compliance',
    description:
      'Complete formatting alignment according to APA 7th, IEEE, Harvard, Chicago 17th, Vancouver, Springer, or custom university thesis formatting guidelines.',
    tag: 'Level 2'
  },
  {
    icon: AlignLeft,
    title: 'Tables, Figures & Layout Standardization',
    description:
      'Precision formatting of high-resolution vector figures, captions, three-line academic tables, mathematical equations, and list of abbreviations.',
    tag: 'Level 2'
  },
  {
    icon: FileCheck,
    title: 'Two Deliverables: Tracked & Clean Files',
    description:
      'Receive both a Microsoft Word "Track Changes" version showing every editorial refinement with margin comments, and a pristine, submission-ready clean copy.',
    tag: 'Level 3'
  },
  {
    icon: ShieldCheck,
    title: 'Pre-Submission University Checklist Audit',
    description:
      'Final verification against your institution’s doctoral handbook covering margin sizes, preliminary pages, declarations, and binding specifications.',
    tag: 'Level 3'
  }
];

const EDITING_STAGES = [
  {
    number: '01',
    icon: Search,
    stage: 'Structural & Argumentation Audit',
    tagline: 'Flow & Coherence Evaluation',
    points: [
      'Comprehensive assessment of section hierarchy and logical transitions',
      'Checking alignment between research questions, methodology, and conclusions',
      'Eliminating circular reasoning and unsupported empirical assertions'
    ]
  },
  {
    number: '02',
    icon: Edit3,
    stage: 'Line-by-Line Academic Copyediting',
    tagline: 'Linguistic Precision',
    points: [
      'Correction of syntax, grammar, academic vocabulary, and tone',
      'Enhancing conciseness while preserving domain-specific terminology',
      'Standardizing active vs. passive voice and verb tenses across chapters'
    ]
  },
  {
    number: '03',
    icon: BookmarkCheck,
    stage: 'Referencing & Typography Harmonization',
    tagline: 'Citation & Visual Consistency',
    points: [
      'Cross-checking every in-text citation against the reference list',
      'Standardizing headings (H1, H2, H3), figure captions, and data tables',
      'Formatting mathematical notations, symbols, and abbreviations index'
    ]
  },
  {
    number: '04',
    icon: FileCheck,
    stage: 'Final Quality Gate & Verification',
    tagline: 'Submission Readiness',
    points: [
      'Dual-file delivery: Track Changes manuscript and Clean submission file',
      'Certification of editorial compliance with university guidelines',
      'Editorial query resolution support before institutional binding'
    ]
  }
];

const EDITING_APPROACH_PILLARS = [
  {
    step: '01',
    icon: GraduationCap,
    badge: 'Step 01 • Subject-Matter Editors',
    title: 'Discipline-Specific Doctoral Editors',
    desc: 'Unlike generic language services, your thesis is edited by a PhD in your exact domain (Engineering, AI, Management, Biomedicine, or Social Sciences). They understand field-specific jargon, mathematical conventions, and methodological terminology.',
    highlight: 'Doctoral Editors in Your Discipline'
  },
  {
    step: '02',
    icon: Edit3,
    badge: 'Step 02 • Substantive Refinement',
    title: 'Beyond Basic Spell-Checking',
    desc: 'We do not simply run automated spell-checkers. We perform substantive editing—strengthening argumentative flow, tightening weak syntax, clarifying dense prose, and ensuring your intellectual contribution shines through.',
    highlight: 'Rigorous Human Structural & Tone Enhancement'
  },
  {
    step: '03',
    icon: BookmarkCheck,
    badge: 'Step 03 • Reference & DOI Precision',
    title: 'Zero Mismatched Citations',
    desc: 'Examiners frequently fail theses over sloppy bibliographies. We cross-verify 100% of your in-text citations against your reference list, validating publication years, authors, and active DOI hyperlinks.',
    highlight: '100% In-Text to Reference List Cross-Audit'
  },
  {
    step: '04',
    icon: Layers,
    badge: 'Step 04 • University Formatting Rigor',
    title: 'Strict Manual Compliance',
    desc: 'We format your document to your university’s official thesis template: margins, fonts, line spacing, pagination (Roman vs. Arabic numerals), preliminary pages, and figure numbering.',
    highlight: 'Turnkey University Template Compliance'
  },
  {
    step: '05',
    icon: ShieldCheck,
    badge: 'Step 05 • Full Transparency & Security',
    title: 'Track Changes & Absolute Confidentiality',
    desc: 'Every revision is visible in Microsoft Word Track Changes so you retain complete control over your manuscript. All manuscripts are protected under a legally binding Non-Disclosure Agreement (NDA).',
    highlight: 'Word Track Changes & Strict Legal NDA'
  }
];

const EDITING_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Manuscript & Guidelines',
    desc: 'Upload your thesis or chapters along with your target university guidelines, style manual (APA, IEEE, Harvard), and any guide feedback.'
  },
  {
    step: '02',
    title: 'Sample Edit & Scope Alignment',
    desc: 'Receive a complimentary 500-word sample edit demonstrating our depth of structural and linguistic enhancement before proceeding.'
  },
  {
    step: '03',
    title: 'Comprehensive Substantive Editing',
    desc: 'Our doctoral editors perform two rounds of line editing, citation verification, layout harmonization, and margin commentary.'
  },
  {
    step: '04',
    title: 'Receive Tracked & Clean Files',
    desc: 'Download your finalized tracked-changes file, clean submission-ready PDF/Word doc, and schedule an editor follow-up if needed.'
  }
];

const AcademicEditingProofreading = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('editing-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Academic Editing & Proofreading Services | Thesis & Dissertation Polish"
        description="Transform your thesis or journal manuscript with doctoral-level academic editing and proofreading. We refine grammar, flow, citation formatting (APA, IEEE, Harvard), and institutional compliance."
        canonicalPath="/academic-editing-proofreading"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Academic Editing & Proofreading', path: '/academic-editing-proofreading' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH EDITORIAL DESK BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1920&q=85')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Academic Editing & Proofreading for Theses & Dissertations
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Elevate your academic manuscript with substantive editing, seamless syntax flow, and meticulous compliance with university formatting and citation standards.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Request Sample Edit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Editing Standards</span>
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: COMPREHENSIVE EDITING SERVICES (6 CARDS)
            ======================================================== */}
        <section id="editing-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Editorial Capabilities</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Academic Editing Services
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From micro-level grammar and punctuation correction to macro-level structural flow and journal formatting, we ensure your thesis communicates with scholarly authority.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {EDITING_SERVICES.map((srv, idx) => {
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
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-sm font-semibold bg-orange-50 text-brand-orange border border-orange-100 mb-3">
                        {srv.tag}
                      </span>
                      <p className="text-slate-600 text-sm sm:text-sm leading-relaxed mb-6">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>Editorial Pipeline</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Editorial Workflow
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A rigorous, multi-pass review process guaranteeing zero residual grammatical errors, consistent formatting, and compelling academic argumentation.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {EDITING_STAGES.map((stg, i) => {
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
                          <span className="text-sm font-bold px-2.5 py-1 rounded-full bg-orange-50 text-brand-orange border border-orange-100">
                            Stage {stg.number}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-brand-slate mb-1">
                          {stg.stage}
                        </h3>
                        <p className="text-sm font-semibold text-brand-orange mb-4">
                          {stg.tagline}
                        </p>
                        <ul className="space-y-2 mb-6 text-sm text-slate-600">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Editorial Pillars</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Thesis Polishing
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why postgraduate researchers and doctoral scholars trust our meticulous editorial protocols for university submission and journal publications.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {EDITING_APPROACH_PILLARS.map((item, idx) => {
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
                          className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-sm font-bold bg-orange-50 text-brand-orange border border-orange-100 mb-2 ${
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
                        <p className="text-slate-600 text-sm sm:text-sm leading-relaxed mb-3">
                          {item.desc}
                        </p>
                        <div
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange bg-orange-50/80 px-3 py-1 rounded-md border border-orange-100 ${
                            isEven ? 'sm:ml-auto' : ''
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{item.highlight}</span>
                        </div>
                      </div>

                      <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white border-2 border-brand-orange shadow-md flex items-center justify-center z-10">
                        <span className="text-sm font-extrabold text-brand-orange">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Clear & Seamless Process</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                How to Get Your Thesis Professionally Edited
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Four simple steps from initial draft upload to receiving submission-ready manuscripts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {EDITING_PROCESS_STEPS.map((step, sIdx) => (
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
                  <p className="text-sm text-slate-600 leading-relaxed">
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
        <FaqSection service="academic-editing-proofreading" />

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
              Ensure Your Thesis Reflects True Academic Excellence
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Submit your document today for a free 500-word sample edit and personalized quote tailored to your university deadline.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Upload Manuscript for Sample Edit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Call Editorial Desk: +91 6268558700</span>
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

export default AcademicEditingProofreading;
