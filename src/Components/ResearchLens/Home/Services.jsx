import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  FileText,
  CheckCircle2,
  Award,
  BarChart3,
  Target,
  BookmarkCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles
} from 'lucide-react';



const servicesList = [
  {
    id: '01',
    name: 'Dissertation Guidance',
    path: '/dissertation-development-guidance',
    icon: BookOpen,
    category: 'Dissertation Support',
    description: 'Professional guidance and academic support for dissertation planning, research organization, content development, and final presentation.',
    features: [
      'Dissertation Planning & Guidance',
      'Literature Review Support',
      'Chapter Structure & Formatting',
      'Review & Improvement Assistance'
    ]
  },
  {
    id: '02',
    name: 'Thesis Assistance',
    path: '/professional-thesis-assistance',
    icon: GraduationCap,
    category: 'Academic Research Support',
    description: 'Comprehensive thesis assistance for undergraduate, postgraduate, and doctoral researchers across various academic disciplines.',
    features: [
      'Topic Selection & Research Planning',
      'Thesis Structure & Organization',
      'Technical & Academic Guidance',
      'Formatting & Revision Support'
    ]
  },
  {
    id: '03',
    name: 'Research Proposal Support',
    path: '/research-proposal-development',
    icon: FileText,
    category: 'Research Planning',
    description: 'Guidance in preparing well-structured research proposals, synopses, and project outlines aligned with academic requirements.',
    features: [
      'Research Topic & Objective Development',
      'Research Gap Identification',
      'Proposal Structure & Organization',
      'Synopsis Review & Formatting'
    ]
  },
  {
    id: '04',
    name: 'Academic Editing',
    path: '/academic-editing-proofreading',
    icon: CheckCircle2,
    category: 'Academic Editing',
    description: 'Professional editing and proofreading services to improve the clarity, consistency, readability, and presentation of academic documents.',
    features: [
      'Grammar & Language Correction',
      'Academic Formatting Support',
      'Content Clarity & Consistency',
      'Final Document Review'
    ]
  },
  {
    id: '05',
    name: 'Viva & Presentation Support',
    path: '/thesis-defense-viva-preparation',
    icon: Award,
    category: 'Academic Presentation',
    description: 'Practical guidance for preparing academic presentations, thesis defenses, and research discussions with clarity and confidence.',
    features: [
      'Presentation Slide Preparation',
      'Research Summary Development',
      'Viva Questions & Preparation',
      'Presentation Review & Guidance'
    ]
  },
  {
    id: '06',
    name: 'Data Analysis & Visualization',
    path: '/advanced-research-data-analytics',
    icon: BarChart3,
    category: 'Research Data Analysis',
    description: 'Statistical, computational, and analytical support for research data interpretation, visualization, and presentation of findings.',
    features: [
      'Statistical & Data Analysis',
      'Research Software Assistance',
      'Graphs, Charts & Visualization',
      'Results Interpretation Support'
    ]
  },
  {
    id: '07',
    name: 'Research Methodology',
    path: '/research-methodology-study-design',
    icon: Target,
    category: 'Research Design',
    description: 'Guidance in selecting appropriate research methods, developing study frameworks, and planning systematic research activities.',
    features: [
      'Research Design & Planning',
      'Data Collection Method Guidance',
      'Sampling & Questionnaire Support',
      'Methodology Review & Improvement'
    ]
  },
  {
    id: '08',
    name: 'Citation Support',
    path: '/citation-reference-integrity',
    icon: BookmarkCheck,
    category: 'Academic Referencing',
    description: 'Assistance with organizing, managing, verifying, and formatting academic references according to standard citation guidelines.',
    features: [
      'Reference Formatting & Organization',
      'Citation Style Assistance',
      'Bibliography Review & Verification',
      'Reference Management Support'
    ]
  },
  {
    id: '09',
    name: 'Plagiarism Check',
    path: '/research-originality-academic-integrity-review',
    icon: ShieldAlert,
    category: 'Academic Integrity Review',
    description: 'Academic integrity and originality review services focused on proper attribution, content quality, and responsible research practices.',
    features: [
      'Similarity Report Review',
      'Citation & Attribution Assessment',
      'Originality Improvement Guidance',
      'Academic Integrity Compliance'
    ]
  }
];


