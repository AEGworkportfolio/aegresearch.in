import React from 'react';
import {
  FileText,
  Target,
  Search,
  Compass,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  GraduationCap,
  FileCheck,
  Layers,
  BookOpen,
  Award,
  Lightbulb
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const PROPOSAL_SERVICES = [
  {
    icon: Lightbulb,
    title: 'Research Gap Identification & Novelty Formulation',
    description:
      'Systematic identification of unaddressed theoretical and empirical gaps across recent peer-reviewed literature from Scopus and Web of Science databases.',
    tag: 'Phase 1'
  },
  {
    icon: Target,
    title: 'Aim, Objectives & Hypothesis Scoping',
    description:
      'Rigorous formulation of primary research questions, hierarchical objectives, and directional or non-directional testable hypotheses aligned with your field.',
    tag: 'Phase 1'
  },
  {
    icon: Layers,
    title: 'Conceptual & Theoretical Framework Design',
    description:
      'Synthesizing seminal theories and developing clear conceptual models that link independent, dependent, mediating, and moderating variables.',
    tag: 'Phase 2'
  },
  {
    icon: Compass,
    title: 'Methodological Blueprint & Sampling Architecture',
    description:
      'Comprehensive study design specifying target populations, sampling calculation formulas (Cochran / G*Power), data collection protocols, and analytic instruments.',
    tag: 'Phase 2'
  },
  {
    icon: FileText,
    title: 'Synopsis & Institutional Proposal Drafting',
    description:
      'Full drafting of university-compliant research synopses formatted precisely for Doctoral Research Committee (DRC/RDC) or grant funding evaluations.',
    tag: 'Phase 3'
  },
  {
    icon: ShieldCheck,
    title: 'Ethics Protocols & Feasibility Defense',
    description:
      'Drafting Institutional Review Board (IRB) ethical compliance documentation, resource feasibility matrices, and timeline Gantt charts for proposal defense.',
    tag: 'Phase 3'
  }
];

const PROPOSAL_STAGES = [
  {
    number: '01',
    icon: Target,
    stage: 'Domain Exploration & Scoping',
    tagline: 'Identifying Uncharted Territory',
    points: [
      'Comprehensive scan of recent high-impact journal publications',
      'Extraction of unresolved empirical contradictions and theoretical limitations',
      'Formulation of a compelling, defensible research problem statement'
    ]
  },
  {
    number: '02',
    icon: BookOpen,
    stage: 'Theoretical & Conceptual Framing',
    tagline: 'Constructing Foundations',
    points: [
      'Mapping seminal theories to contextual contemporary dilemmas',
      'Visualizing the conceptual framework and operational definitions',
      'Crafting primary and secondary hypotheses with measurable variables'
    ]
  },
  {
    number: '03',
    icon: Compass,
    stage: 'Methodological Specification',
    tagline: 'Execution Architecture',
    points: [
      'Determining quantitative, qualitative, or mixed-methods paradigm',
      'Power calculation, sample stratification, and instrument validation design',
      'Analytical procedures plan (SEM, regression, thematic synthesis)'
    ]
  },
  {
    number: '04',
    icon: GraduationCap,
    stage: 'Committee Defense Readiness',
    tagline: 'Institutional Approval',
    points: [
      'End-to-end synopsis compilation with formatted bibliography',
      'Preparation of slide deck for Doctoral Research Committee (DRC)',
      'Anticipated reviewer critique dossiers and defensible rebuttal talking points'
    ]
  }
];

const PROPOSAL_APPROACH_PILLARS = [
  {
    step: '01',
    icon: Search,
    badge: 'Step 01 • Rigorous Gap Analysis',
    title: 'Literature-Grounded Problem Scoping',
    desc: 'We never base proposals on vague ideas. Every proposal starts with an exhaustive search of high-impact Scopus/WoS papers published in the last 3-5 years to guarantee your research question is both novel and defensible.',
    highlight: 'Scopus & Web of Science Systematic Gap Extraction'
  },
  {
    step: '02',
    icon: Target,
    badge: 'Step 02 • Methodological Precision',
    title: 'Bulletproof Study Design from Day One',
    desc: 'University committees scrutinize methodology above all else. We define your data sources, sampling parameters, instrumentation tools, and statistical methods upfront to preempt common committee objections.',
    highlight: 'Preempts Doctoral Review Committee (DRC) Rejection'
  },
  {
    step: '03',
    icon: FileCheck,
    badge: 'Step 03 • University Manual Alignment',
    title: 'Strict Institutional Compliance & Formatting',
    desc: 'Every university has specific guidelines for proposal layout, page budgets, referencing style (APA, IEEE, Harvard), and required sections. We tailor every synopsis strictly to your university manual.',
    highlight: '100% University Template & Guidelines Compliance'
  },
  {
    step: '04',
    icon: ShieldCheck,
    badge: 'Step 04 • Originality & Turnitin Guarantee',
    title: 'Zero Plagiarism & No AI Hallucinations',
    desc: 'Your synopsis is verified with instructor-level Turnitin with zero repository storage. We provide a certified similarity report (<10%) and ensure 0% AI detection markers across Turnitin AI and GPTZero.',
    highlight: 'Certified Turnitin Similarity Report (<10%)'
  },
  {
    step: '05',
    icon: Award,
    badge: 'Step 05 • Interactive Defense Mentorship',
    title: 'DRC & Viva Presentation Coaching',
    desc: 'Securing proposal approval requires convincing oral defense. We equip you with high-impact presentation slides, anticipated committee inquiries, and one-on-one rehearsal with doctoral mentors.',
    highlight: 'Dedicated Viva Rehearsal & Committee Q&A Dossier'
  }
];

const PROPOSAL_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Research Consultation',
    desc: 'Share your broad area of interest, university requirements, target submission timeline, and any existing guide guidelines or literature.'
  },
  {
    step: '02',
    title: 'Proposal Outline & Gap Identification',
    desc: 'Our doctoral mentors craft a targeted synopsis outline with articulated research questions, objectives, and justified gap statements.'
  },
  {
    step: '03',
    title: 'Comprehensive Proposal Drafting',
    desc: 'We develop the full proposal text—background, literature matrix, conceptual framework, methodology, timeline, and complete bibliography.'
  },
  {
    step: '04',
    title: 'DRC Revisions & Presentation Deck',
    desc: 'We incorporate feedback from your research guide, deliver a polished defense slide deck, and conduct mock Q&A prep for committee approval.'
  }
];

