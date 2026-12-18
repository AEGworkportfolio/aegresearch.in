import React from 'react';
import {
  Award,
  Video,
  FileText,
  Users,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  GraduationCap,
  Presentation,
  HelpCircle,
  Mic,
  MessageSquare,
  Target
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const DEFENSE_SERVICES = [
  {
    icon: Video,
    title: 'Simulated Mock Viva-Voce Examination',
    description:
      'Rigorous 60-minute video rehearsal with a panel of senior doctoral professors who interrogate your methodology, theoretical framework, and empirical conclusions under realistic committee conditions.',
    tag: 'Phase 1'
  },
  {
    icon: Presentation,
    title: 'High-Impact Defense Slide Presentation (PPT)',
    description:
      'Custom 25 to 35-slide presentation designed specifically for your allotted defense timeframe, highlighting problem novelty, research architecture, key empirical graphs, and core contributions.',
    tag: 'Phase 1'
  },
  {
    icon: HelpCircle,
    title: '50+ Anticipated Examiner Q&A Dossier',
    description:
      'Comprehensive, customized dossier detailing 50+ probable examiner questions categorized by chapter, complete with defensible scholarly answers, citations, and strategic rebuttal formulas.',
    tag: 'Phase 2'
  },
  {
    icon: Target,
    title: 'Methodology & Research Limitations Defense',
    description:
      'Coaching on how to defend sampling choices, analytical tools, control variables, and study limitations without undermining the validity of your doctoral research findings.',
    tag: 'Phase 2'
  },
  {
    icon: Mic,
    title: 'Oral Delivery, Pacing & Confidence Coaching',
    description:
      'Personalized guidance on scientific rhetoric, vocal projection, pacing, overcoming stage anxiety, and navigating hostile or aggressive examiner probing with professional composure.',
    tag: 'Phase 3'
  },
  {
    icon: ShieldCheck,
    title: 'Post-Defense Minor Revisions Advisory',
    description:
      'Structured support in compiling the formal examiner compliance report and implementing minor/major textual amendments mandated by the doctoral viva committee.',
    tag: 'Phase 3'
  }
];

const DEFENSE_STAGES = [
  {
    number: '01',
    icon: FileText,
    stage: 'Thesis Deep-Dive & Vulnerability Audit',
    tagline: 'Identifying Critical Scrutiny Points',
    points: [
      'Comprehensive audit of your dissertation to uncover potential committee objections',
      'Pinpointing vulnerable assumptions, statistical gaps, and sample limitations',
      'Drafting the customized 50+ anticipated examiner question dossier'
    ]
  },
  {
    number: '02',
    icon: Presentation,
    stage: 'Slide Deck Architecture & Synthesis',
    tagline: 'Time-Optimized Storytelling',
    points: [
      'Structuring the 25-35 slide PowerPoint presentation to fit defense time limits',
      'Creating publication-grade diagrams and high-contrast statistical data slides',
      'Balancing introductory background with core empirical findings and contributions'
    ]
  },
  {
    number: '03',
    icon: Video,
    stage: 'Simulated Panel Rehearsals & Interrogation',
    tagline: 'Realistic Mock Examination',
    points: [
      'Conducting live video mock examinations with doctoral subject-matter experts',
      'Rigorous cross-questioning on research design, models, and real-world implications',
      'Instant qualitative feedback on scientific argumentation and body language'
    ]
  },
  {
    number: '04',
    icon: GraduationCap,
    stage: 'Final Readiness & Rebuttal Mastery',
    tagline: 'Confident Oral Defense',
    points: [
      'Refining spoken answers to trap questions and methodological critiques',
      'Final rehearsal to lock in presentation timing, transitions, and poise',
      'Pre-viva briefing with actionable checklist for defense day success'
    ]
  }
];

const DEFENSE_APPROACH_PILLARS = [
  {
    step: '01',
    icon: Users,
    badge: 'Step 01 • Doctoral Panel',
    title: 'Interrogation by Real Doctoral Examiners',
    desc: 'You won’t rehearse with junior counselors. Our mock viva panels are conducted by experienced faculty who have supervised and examined dozens of PhD and Master’s defenses across tier-1 universities.',
    highlight: 'Senior Doctoral Faculty & Former External Examiners'
  },
  {
    step: '02',
    icon: Target,
    badge: 'Step 02 • Anticipating Hostile Probing',
    title: 'Bulletproof Methodological Rebuttals',
    desc: 'Examiners rarely attack findings; they target your methodology, sampling size, and research assumptions. We train you in structured rebuttal formulas that acknowledge limitations while robustly defending your scientific contribution.',
    highlight: 'Master Rebuttal Formulas for Tough Committee Questions'
  },
  {
    step: '03',
    icon: Presentation,
    badge: 'Step 03 • Slide Deck Mastery',
    title: 'Clinically Structured Defense Presentations',
    desc: 'We construct clean, highly professional slide decks that avoid text overload. Every slide guides the committee’s attention toward your novel findings, methodology rigor, and future research trajectories.',
    highlight: '25-35 High-Impact, Examiner-Focused PPT Slides'
  },
  {
    step: '04',
    icon: MessageSquare,
    badge: 'Step 04 • Communication & Anxiety Control',
    title: 'Overcoming Stage Fright & Imposter Syndrome',
    desc: 'Public oral defense can be intimidating. We help candidates conquer defense anxiety through repeated simulated exposure, teaching controlled cadence, authoritative pauses, and clear verbal articulation.',
    highlight: 'Confidence Building & Verbal Delivery Training'
  },
  {
    step: '05',
    icon: Award,
    badge: 'Step 05 • Guaranteed Committee Alignment',
    title: 'Post-Viva Compliance Report Support',
    desc: 'If your committee suggests minor textual adjustments, we provide rapid revision support and help prepare a formal tabular point-by-point compliance dossier for final degree award.',
    highlight: 'Post-Defense Revisions & Examiner Compliance Report'
  }
];

const DEFENSE_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Thesis & Defense Date',
    desc: 'Share your approved thesis manuscript, university defense guidelines, allotted presentation time, and panel member details if known.'
  },
  {
    step: '02',
    title: 'Receive Custom PPT & Q&A Dossier',
    desc: 'Our academic team creates your defense slide deck and a tailored dossier of 50+ anticipated examiner questions with model answers.'
  },
  {
    step: '03',
    title: 'Live Simulated Mock Defense Session',
    desc: 'Participate in a realistic 1-on-1 or multi-examiner simulated viva over video call with thorough post-session performance critique.'
  },
  {
    step: '04',
    title: 'Defend with Poise & Win Final Degree',
    desc: 'Enter your viva voce fully prepared, answer tough faculty inquiries with authority, and complete your doctoral journey successfully.'
  }
];

