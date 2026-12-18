import React from 'react';

import {
  BarChart3,
  Cpu,
  Database,
  LineChart,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  Binary,
  Code2,
  Table2,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const ANALYTICS_SERVICES = [
  {
    icon: BarChart3,
    title: 'Quantitative Statistical Hypothesis Testing',
    description:
      'Parametric and non-parametric statistical computation using IBM SPSS and R: t-tests, ANOVA/MANOVA, Pearson correlation, and multiple hierarchical linear/logistic regression modeling.',
    tag: 'Phase 1'
  },
  {
    icon: TrendingUp,
    title: 'Structural Equation Modeling (PLS-SEM & CB-SEM)',
    description:
      'Second-order construct validation, measurement model evaluation (CR, AVE, HTMT), mediation, and moderation path analysis utilizing SmartPLS 4 and IBM SPSS AMOS.',
    tag: 'Phase 1'
  },
  {
    icon: Code2,
    title: 'Computational Data Science & Python / R Scripts',
    description:
      'Machine learning model benchmarking, time-series forecasting (ARIMA, LSTM), natural language processing (NLP), and statistical scripting with documented, reproducible code.',
    tag: 'Phase 2'
  },
  {
    icon: Cpu,
    title: 'Engineering Simulation & MATLAB Modeling',
    description:
      'Numerical simulations, signal processing, finite element analysis (FEA), and mathematical modeling implemented in MATLAB/Simulink, ANSYS, CST Studio, or NS3.',
    tag: 'Phase 2'
  },
  {
    icon: Database,
    title: 'Qualitative Thematic Analysis (NVivo & ATLAS.ti)',
    description:
      'Systematic qualitative coding, inductive and deductive thematic extraction, sentiment analysis, and conceptual hierarchy mapping for in-depth interview transcripts.',
    tag: 'Phase 3'
  },
  {
    icon: Table2,
    title: 'Publication-Grade APA / IEEE Visuals & Interpretation',
    description:
      'High-resolution vector charts, three-line APA/IEEE summary tables, and comprehensive narrative write-ups for your Chapter 4 Results and Discussion sections.',
    tag: 'Phase 3'
  }
];

const ANALYTICS_STAGES = [
  {
    number: '01',
    icon: FileSpreadsheet,
    stage: 'Data Cleaning & Preprocessing',
    tagline: 'Diagnostics & Hygiene',
    points: [
      'Screening for missing values, multivariate outliers (Mahalanobis distance)',
      'Testing for data normality (Skewness/Kurtosis, Shapiro-Wilk) and multicollinearity',
      'Computing Cronbach’s alpha for construct reliability'
    ]
  },
  {
    number: '02',
    icon: Binary,
    stage: 'Measurement Model Validation',
    tagline: 'Factor Structure Verification',
    points: [
      'Exploratory Factor Analysis (EFA) and Confirmatory Factor Analysis (CFA)',
      'Evaluating convergent validity (Factor loadings > 0.7, AVE > 0.5)',
      'Assessing discriminant validity via Fornell-Larcker and HTMT ratios'
    ]
  },
  {
    number: '03',
    icon: LineChart,
    stage: 'Structural Modeling & Hypothesis Testing',
    tagline: 'Empirical Execution',
    points: [
      'Bootstrapping structural paths to test direct, indirect, and total effects',
      'Computing path coefficients (β), t-statistics, p-values, and effect sizes (f²)',
      'Assessing model explanatory power (R²) and predictive relevance (Q²)'
    ]
  },
  {
    number: '04',
    icon: Table2,
    stage: 'Synthesis & APA Chapter 4 Integration',
    tagline: 'Defensible Results',
    points: [
      'Compiling standardized three-line APA 7th / IEEE tables',
      'Drafting exhaustive analytical narratives interpreting statistical implications',
      'Delivering clean datasets, annotated syntax/code scripts, and raw software logs'
    ]
  }
];

const ANALYTICS_APPROACH_PILLARS = [
  {
    step: '01',
    icon: Database,
    badge: 'Step 01 • Data Hygiene',
    title: 'Zero Compromise on Assumptions Testing',
    desc: 'Examiners fail quantitative theses that run regressions without testing underlying assumptions. We rigorously verify normality, homoscedasticity, linearity, and multicollinearity (VIF < 3.3) before computing final results.',
    highlight: 'Rigorous Diagnostic Pre-Testing (Normality, VIF, Outliers)'
  },
  {
    step: '02',
    icon: Code2,
    badge: 'Step 02 • Source Code Delivery',
    title: '100% Reproducible Scripts & Datasets',
    desc: 'You receive every raw data file (.sav, .csv), Python/R scripts, AMOS .amw diagrams, or MATLAB .m scripts with comprehensive inline comments. You can reproduce every single table on your own laptop.',
    highlight: 'Full Source Code, Project Files & Raw Datasets Provided'
  },
  {
    step: '03',
    icon: TrendingUp,
    badge: 'Step 03 • Advanced SEM Scaffolding',
    title: 'Gold-Standard PLS-SEM and CB-SEM',
    desc: 'Whether your research requires variance-based PLS-SEM (SmartPLS) for exploratory models or covariance-based CB-SEM (AMOS) for theory confirmation, we adhere to the latest reporting standards (Hair et al., 2022).',
    highlight: 'Strict Compliance with Latest SEM Methodological Benchmarks'
  },
  {
    step: '04',
    icon: Table2,
    badge: 'Step 04 • Publication-Ready Formatting',
    title: 'Three-Line APA Tables & Vector Graphics',
    desc: 'No blurry screenshots of SPSS output. We generate crisp, vector-quality visualizations (SVG/PNG at 300+ DPI) and format statistical tables according to strict APA 7th or IEEE guidelines ready to drop into Chapter 4.',
    highlight: '300+ DPI Vector Graphs & Professional Three-Line Tables'
  },
  {
    step: '05',
    icon: ShieldCheck,
    badge: 'Step 05 • Interactive Defense Tutoring',
    title: 'Coaching on Statistical Interpretation',
    desc: 'We don’t just hand over tables. Our data scientists spend time explaining p-values, mediation effects, and beta weights so you can explain and defend every number confidently during your viva voce.',
    highlight: '1-on-1 Results Walkthrough & Statistical Viva Coaching'
  }
];

const ANALYTICS_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Dataset & Hypotheses',
    desc: 'Provide your survey responses, experimental logs, or secondary datasets alongside your conceptual framework and target hypotheses.'
  },
  {
    step: '02',
    title: 'Data Audit & Analysis Blueprint',
    desc: 'Our statisticians audit your data, identify appropriate analytical tests, and agree on an analysis blueprint and software suite.'
  },
  {
    step: '03',
    title: 'Computation & Model Execution',
    desc: 'We execute data cleaning, factor validation, regression/SEM modeling, and generate high-resolution figures and APA tables.'
  },
  {
    step: '04',
    title: 'Narrative Delivery & 1-on-1 Walkthrough',
    desc: 'Receive the complete Chapter 4 narrative draft, all source scripts and raw files, followed by an interactive explanation session.'
  }
];