const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-slate-50 via-brand-peach/25 to-slate-50 relative overflow-hidden">
      {/* Decorative Ambient Glow Orbs with Brand Orange & Peach */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-10 left-10 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-peach/40 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span>Comprehensive Academic Solutions</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate tracking-tight leading-tight mb-4 font-serif"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          >
            Specialized Services For Scholars & Researchers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base text-brand-slate leading-relaxed max-w-2xl mx-auto font-medium"
          >
            From dissertation inception to final doctoral defense, our experts deliver end-to-end guidance tailored to your university standards.
          </motion.p>
        </div>

        {/* Responsive Grid of Premium Colorful Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {servicesList.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="relative group bg-white hover:bg-gradient-to-br hover:from-white hover:to-brand-peach/30 rounded-3xl p-6 sm:p-7 flex flex-col justify-between border-2 border-slate-200 hover:border-brand-orange shadow-md hover:shadow-2xl hover:shadow-brand-orange/15 transition-all duration-300 overflow-hidden"
              >
                {/* Top Accent Ribbon - Unified Brand Orange */}
                <div
                  className="absolute top-0 inset-x-0 h-1.5 bg-brand-orange transition-all duration-300"
                />

                {/* Corner Radiant Glow on hover */}
                <div
                  className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-brand-orange/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />

                {/* Top Header: ID & High-Contrast Category Badge */}
                <div className="relative z-10 flex items-center justify-between mb-5">
                  <span className="text-xl font-bold text-brand-orange tracking-tight">
                    {service.id}
                  </span>
                  <span
                    className="text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider bg-brand-peach text-brand-orange border border-brand-orange/30"
                  >
                    {service.category}
                  </span>
                </div>

                {/* Icon & Title Row (Heading on Right Side of Icon) */}
                <div className="relative z-10 text-left">
                  <Link
                    to={service.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="flex items-center gap-3.5 mb-3.5 min-h-[56px] group/title cursor-pointer"
                  >
                    <div
                      className="w-10 h-10 shrink-0 rounded-full bg-brand-peach text-brand-orange border border-brand-orange/40 group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-all duration-300"
                    >
                      <Icon className="w-7 h-7" />
                    </div>

                    <h3 
                      className="text-lg sm:text-xl font-bold text-brand-slate tracking-tight leading-snug group-hover:text-brand-orange transition-colors duration-200 font-serif"
                      style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                    >
                      {service.name}
                    </h3>
                  </Link>

                  <p className="text-sm sm:text-base text-brand-slate/85 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Floating Deliverables Box with High-Contrast Dark Text */}
                <div className="relative z-10 bg-slate-50/90 rounded-2xl p-4 border border-slate-200/80 shadow-xs text-left">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-slate/80 block mb-2.5">
                    Key Deliverables
                  </span>
                  <div className="space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-brand-slate font-semibold">
                        <CheckCircle2 className="w-4 h-4 text-brand-orange flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action CTA Button with Single Consistent Brand Color */}
                <div className="relative z-10 pt-3">
                  <Link
                    to={service.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="w-full inline-flex items-center justify-between px-5 py-3.5 rounded-xl font-bold text-sm sm:text-sm shadow-md hover:shadow-xl transition-all duration-300 bg-brand-orange hover:bg-[#ea580c] text-white shadow-brand-orange/25 group/btn hover:scale-[1.02] active:scale-95"
                  >
                    <span className="tracking-wide">Explore Service Details</span>
                    <ArrowRight className="w-4 h-4 text-white group-hover/btn:translate-x-1.5 transition-all duration-200" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;