const ThesisDefenseVivaPreparation = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('defense-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Thesis Defense & Viva-Voce Preparation | Mock Doctoral Exam Coaching"
        description="Master your PhD thesis defense and viva voce examination. Research Lens offers simulated mock committee exams, tailored 50+ question dossiers, high-impact defense slide decks, and oral delivery coaching."
        canonicalPath="/thesis-defense-viva-preparation"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Thesis Defense & Viva Preparation', path: '/thesis-defense-viva-preparation' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH AUDITORIUM/DEFENSE BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1920&q=85')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Thesis Defense & Viva Preparation
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Face your doctoral examination committee with absolute poise. Master simulated mock viva defenses, custom slide presentations, and 50+ anticipated examiner question dossiers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Book Mock Defense Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Defense Modules</span>
              </button>
            </div>
          </div>
        </section>

        {/* Floating Trust Indicator Metrics Ribbon */}
        <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-10">
          <div className="rounded-2xl p-4 sm:p-5 bg-white shadow-xl border border-orange-100/90 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-2 sm:p-3 rounded-xl bg-orange-50/60 border border-orange-100">
              <div className="text-xl sm:text-2xl font-extrabold text-brand-orange">2,800+</div>
              <div className="text-sm text-slate-600 font-semibold">Scholars Coached</div>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-orange-50/60 border border-orange-100">
              <div className="text-xl sm:text-2xl font-extrabold text-brand-blue">99.2%</div>
              <div className="text-sm text-slate-600 font-semibold">Viva Success Rate</div>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-orange-50/60 border border-orange-100">
              <div className="text-xl sm:text-2xl font-extrabold text-brand-orange">50+</div>
              <div className="text-sm text-slate-600 font-semibold">Anticipated Questions Dossier</div>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-orange-50/60 border border-orange-100">
              <div className="text-xl sm:text-2xl font-extrabold text-brand-blue">1-on-1</div>
              <div className="text-sm text-slate-600 font-semibold">Doctoral Professor Rehearsal</div>
            </div>
          </div>
        </div>

        {/* ========================================================
            SECTION 2: COMPREHENSIVE DEFENSE SERVICES (6 CARDS)
            ======================================================== */}
        <section id="defense-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Defense Preparation Modules</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Viva-Voce & Defense Solutions
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Everything required to transition from nervous candidate to an authoritative doctor defending groundbreaking research before international external examiners.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {DEFENSE_SERVICES.map((srv, idx) => {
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
                <span>Preparation Milestones</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Defense Preparation Roadmap
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Step-by-step training from vulnerability auditing to mock panel examination and high-conviction delivery.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {DEFENSE_STAGES.map((stg, i) => {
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
                <span>Our Viva Pedagogy</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Defense Excellence
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why scholars mentored through Research Lens face external examiner panels with calm confidence and unwavering intellectual mastery.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {DEFENSE_APPROACH_PILLARS.map((item, idx) => {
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
                <span>Rehearsal Process</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Four Steps to Defense Day Victory
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From initial manuscript review to interactive mock interrogation and examiner approval.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {DEFENSE_PROCESS_STEPS.map((step, sIdx) => (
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
        <FaqSection service="defense-preparation" />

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
              Defend Your PhD with Flawless Academic Poise
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Schedule your mock viva voce with our doctoral professors today and walk into your examination room with total mastery of your thesis.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Schedule a Mock Viva Session</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Call Defense Advisory: +91 6268558700</span>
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

export default ThesisDefenseVivaPreparation;
