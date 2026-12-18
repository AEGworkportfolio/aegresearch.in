import React from 'react';
import {
  Compass,
  Target,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Scale,
  ClipboardList,
  Activity,
  Check
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const METHODOLOGY_SERVICES = [
  {
    icon: Compass,
    title: 'Research Philosophy & Paradigm Selection',
    description:
      'Justifying ontological and epistemological stances—positivism, interpretivism, critical realism, or pragmatism—and aligning paradigms with research questions.',
    tag: 'Phase 1'
  },
  {
    icon: Target,
    title: 'Quantitative, Qualitative & Mixed-Methods Design',
    description:
      'Designing experimental, quasi-experimental, correlational, phenomenological, or explanatory sequential mixed-method (QUAN-qual) methodological architectures.',
    tag: 'Phase 1'
  },
  {
    icon: Scale,
    title: 'Sampling Strategy & Power Calculation (G*Power)',
    description:
      'Determining statistically defensible sample sizes via Cochran, Yamane, or a priori power analysis in G*Power to ensure minimum statistical power (1-β ≥ 0.80).',
    tag: 'Phase 2'
  },
  {
    icon: ClipboardList,
    title: 'Survey Instrument & Questionnaire Formulation',
    description:
      'Constructing multi-item Likert scales adapted from validated literature, semi-structured qualitative interview protocols, and observational data collection rubrics.',
    tag: 'Phase 2'
  },
  {
    icon: Activity,
    title: 'Pilot Study, Reliability & Validity Testing',
    description:
      'Executing preliminary pilot runs, evaluating internal consistency (Cronbach’s alpha > 0.70), Composite Reliability (CR), and content validity with expert academic panels.',
    tag: 'Phase 3'
  },
  {
    icon: ShieldCheck,
    title: 'Institutional Ethics & IRB Protocol Dossier',
    description:
      'Formulating comprehensive participant consent forms, risk mitigation strategies, and data anonymization declarations required for institutional ethics committee approval.',
    tag: 'Phase 3'
  }
];

const METHODOLOGY_STAGES = [
  {
    number: '01',
    icon: Compass,
    stage: 'Paradigm & Research Architecture',
    tagline: 'Philosophical Scaffolding',
    points: [
      'Establishing research onion layers (philosophy, approach, strategy, time horizon)',
      'Evaluating cross-sectional versus longitudinal data collection designs',
      'Articulating independent, dependent, mediating, and moderating variables'
    ]
  },
  {
    number: '02',
    icon: Scale,
    stage: 'Target Population & Sampling Rigor',
    tagline: 'Statistical Power Assurance',
    points: [
      'Defining population inclusion/exclusion criteria and sampling frames',
      'Executing stratified random, cluster, or purposive sampling designs',
      'Computing sample size justification reports using G*Power 3.1'
    ]
  },
  {
    number: '03',
    icon: ClipboardList,
    stage: 'Measurement Instrument Engineering',
    tagline: 'Construct Operationalization',
    points: [
      'Mapping literature-validated survey items to research hypotheses',
      'Designing semi-structured interview guides and coding rubrics',
      'Conducting expert panel content validity indexing (CVI)'
    ]
  },
  {
    number: '04',
    icon: Activity,
    stage: 'Pilot Testing & Chapter 3 Blueprint',
    tagline: 'Empirical Verification',
    points: [
      'Deploying pilot surveys across 30-50 respondents for scale refinement',
      'Calculating exploratory factor analysis (EFA) and reliability scores',
      'Drafting the complete, committee-ready Chapter 3 Methodology text'
    ]
  }
];

const METHODOLOGY_APPROACH_PILLARS = [
  {
    step: '01',
    icon: Compass,
    badge: 'Step 01 • Sound Philosophical Base',
    title: 'Saunders’ Research Onion Scaffolding',
    desc: 'We ground your methodology in recognized academic standards (Saunders’ Research Onion, Creswell’s Mixed Methods). Every design choice—from philosophy to data collection techniques—is systematically justified with seminal literature citations.',
    highlight: 'Rigorous Grounding in Saunders & Creswell Frameworks'
  },
  {
    step: '02',
    icon: Scale,
    badge: 'Step 02 • Mathematical Sampling Proof',
    title: 'Irrefutable Sample Size Defense',
    desc: 'Committees routinely question sample sizes. We provide mathematical sample size proofs using G*Power, calculating effect sizes (Cohen’s d or f²), significance thresholds (α = 0.05), and power levels to prove your sample is statistically representative.',
    highlight: 'Defensible G*Power & Cochran Mathematical Proofs'
  },
  {
    step: '03',
    icon: ClipboardList,
    badge: 'Step 03 • Literature-Adapted Scales',
    title: 'Pre-Validated Measurement Instruments',
    desc: 'Creating amateur survey questions leads to invalid data. We source pre-validated multi-item measurement scales from top-tier journals, ensuring high construct validity and minimizing examiner critique.',
    highlight: 'High-Construct Validity Scales Adapted from Top Journals'
  },
  {
    step: '04',
    icon: Activity,
    badge: 'Step 04 • Empirical Pilot Diagnostics',
    title: 'Proactive Reliability Verification',
    desc: 'Before you launch field data collection, we help execute a pilot study on 30-50 samples, calculating Cronbach’s alpha and Average Variance Extracted (AVE) to eliminate ambiguous items early.',
    highlight: 'Guaranteed Construct Reliability (Alpha > 0.70)'
  },
  {
    step: '05',
    icon: ShieldCheck,
    badge: 'Step 05 • Institutional Compliance',
    title: 'Seamless Ethics Board Clearance',
    desc: 'We draft all required institutional human subjects documentation—participant info sheets, informed consent forms, and GDPR/data privacy disclosures—guaranteeing rapid ethics committee sign-off.',
    highlight: '100% Institutional Review Board (IRB) Clearance Rate'
  }
];

const METHODOLOGY_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Review Research Questions & Aim',
    desc: 'Share your approved proposal, research questions, hypotheses, target industry or subject population, and committee guidelines.'
  },
  {
    step: '02',
    title: 'Formulate Methodological Strategy',
    desc: 'Our doctoral research design specialists craft a detailed methodological blueprint covering design paradigm, sampling, and instrument choices.'
  },
  {
    step: '03',
    title: 'Design Instruments & Pilot Protocol',
    desc: 'We formulate the complete survey questionnaire, interview protocol, G*Power calculations, and conduct the pilot reliability audit.'
  },
  {
    step: '04',
    title: 'Deliver Complete Chapter 3 Text',
    desc: 'Receive the comprehensive, fully cited Chapter 3 Methodology manuscript, complete with variable tables and ethics protocols.'
  }
];

