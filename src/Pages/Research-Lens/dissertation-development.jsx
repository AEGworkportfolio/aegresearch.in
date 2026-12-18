import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Search,
  Compass,
  BarChart3,
  FileText,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  FileCheck,
  Lock,
  Target
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const COMPREHENSIVE_SERVICES = [
  {
    icon: Search,
    title: 'Research Topic & Proposal Development',
    description:
      'Refine your research idea, define the research problem, establish clear objectives, and develop a structured proposal.',
    tag: 'Stage 1',
    gradient: 'from-orange-500 to-amber-500',
    borderHover: 'hover:border-orange-500/50'
  },
  {
    icon: BookOpen,
    title: 'Literature Review & Research Gap Identification',
    description:
      'Review relevant scholarly literature, organize existing findings, identify research gaps, and build a coherent theoretical or conceptual framework.',
    tag: 'Stage 2',
    gradient: 'from-blue-600 to-indigo-600',
    borderHover: 'hover:border-blue-500/50'
  },
  {
    icon: Compass,
    title: 'Research Methodology & Design',
    description:
      'Understand suitable research approaches, sampling strategies, data collection methods, and analytical techniques for your study.',
    tag: 'Stage 2',
    gradient: 'from-sky-500 to-teal-500',
    borderHover: 'hover:border-sky-500/50'
  },
  {
    icon: BarChart3,
    title: 'Data Analysis & Interpretation',
    description:
      'Receive guidance on appropriate analytical methods, statistical procedures, research software, visualization, and interpretation of findings.',
    tag: 'Stage 3',
    gradient: 'from-emerald-500 to-green-600',
    borderHover: 'hover:border-emerald-500/50'
  },
  {
    icon: FileText,
    title: 'Dissertation Chapter Development',
    description:
      'Get structured guidance on chapter organization, academic argumentation, coherence, and the relationship between research objectives, methods, and findings.',
    tag: 'Stage 4',
    gradient: 'from-brand-crimson to-rose-600',
    borderHover: 'hover:border-rose-500/50'
  },
  {
    icon: CheckCircle2,
    title: 'Editing, Referencing & Formatting',
    description:
      'Improve clarity, academic language, citation consistency, document formatting, and alignment with institutional submission guidelines.',
    tag: 'Stage 4',
    gradient: 'from-purple-500 to-violet-600',
    borderHover: 'hover:border-purple-500/50'
  }
];

const DISSERTATION_STAGES = [
  {
    number: '01',
    icon: Compass,
    stage: 'Research Planning',
    tagline: 'Conceptualization & Scope',
    points: [
      'Topic refinement and problem definition',
      'Research questions and objectives',
      'Proposal structure and feasibility'
    ],
    deliverable: 'Approved Research Proposal'
  },
  {
    number: '02',
    icon: BookOpen,
    stage: 'Literature & Methodology',
    tagline: 'Framework & Study Design',
    points: [
      'Literature review planning',
      'Research gap identification',
      'Research design and methodology selection'
    ],
    deliverable: 'Methodological Framework'
  },
  {
    number: '03',
    icon: BarChart3,
    stage: 'Analysis & Findings',
    tagline: 'Execution & Synthesis',
    points: [
      'Data preparation and analytical planning',
      'Appropriate statistical or computational methods',
      'Results interpretation and presentation'
    ],
    deliverable: 'Defensible Findings & Models'
  },
  {
    number: '04',
    icon: FileCheck,
    stage: 'Writing & Final Review',
    tagline: 'Refinement & Defense Readiness',
    points: [
      'Chapter structure and academic clarity',
      'Referencing and formatting checks',
      'Final document review against provided guidelines'
    ],
    deliverable: 'Submission-Ready Thesis'
  }
];

