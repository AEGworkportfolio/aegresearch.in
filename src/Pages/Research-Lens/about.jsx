import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ShieldCheck,
  Users,
  Clock,
  GraduationCap,
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  Compass,
  Target
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';

const CORE_VALUES = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    desc: "We're committed to delivering the highest quality academic guidance that meets university standards."
  },
  {
    icon: ShieldCheck,
    title: 'Integrity & Confidentiality',
    desc: 'Your privacy is paramount. We maintain absolute confidentiality, data security, and academic integrity.'
  },
  {
    icon: Users,
    title: 'Scholar Success',
    desc: "Your academic success is our primary goal. We're here to support your educational journey and defense readiness."
  },
  {
    icon: Clock,
    title: 'Reliability',
    desc: 'Consistent, on-time delivery and dependable mentorship schedules you can count on.'
  }
];

const IMPACT_STATS = [
  {
    value: '5,000+',
    label: 'Scholars Mentored',
    desc: "Master's & PhD Candidates"
  },
  {
    value: '15+ Years',
    label: 'Research Experience',
    desc: 'Mentorship & Advisory'
  },
  {
    value: '98%',
    label: 'Satisfaction Rate',
    desc: 'Positive Scholar Feedback'
  },
  {
    value: '24/7',
    label: 'Support Available',
    desc: 'Dedicated Counselors'
  }
];


const WHY_CHOOSE_US = [
  {
    icon: GraduationCap,
    title: 'Qualified Experts',
    desc: 'All our mentors hold advanced doctoral degrees and have extensive academic and peer-review experience.'
  },
  {
    icon: Award,
    title: '100% Original Work',
    desc: 'Every piece of guidance is tailored from scratch and thoroughly verified for academic integrity, proper citations, and originality.'
  },
  {
    icon: CheckCircle2,
    title: 'Timely Delivery',
    desc: 'We pride ourselves on meeting strict deadlines and delivering quality review milestones on schedule.'
  }
];

