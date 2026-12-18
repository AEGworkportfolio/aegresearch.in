import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, BookOpen, CheckCircle2 } from 'lucide-react';

const ACADEMIC_INDEXES = [
  { name: 'Scopus', type: 'Elsevier Indexed' },
  { name: 'Web of Science', type: 'Clarivate Analytics' },
  { name: 'IEEE Xplore', type: 'Digital Library' },
  { name: 'PubMed / MEDLINE', type: 'NLM Biomedical' },
  { name: 'Springer Nature', type: 'Peer-Reviewed' },
  { name: 'Elsevier', type: 'ScienceDirect' },
  { name: 'ACM Digital', type: 'Computing Standards' },
  { name: 'Taylor & Francis', type: 'Scholarly Publishing' },
  { name: 'Wiley Online', type: 'Scientific Research' },
  { name: 'Turnitin Verified', type: 'Academic Integrity' }
];

const AcademicTrustBar = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="w-full bg-slate-900 text-white py-10 border-y border-slate-800 relative overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-20 bg-brand-orange/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-20 bg-brand-blue/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-brand-peach border border-white/15 mb-2">
              <Award className="w-3.5 h-3.5 text-brand-orange" />
              <span>International Academic Benchmarks</span>
            </div>
            <h3
              className="text-lg sm:text-xl font-bold text-white font-serif tracking-tight"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Aligned with Leading Scientific Indexing &amp; University Standards
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              COPE Ethical Compliance
            </span>
            <span className="hidden sm:inline text-slate-600">&bull;</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-brand-orange" />
              Strict NDA Protection
            </span>
            <span className="hidden sm:inline text-slate-600">&bull;</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BookOpen className="w-4 h-4 text-brand-blue" />
              Turnitin Repository-Safe
            </span>
          </motion.div>
        </div>

        {/* Indexing Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {ACADEMIC_INDEXES.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group p-3 sm:p-4 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/80 hover:border-brand-orange/50 transition-colors text-center flex flex-col justify-center items-center backdrop-blur-xs shadow-sm cursor-default"
            >
              <span className="text-sm sm:text-base font-extrabold text-white tracking-wide group-hover:text-brand-orange transition-colors">
                {item.name}
              </span>
              <span className="text-[11px] text-slate-400 font-medium tracking-tight mt-0.5">
                {item.type}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default AcademicTrustBar;
