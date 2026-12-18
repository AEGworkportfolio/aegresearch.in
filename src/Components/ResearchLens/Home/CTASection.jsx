import React from 'react';
import { motion } from 'framer-motion';
import { Gift, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

const CTASection = () => {
  const benefits = [
    'Refine your research topic and identify research gaps',
    'Select suitable research methods and approaches',
    'Define clear research questions and objectives',
    'Support for undergraduate, postgraduate, and doctoral researchers',
    'No obligation to purchase additional services'
  ];

  return (
    <section className="w-full py-14 sm:py-20 bg-gradient-to-b from-slate-50 via-brand-peach/30 to-slate-50 relative overflow-hidden">
      {/* Ambient Decorative Lighting */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.12, 0.22, 0.12]
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-10 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none -z-10"
      />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-blue/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl sm:rounded-4xl p-6 sm:p-10 lg:p-12 border-2 border-brand-orange/35 hover:border-brand-orange/60 bg-gradient-to-br from-white via-[#FFF8F4] to-brand-peach/40 shadow-[0_20px_50px_-15px_rgba(255,107,53,0.18)] hover:shadow-[0_25px_60px_-10px_rgba(255,107,53,0.28)] transition-all duration-500 relative overflow-hidden group flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12"
        >
          {/* Top Subtle Animated Gradient Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-crimson opacity-80 group-hover:opacity-100 transition-opacity" />

          {/* Left Column: Heading, Description & Interactive Checklist */}
          <div className="flex-1 text-left">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-brand-orange/40 text-brand-orange text-xs sm:text-sm font-bold tracking-wide uppercase shadow-xs mb-4 hover:scale-105 transition-transform duration-200"
            >
              <Gift className="w-4 h-4 text-brand-orange animate-bounce" />
              <span>Complimentary Consultation &bull; 100% Free</span>
            </motion.div>

            {/* Main Headline in Times New Roman */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-4.5xl font-extrabold text-brand-slate tracking-tight leading-tight mb-4 font-serif"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Free Research Topic &amp; <span className="text-brand-orange">Methodology Consultation</span>
            </motion.h2>

            {/* Description Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6 max-w-2xl font-normal"
            >
              Need help refining your research idea or planning your study? Our research consultants help scholars develop focused research topics, select appropriate methodologies, and establish a clear research framework aligned with international academic standards.
            </motion.p>

            {/* Interactive Benefits Checklist with Framer Motion Stagger */}
            <ul className="space-y-1.5 sm:space-y-2">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                  className="group/item flex items-start gap-3 p-2.5 rounded-xl transition-colors duration-200 hover:bg-white/95 hover:shadow-xs"
                >
                  <div className="w-5 h-5 rounded-full bg-brand-peach flex items-center justify-center shrink-0 mt-0.5 border border-brand-orange/50 group-hover/item:bg-brand-orange group-hover/item:border-brand-orange transition-colors duration-200 shadow-2xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange group-hover/item:text-white transition-colors duration-200" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-slate-700 group-hover/item:text-slate-900 transition-colors duration-200 leading-snug">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right Column: Clean, Attractive FREE Ticket Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="w-full lg:w-[360px] shrink-0"
          >
            <div className="relative p-7 sm:p-9 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-brand-orange/30 shadow-xl hover:shadow-2xl hover:border-brand-orange/60 transition-all duration-300 text-center flex flex-col items-center justify-center overflow-hidden">
              
              {/* Soft Ambient Inner Glow */}
              <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-brand-orange/15 rounded-full blur-2xl pointer-events-none" />

              {/* Top Tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach/80 border border-brand-orange/30 text-brand-orange text-[11px] font-bold uppercase tracking-wider mb-4 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Zero Cost &bull; Direct Expert Session</span>
              </div>

              {/* Big Bold FREE Text */}
              <span
                className="text-6xl sm:text-7xl lg:text-8xl font-black text-brand-orange tracking-tight leading-none font-serif select-none drop-shadow-xs mb-2"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                FREE
              </span>

              {/* Subtitle */}
              <h3 className="text-sm sm:text-base font-bold text-slate-800 leading-snug mb-1">
                Topic Selection &amp; Research Design
              </h3>

              <p className="text-xs text-slate-500 mb-6 font-medium">
                100% Confidential &bull; No Obligation
              </p>

              {/* CTA Button */}
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="/thesis-home/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-sm sm:text-base text-white bg-gradient-to-r from-brand-orange to-brand-crimson hover:from-brand-crimson hover:to-brand-orange shadow-lg shadow-brand-orange/35 cursor-pointer transition-all duration-300"
              >
                <span>Book Free Session</span>
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </motion.a>

              {/* Sub-trust text */}
              <span className="text-[11px] text-slate-400 mt-3 font-normal">
                Takes less than 60 seconds to request
              </span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