const AdvancedResearchDataAnalytics = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('analytics-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Advanced Research Data Analytics & Statistical Modeling | Research Lens"
        description="Doctoral-level statistical data analysis, SEM modeling (SmartPLS, AMOS), SPSS, R, Python, MATLAB simulation, and qualitative NVivo coding with APA-formatted Chapter 4 results."
        canonicalPath="/advanced-research-data-analytics"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Advanced Research Data Analytics', path: '/advanced-research-data-analytics' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH DATA VIZ BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1768055105012-4c53791b2877?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Advanced Research Data Analytics & Statistical Modeling
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Turn complex empirical datasets into publication-ready statistical models, APA-formatted tables, and defensible Chapter 4 findings using SPSS, SmartPLS, R, Python, and MATLAB.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Request Data Analysis Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Software Capabilities</span>
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: COMPREHENSIVE ANALYTICS SERVICES (6 CARDS)
            ======================================================== */}
        <section id="analytics-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-xs font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Analytical Capabilities</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Research Analytics Services
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Whether executing multi-group structural equation modeling or high-throughput machine learning pipelines, our PhD data scientists deliver rigorous, examiner-ready results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {ANALYTICS_SERVICES.map((srv, idx) => {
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
                <span>Analytical Execution</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Statistical Modeling Pipeline
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A methodical empirical workflow from initial data hygiene to structural hypothesis evaluation and narrative synthesis.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {ANALYTICS_STAGES.map((stg, i) => {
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
                <span>Our Analytical Standards</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Data Analysis
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why research analyzed by our data engineering team stands up to the most demanding peer-reviewers and external doctoral examiners.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {ANALYTICS_APPROACH_PILLARS.map((item, idx) => {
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
                <span>Collaboration Pathway</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Four Steps to Empirical Certainty
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From initial data audit to receiving runnable scripts, APA tables, and interactive statistical viva guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ANALYTICS_PROCESS_STEPS.map((step, sIdx) => (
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
        <FaqSection service="research-data-analysis" />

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
              Transform Your Data into Irrefutable Research Findings
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Connect with our senior statisticians and simulation engineers today for a free data diagnostic and analytical proposal.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Upload Data for Free Diagnostic</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Talk to a Statistician: +91 6268558700</span>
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

export default AdvancedResearchDataAnalytics;
