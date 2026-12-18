import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  ShieldCheck,
  FileCheck2,
  Lock,
  Sparkles,
  ArrowRight,
  Award
} from 'lucide-react';


const PILLARS = [
  {
    icon: GraduationCap,
    badge: 'Expert Guidance',
    title: 'Professional Research Support',
    subtitle: 'Guidance Throughout Your Research Journey',
    description:
      'Receive professional academic guidance from experienced research professionals across various disciplines. Our team provides personalized assistance to help researchers improve their work, overcome challenges, and achieve their academic goals.',
    accentColor: 'from-brand-orange to-amber-500',
    borderColor: 'hover:border-brand-orange/60',
    iconBg: 'bg-orange-50 text-brand-orange border-orange-200'
  },
  {
    icon: Lock,
    badge: 'Privacy & Security',
    title: 'Confidential & Secure Services',
    subtitle: 'Your Research Information Stays Protected',
    description:
      'We prioritize the privacy and confidentiality of your academic work. Research documents, project details, and shared information are handled responsibly with appropriate security practices to maintain trust and confidentiality.',
    accentColor: 'from-brand-blue to-indigo-600',
    borderColor: 'hover:border-brand-blue/60',
    iconBg: 'bg-blue-50 text-brand-blue border-blue-200'
  },
  {
    icon: FileCheck2,
    badge: 'Quality Standards',
    title: 'Academic Quality & Accuracy',
    subtitle: 'Support Aligned with Academic Requirements',
    description:
      'Our services focus on maintaining academic quality, clarity, and consistency. We provide assistance with research organization, document formatting, referencing, and presentation according to relevant academic and institutional guidelines.',
    accentColor: 'from-emerald-500 to-teal-600',
    borderColor: 'hover:border-emerald-500/60',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200'
  },
  {
    icon: ShieldCheck,
    badge: 'Research Integrity',
    title: 'Originality & Ethical Practices',
    subtitle: 'Promoting Responsible Academic Research',
    description:
      'We encourage originality, proper referencing, and responsible academic practices. Our support includes similarity assessment, citation review, and guidance for improving research quality while maintaining academic integrity.',
    accentColor: 'from-brand-crimson to-rose-600',
    borderColor: 'hover:border-brand-crimson/60',
    iconBg: 'bg-rose-50 text-brand-crimson border-rose-200'
  }
];


const CredibilityPillars = () => {
  const handleConsultationClick = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/thesis-home/contact';
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FFF8F4] relative overflow-hidden border-b border-orange-100">
      {/* Ambient Decorative Lighting */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.12, 0.22, 0.12]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-10 left-10 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none"
      />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-blue/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-peach border border-brand-orange/40 text-brand-orange text-xs sm:text-sm font-bold tracking-wide uppercase shadow-xs mb-4"
          >
            <Sparkles className="w-4 h-4 text-brand-orange animate-pulse" />
            <span>The Research Lens Standard</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-slate tracking-tight leading-tight mb-5 font-serif"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          >
            Why Master&apos;s &amp; PhD Scholars Entrust Their Research to Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal max-w-2xl mx-auto"
          >
            A doctoral thesis is the culmination of years of dedicated scholarship. We provide the structural, methodological, and ethical safeguards required to successfully navigate proposal approval, peer-review, and final defense.
          </motion.p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className={`group relative bg-white rounded-3xl p-8 sm:p-9 border-2 border-slate-200/90 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden ${pillar.borderColor}`}
              >
                {/* Top Subtle Gradient Accent Line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${pillar.accentColor}`}
                />

                <div>
                  {/* Top Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-xs transition-transform duration-300 group-hover:scale-110 ${pillar.iconBg}`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wider">
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3
                    className="text-xl sm:text-2xl font-bold text-brand-slate mb-1.5 font-serif group-hover:text-brand-orange transition-colors"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    {pillar.title}
                  </h3>

                  <div className="text-xs sm:text-sm font-semibold text-brand-blue mb-4">
                    {pillar.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-6">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Reassurance Callout Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-brand-slate via-slate-900 to-brand-slate text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-full bg-brand-orange flex items-center justify-center text-white shrink-0 shadow-lg">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4
                className="text-lg font-bold font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Concerned about supervisor revisions or strict deadlines?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                Book a confidential 1-on-1 strategy call to evaluate your research gaps and establish a structured milestone timeline.
              </p>
            </div>
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/thesis-home/contact"
            onClick={handleConsultationClick}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-brand-orange hover:bg-brand-crimson shadow-lg shadow-brand-orange/30 cursor-pointer shrink-0 transition-colors"
          >
            <span>Discuss with a PhD Consultant</span>
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CredibilityPillars;