const ResearchProposalDevelopment = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('proposal-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Research Proposal Development & Synopsis Guidance | Research Lens"
        description="Craft an approval-ready research proposal and PhD synopsis. Research Lens provides expert guidance on research gap identification, conceptual frameworks, methodology design, and DRC committee defense."
        canonicalPath="/research-proposal-development"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Research Proposal Development', path: '/research-proposal-development' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH ACADEMIC BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1920&q=85')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Research Proposal Development & PhD Synopsis Guidance
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Establish a compelling theoretical foundation, validate unaddressed research gaps, and construct an approval-ready proposal tailored to satisfy rigorous Doctoral Review Committee standards.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Book Proposal Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Proposal Services</span>
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: COMPREHENSIVE PROPOSAL SERVICES (6 CARDS)
            ======================================================== */}
        <section id="proposal-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Modular Proposal Capabilities</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Proposal & Synopsis Solutions
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From identifying unexploited theoretical gaps to formulating defensible methodologies and formatting according to institutional manuals, our modular services ensure your research clears faculty scrutiny.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {PROPOSAL_SERVICES.map((srv, idx) => {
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
                <span>Execution Timeline</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Proposal Roadmap
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A structured, progressive workflow designed to systematically eliminate ambiguity, establish methodological rigor, and secure seamless proposal clearance.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {PROPOSAL_STAGES.map((stg, i) => {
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
                <span>Our Scholarly Standards</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Proposal Defense
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why research proposals guided by Research Lens maintain an unprecedented 98.4% first-round DRC acceptance rate across premier universities.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {PROPOSAL_APPROACH_PILLARS.map((item, idx) => {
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
                <span>Engagement Model</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                How We Collaborate on Your Research Proposal
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Four clear steps from initial problem exploration to final institutional committee approval.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROPOSAL_PROCESS_STEPS.map((step, sIdx) => (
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
        <FaqSection service="research-proposal" />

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
              Get Your PhD Synopsis Approved on the First Attempt
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Connect with our doctoral research specialists today to evaluate your research gap, structure your methodology, and produce an approval-ready proposal.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Request Free Proposal Review</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Speak with a Counselor: +91 6268558700</span>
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

export default ResearchProposalDevelopment;