const ResearchMethodologyStudyDesign = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('methodology-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Research Methodology & Study Design Guidance | Research Lens"
        description="Build an unassailable research design. Research Lens provides doctoral guidance on quantitative, qualitative, mixed-methods frameworks, G*Power sampling, survey instruments, and Chapter 3 drafting."
        canonicalPath="/research-methodology-study-design"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Research Methodology & Study Design', path: '/research-methodology-study-design' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH SCIENTIFIC LAB BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1920&q=85')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Research Methodology & Empirical Study Design Guidance
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Construct an unassailable methodological architecture. Develop rigorous sampling plans, pre-validated survey instruments, and defensible Chapter 3 frameworks that satisfy university review committees.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Consult Methodology Expert</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Design Frameworks</span>
              </button>
            </div>
          </div>
        </section>


        {/* ========================================================
            SECTION 2: COMPREHENSIVE METHODOLOGY SERVICES (6 CARDS)
            ======================================================== */}
        <section id="methodology-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Methodological Scaffolding</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Study Design Solutions
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From formulating sound ontological foundations to instrument design, pilot testing, and sampling power verification, we ensure your methodology withstands examiner cross-examination.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {METHODOLOGY_SERVICES.map((srv, idx) => {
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
                <span>Design Milestones</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Methodological Architecture
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A progressive framework ensuring that every variable, sampling protocol, and data collection instrument is mathematically justified.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {METHODOLOGY_STAGES.map((stg, i) => {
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
                <span>Our Scientific Standards</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Study Design
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why research designs crafted by our doctoral team provide candidates with total confidence when questioned by external examination boards.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {METHODOLOGY_APPROACH_PILLARS.map((item, idx) => {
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
                <span>Methodology Roadmap</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Four Steps to an Unassailable Research Design
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From initial hypothesis mapping to instrument engineering and receiving complete Chapter 3 documentation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {METHODOLOGY_PROCESS_STEPS.map((step, sIdx) => (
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
        <FaqSection service="research-methodology" />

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
              Build a Bulletproof Chapter 3 Methodology
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Connect with our senior research methodology consultants today to calculate your exact sample size and validate your data collection instruments.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Book Methodology Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Call Methodology Desk: +91 6268558700</span>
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

export default ResearchMethodologyStudyDesign;