const AboutResearchLens = () => {
  return (
    <div className="min-h-screen bg-[#FCFBF9] text-brand-slate flex flex-col font-sans selection:bg-brand-orange selection:text-white">
      <SEO
        title="About Us | Research Lens - Expert Thesis & Dissertation Mentorship"
        description="Learn about Research Lens, an academic guidance initiative by AEG Consultancy Services Private Limited. Discover our mission, core values, impact, and panel of PhD-qualified research mentors."
        canonicalPath="/thesis-home/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'About', path: '/thesis-home/about' }
        ]}
      />

      {/* Global Navigation Header */}
      <Header />

      <main className="flex-1 pt-24 sm:pt-28">
        {/* ========================================================
            HERO / ABOUT SECTION (Short, High-Impact, Attractive, No Images)
            ======================================================== */}
        <section className="relative pt-12 pb-16 lg:py-20 bg-gradient-to-b from-white via-orange-50/25 to-white border-b border-orange-100 overflow-hidden">
          {/* Subtle Ambient Decorative Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-peach/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header Badge & Title */}
            <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12">

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight font-serif mb-6"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Bridging Academic Rigor with Practical Research Outcomes
              </h1>

              {/* Short & Powerful Description */}
              <div className="max-w-3xl mx-auto space-y-3.5 text-center">
                <p
                  className="text-lg sm:text-xl text-slate-800 font-medium leading-relaxed font-serif"
                  style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                >
                  Research Lens is a venture of AEG Consultancy Services Private Limited, formerly known as Assurance Educational Group.
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  We empower university scholars, researchers, and institutions to transform theoretical concepts into structured, defensible, and high-impact academic outcomes. By combining multidisciplinary expertise across technology, research methodology, data analytics, and engineering with practical execution, we support candidates from proposal design through empirical analysis to final dissertation defense.
                </p>
              </div>
            </div>

            {/* 4 Interactive Capability Feature Pillars (Non-Image, Modern & Clean) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-10">
              <div className="group rounded-2xl p-6 bg-white/95 backdrop-blur-sm border border-orange-100 shadow-sm hover:shadow-xl hover:border-brand-orange/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-peach text-brand-orange flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                    <Compass className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-base sm:text-lg font-bold text-brand-slate font-serif mb-2"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    Phased Mentorship
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    End-to-end guidance from research proposal and literature review to defense viva readiness.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-orange-50 text-[11px] font-semibold text-brand-orange uppercase tracking-wider">
                  Proposal to Defense
                </div>
              </div>

              <div className="group rounded-2xl p-6 bg-white/95 backdrop-blur-sm border border-orange-100 shadow-sm hover:shadow-xl hover:border-brand-orange/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-peach text-brand-orange flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-base sm:text-lg font-bold text-brand-slate font-serif mb-2"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    Methodological Depth
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Rigorous statistical modeling, empirical analysis, and domain-specific study design.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-orange-50 text-[11px] font-semibold text-brand-orange uppercase tracking-wider">
                  Data &amp; Analysis
                </div>
              </div>

              <div className="group rounded-2xl p-6 bg-white/95 backdrop-blur-sm border border-orange-100 shadow-sm hover:shadow-xl hover:border-brand-orange/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-peach text-brand-orange flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-base sm:text-lg font-bold text-brand-slate font-serif mb-2"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    Academic Integrity
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    100% author-led, ethical scholarship complying with university standards and peer review.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-orange-50 text-[11px] font-semibold text-brand-orange uppercase tracking-wider">
                  Ethical &amp; Compliant
                </div>
              </div>

              <div className="group rounded-2xl p-6 bg-white/95 backdrop-blur-sm border border-orange-100 shadow-sm hover:shadow-xl hover:border-brand-orange/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-peach text-brand-orange flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3
                    className="text-base sm:text-lg font-bold text-brand-slate font-serif mb-2"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    AEG Pedigree
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Corporate consultancy, engineering solutions, and academic advisory established in 2019.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-orange-50 text-[11px] font-semibold text-brand-orange uppercase tracking-wider">
                  Since 2019 • Bhopal
                </div>
              </div>
            </div>

            {/* Quick Action CTA Row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/thesis-home/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white bg-brand-orange hover:bg-brand-crimson shadow-lg shadow-brand-orange/25 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Book a Research Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/dissertation-development-guidance"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-brand-slate bg-white hover:bg-orange-50 border border-orange-200 shadow-xs hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Explore Guidance Services</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION: OUR CORE VALUES (4 Cards Grid)
            ======================================================== */}
        <section className="py-16 lg:py-24 bg-[#FFFBF8] border-b border-orange-100/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-brand-slate tracking-tight mb-3 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Our Core Values
              </h2>
              <p className="text-base text-slate-600 font-normal">
                The principles that guide our academic mentorship and scholarly commitment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_VALUES.map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl p-7 bg-white border border-orange-100/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-brand-peach/80 border border-brand-orange/30 text-brand-orange flex items-center justify-center shadow-xs mb-5 group-hover:scale-110 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3
                      className="text-lg font-bold text-brand-slate mb-2 font-serif group-hover:text-brand-orange transition-colors"
                      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                    >
                      {val.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION: OUR IMPACT (4 Circular/Badge Cards)
            ======================================================== */}
        <section className="py-16 lg:py-24 bg-white border-b border-orange-100/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-brand-slate tracking-tight mb-3 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Our Impact
              </h2>
              <p className="text-base text-slate-600 font-normal">
                Demonstrated track record of academic support and research excellence.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {IMPACT_STATS.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl p-6 sm:p-7 bg-[#FFFBF8] border border-orange-100/90 shadow-sm hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center justify-center hover:-translate-y-1"
                >
                  {/* Central Circular Stat Badge matching reference */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-brand-orange to-brand-crimson text-white font-extrabold text-sm sm:text-base flex items-center justify-center shadow-md shadow-brand-orange/25 mb-4 px-2 text-center leading-tight">
                    {stat.value}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-brand-slate mb-1">
                    {stat.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================
            SECTION: WHY SCHOLARS CHOOSE RESEARCH LENS (3 Cards Grid)
            ======================================================== */}
        <section className="py-16 lg:py-24 bg-white border-b border-orange-100/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-brand-slate tracking-tight mb-3 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Why Students Choose Research Lens
              </h2>
              <p className="text-base text-slate-600 font-normal">
                Setting the benchmark for ethical, author-led dissertation &amp; thesis consulting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {WHY_CHOOSE_US.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl p-8 bg-[#FFFBF8] border border-orange-100/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center group"
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-orange to-brand-crimson text-white flex items-center justify-center shadow-lg shadow-brand-orange/25 mb-6 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3
                      className="text-xl font-bold text-brand-slate mb-3 font-serif group-hover:text-brand-orange transition-colors"
                      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================
            CTA BANNER: READY TO EXPERIENCE THE DIFFERENCE?
            ======================================================== */}
        <section className="py-16 lg:py-24 bg-white relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl sm:rounded-4xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl bg-gradient-to-r from-brand-orange via-brand-crimson to-slate-900 text-white text-center">
              {/* Subtle Ambient Decorative Circles */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl mx-auto">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/20 border border-white/30 text-white uppercase tracking-wider mb-4 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start Your Research Journey</span>
                </span>
                <h2
                  className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 font-serif leading-tight"
                  style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                >
                  Ready to Experience the Research Lens Difference?
                </h2>
                <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
                  Join thousands of successful scholars who trust us with their dissertation, thesis, and research publication needs.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link
                    to="/thesis-home/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-base text-brand-slate bg-white hover:bg-slate-100 shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>Get Started Today</span>
                    <ArrowRight className="w-4 h-4 text-brand-orange" />
                  </Link>

                  <Link
                    to="/dissertation-development-guidance"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-base text-white bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-md shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    <span>View Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default AboutResearchLens;