const APPROACH_PILLARS = [
  {
    step: '01',
    icon: Target,
    badge: 'Step 01 • Custom Alignment',
    title: 'Guidance Tailored to Your Research',
    desc: 'Support aligned with your topic, academic level, objectives, and research stage.',
    highlight: 'Scholarly Topic & Stage-Specific Scope'
  },
  {
    step: '02',
    icon: FileCheck,
    badge: 'Step 02 • Defined Deliverables',
    title: 'Clear Scope and Deliverables',
    desc: 'Understand the proposed work, expected outcomes, timelines, and service fees before proceeding.',
    highlight: 'Transparent Roadmaps & Milestone Targets'
  },
  {
    step: '03',
    icon: Compass,
    badge: 'Step 03 • Study Design',
    title: 'Methodological Clarity',
    desc: 'Make informed decisions about research design, data collection, analytical approaches, and interpretation.',
    highlight: 'Robust Statistical & Qualitative Methodologies'
  },
  {
    step: '04',
    icon: Lock,
    badge: 'Step 04 • Privacy & Trust',
    title: 'Confidential Handling of Research Materials',
    desc: 'Your project information is handled with appropriate care and confidentiality practices.',
    highlight: 'Strict NDA & Data Protection Protocols'
  },
  {
    step: '05',
    icon: ShieldCheck,
    badge: 'Step 05 • Ethical Standard',
    title: 'Commitment to Academic Integrity',
    desc: 'Our guidance emphasizes original thinking, proper attribution, responsible research practices, and compliance with institutional requirements.',
    highlight: 'Author-Led Research & University Compliance'
  }
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Research Requirements',
    desc: 'Tell us about your dissertation topic, academic level, current progress, and the challenges you are facing.'
  },
  {
    step: '02',
    title: 'Discuss the Research Plan',
    desc: 'Review the required support, proposed scope, deliverables, and expected timeline with our team.'
  },
  {
    step: '03',
    title: 'Receive Focused Guidance',
    desc: 'Work through the agreed consultation, methodology support, analytical guidance, editing, or dissertation review.'
  },
  {
    step: '04',
    title: 'Review and Refine',
    desc: 'Use the feedback to improve your research, strengthen your understanding, and prepare your work according to your institution’s guidelines.'
  }
];

const DissertationDevelopment = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('comprehensive-support');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Expert Dissertation Development & Research Guidance | Master's & PhD Scholars"
        description="Navigate your dissertation with clarity and confidence. Research Lens provides structured academic guidance across topic selection, proposal development, literature review, methodology, data analysis, and dissertation refinement."
        canonicalPath="/dissertation-development-guidance"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Dissertation Development & Research Guidance', path: '/dissertation-development-guidance' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH ACADEMIC BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          {/* Atmospheric High-Resolution Library & Scholarship Background */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1920&q=85')`
            }}
          />

          {/* Clean Balanced Dark Overlay for High Legibility */}
          <div className="absolute inset-0 bg-slate-950/65" />

          {/* Warm Brand Orange & Peach Radial Accents */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          {/* Hero Content (Compact Half-Screen Layout) */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">

            {/* Main Heading in Times New Roman */}
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Expert Dissertation Development &amp; Guidance for Master&apos;s and PhD Scholars
            </h1>

    

            {/* Dual Hero Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="/thesis-home/contact"
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-brand-orange hover:bg-brand-crimson shadow-xl shadow-brand-orange/30 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-brand-peach" />
                <span>Explore Our Services</span>
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: COMPREHENSIVE DISSERTATION SUPPORT (Peach/Warm BG)
            ======================================================== */}
        <section
          id="comprehensive-support"
          className="py-20 lg:py-28 bg-[#FFF8F4] relative border-b border-orange-100"
        >
          {/* Subtle Ambient Decorative Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-peach/40 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold bg-brand-peach border border-brand-orange/30 text-brand-orange uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>End-to-End Academic Mentorship</span>
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight mb-5 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Dissertation Development Support
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                Every dissertation requires a clear research direction, a sound methodology, and a well-structured academic argument. Our guidance is tailored to your research objectives, subject area, and institutional requirements.
              </p>
            </div>

            {/* 6 Comprehensive Service Cards with Rich Visual Styling */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
              {COMPREHENSIVE_SERVICES.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="group relative rounded-2xl bg-white p-7 sm:p-8 border border-orange-100/90 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden hover:border-brand-orange/60"
                  >
                    {/* Top Accent Bar - Unified Brand Orange */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1.5 bg-brand-orange"
                    />

                    <div>
                      {/* Stage Badge Header */}
                      <div className="flex items-center justify-between mb-3">
                         <div
                          className="w-10 h-10 shrink-0 rounded-full bg-brand-peach text-brand-orange border border-brand-orange/40 group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-all duration-300"
                        >
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-sm font-bold px-3 py-1 rounded-full bg-brand-peach/60 text-brand-orange border border-brand-orange/30">
                          {service.tag}
                        </span>
                      </div>

                      {/* Icon & Title Row (Heading on Right Side of Icon) */}
                      <div className="flex items-center gap-3.5 mb-3.5 min-h-[56px]">
                       

                        <h3
                          className="text-lg sm:text-xl font-bold text-brand-slate group-hover:text-brand-orange transition-colors duration-200 font-serif leading-snug"
                          style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                        >
                          {service.title}
                        </h3>
                      </div>

                      {/* Description */}
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Section CTA Button */}
            <div className="text-center">
              <a
                href="/thesis-home/contact"
                onClick={handleContactClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-base text-white bg-brand-orange hover:bg-brand-crimson shadow-xl shadow-brand-orange/25 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <span>Discuss Your Dissertation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 3: GUIDANCE AT EVERY STAGE (Connected 4-Stage Roadmap)
            ======================================================== */}
        <section className="py-20 lg:py-28 bg-white relative border-b border-orange-100 overflow-hidden">
          {/* Subtle Ambient Decorative Glows */}
          <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-peach/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-peach/25 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold bg-brand-peach border border-brand-orange/30 text-brand-orange uppercase tracking-wider mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>Phased Roadmap</span>
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight mb-5 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Guidance at Every Stage of Your Dissertation
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                Whether you are beginning your research or preparing your final submission, Research Lens helps you identify the next steps and address specific research challenges.
              </p>
            </div>

            {/* 4-Stage Connected Roadmap Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 relative">
              {DISSERTATION_STAGES.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="group relative rounded-2xl bg-[#FFFBF8] p-6 sm:p-7 border border-orange-100/90 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between overflow-hidden hover:border-brand-orange/60"
                  >
                    {/* Top Accent Bar */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange to-brand-peach" />

                    <div>
                      {/* Card Header: Stage Number Pill & Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-brand-peach text-brand-orange border border-brand-orange/30">
                          Stage {item.number}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-white border border-orange-100 text-brand-orange shadow-xs flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>

                      {/* Stage Name & Tagline */}
                      <h3
                        className="text-lg sm:text-xl font-bold text-brand-slate group-hover:text-brand-orange transition-colors duration-200 font-serif leading-snug mb-1"
                        style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                      >
                        {item.stage}
                      </h3>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        {item.tagline}
                      </p>

                      {/* Divider */}
                      <div className="h-px w-full bg-orange-100/80 mb-4" />

                      {/* Stage Points List */}
                      <ul className="space-y-3 mb-6">
                        {item.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-sm text-slate-600 leading-snug">
                            <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Section CTA Button */}
            <div className="text-center">
              <a
                href="/thesis-home/contact"
                onClick={handleContactClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-base text-white bg-brand-orange hover:bg-brand-crimson shadow-xl shadow-brand-orange/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <span>Get Guidance for Your Research Stage</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 5: STRUCTURED & RESEARCH-FOCUSED APPROACH (Visual Roadmap Form)
            ======================================================== */}
        <section className="py-20 lg:py-28 bg-[#FFF4ED] relative border-b border-orange-200/60 overflow-hidden">
          {/* Subtle Ambient Decorative Glows */}
          <div className="absolute top-1/3 -left-32 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 -right-32 w-96 h-96 bg-brand-peach/30 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold bg-brand-peach border border-brand-orange/30 text-brand-orange uppercase tracking-wider mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Our Principles &amp; Methodology</span>
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight mb-5 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Research-Focused Approach
              </h2>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                Dissertation development requires more than writing. It involves clear planning, appropriate research methods, critical thinking, and careful academic presentation.
              </p>
            </div>

            {/* Continuous Visual Roadmap (Non-Card-Based Timeline) */}
            <div className="relative">
              {/* Central Timeline Spine Track */}
              <div className="absolute left-6 md:left-1/2 top-6 bottom-6 w-1 -translate-x-1/2 bg-gradient-to-b from-brand-orange via-orange-300 to-brand-peach rounded-full pointer-events-none" />

              {/* Step-by-Step Roadmap Nodes */}
              <div className="space-y-12 sm:space-y-16 lg:space-y-20 relative">
                {APPROACH_PILLARS.map((pillar, idx) => {
                  const isEven = idx % 2 === 0;
                  const IconComp = pillar.icon;
                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col md:flex-row items-start md:items-center ${
                        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                      } group`}
                    >
                      {/* Milestone Content Block */}
                      <div
                        className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                          isEven
                            ? 'md:pr-14 lg:pr-16 md:text-right'
                            : 'md:pl-14 lg:pl-16 md:text-left'
                        }`}
                      >
                        {/* Step Pill */}
                        <div
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-brand-peach border border-brand-orange/30 text-brand-orange mb-2.5`}
                        >
                          <span>{pillar.badge}</span>
                        </div>

                        {/* Title */}
                        <h3
                          className="text-xl sm:text-2xl font-bold text-brand-slate group-hover:text-brand-orange transition-colors duration-200 font-serif leading-snug mb-2.5"
                          style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                        >
                          {pillar.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-3">
                          {pillar.desc}
                        </p>

                        {/* Key Highlight Tag */}
                        <div
                          className={`inline-flex items-center gap-2 text-xs font-semibold text-slate-500 ${
                            isEven ? 'md:justify-end' : 'md:justify-start'
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
                          <span className="tracking-wide text-slate-700">{pillar.highlight}</span>
                        </div>
                      </div>

                      {/* Milestone Center Node on Track */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFF4ED] border-4 border-brand-orange shadow-lg shadow-brand-orange/20 flex items-center justify-center text-brand-orange group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                          <IconComp className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      </div>

                      {/* Opposite Side: Ghost Milestone Number */}
                      <div
                        className={`hidden md:flex md:w-1/2 items-center ${
                          isEven
                            ? 'md:pl-14 lg:pl-16 md:text-left justify-start'
                            : 'md:pr-14 lg:pr-16 md:text-right justify-end'
                        }`}
                      >
                        <div className="select-none">
                          <span className="text-6xl lg:text-7xl font-serif font-black text-brand-orange/15 leading-none block">
                            {pillar.step}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 6: CLEAR PROCESS FROM CONSULTATION TO REVIEW
            ======================================================== */}
        <section className="py-20 lg:py-28 bg-white relative border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold bg-brand-peach border border-brand-orange/30 text-brand-orange uppercase tracking-wider mb-4">
                <Check className="w-3.5 h-3.5" />
                <span>Step-by-Step Workflow</span>
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight mb-5 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Clear Process from Consultation to Review
              </h2>
            </div>

            {/* 4 Process Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl p-7 bg-[#FFFBF8] border border-orange-100 hover:border-brand-orange/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 relative flex flex-col justify-between"
                >
                  <div>
                    {/* Step Number Badge */}
                    <div className="w-12 h-12 rounded-2xl bg-brand-orange text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-brand-orange/30 mb-5">
                      {step.step}
                    </div>

                    <h3
                      className="text-lg font-bold text-brand-slate mb-3 font-serif"
                      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                    >
                      {step.title}
                    </h3>

                    <p className="text-sm sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-orange-100 text-sm font-semibold text-slate-400">
                    Phase {step.step}
                  </div>
                </div>
              ))}
            </div>

            {/* Section CTA Button */}
            <div className="text-center">
              <a
                href="/thesis-home/contact"
                onClick={handleContactClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-base text-white bg-brand-orange hover:bg-brand-crimson shadow-xl shadow-brand-orange/25 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <span>Start Your Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 7: COMMON FAQ SECTION FOR DISSERTATION DEVELOPMENT
            ======================================================== */}
        <FaqSection service="dissertation-development" />

        {/* ========================================================
            SECTION 8: FINAL HIGH-IMPACT CTA BANNER (With Unsplash Overlay)
            ======================================================== */}
        <section className="py-20 lg:py-28 bg-white relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl sm:rounded-4xl p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl border-2 border-brand-orange/40 bg-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
              {/* Scholarly Triumph Unsplash Background */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 scale-105"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1600&q=80')`
                }}
              />
              {/* Ambient Glows */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-brand-slate/85" />
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-brand-orange/30 blur-[100px] rounded-full pointer-events-none" />

              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold bg-brand-orange/25 border border-brand-orange/40 text-brand-peach uppercase tracking-wider mb-4 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Academic Progression</span>
                </span>
                <h2
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-serif"
                  style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                >
                  Move Your Dissertation Forward with Confidence
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                  Have a research idea, a challenging methodology, or a chapter that needs improvement? Discuss your requirements with Research Lens and identify the guidance most appropriate for your dissertation.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full md:w-auto">
                <a
                  href="/thesis-home/contact"
                  onClick={handleContactClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm sm:text-base text-white bg-brand-orange hover:bg-brand-crimson shadow-xl shadow-brand-orange/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  to="/thesis-home/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <span>Contact Research Lens</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DissertationDevelopment;
