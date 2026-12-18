import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  ArrowRight,
  BookOpen,
  Users,
} from 'lucide-react';

const Hero = () => {
  const statsData = [
    {
      target: "4,300+",
      label: "Thesis Completed",
      icon: BookOpen,
      iconColor: "text-brand-orange",
      iconBg: "bg-orange-50 border-orange-200/60",
      accentGlow: "from-brand-orange/20",
      badge: "Global Reach"
    },
    {
      target: "15+",
      label: "Years Experience",
      icon: Award,
      iconColor: "text-brand-blue",
      iconBg: "bg-blue-50 border-blue-200/60",
      accentGlow: "from-brand-blue/20",
      badge: "Since 2010"
    },
    {
      target: "98%",
      label: "Client Satisfaction",
      icon: Users,
      iconColor: "text-emerald-600",
      iconBg: "bg-emerald-50 border-emerald-200/60",
      accentGlow: "from-emerald-500/20",
      badge: "Top Rated"
    },
    {
      target: "100%",
      label: "Confidentiality",
      icon: ShieldCheck,
      iconColor: "text-brand-crimson",
      iconBg: "bg-rose-50 border-rose-200/60",
      accentGlow: "from-brand-crimson/20",
      badge: "Safe & Secure"
    }
  ];

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/thesis-home/contact';
    }
  };

  const handleServicesClick = (e) => {
    e.preventDefault();
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/thesis-home/services';
    }
  };

  return (
    <div id="home" className="pt-24 md:pt-32">
      {/* Hero Banner with 1 Static Background Image (No Carousel) */}
      <div className="relative w-full overflow-hidden min-h-[580px] sm:min-h-[620px] lg:min-h-[700px] flex items-center justify-center bg-brand-slate">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-bottom"
          style={{
            backgroundImage: `url(${'/images/hero2.png'})`,
          }}
        />

        {/* Ambient Brand Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/70 to-slate-950/90" />

        {/* Ambient Brand Glow with breathing animation */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.35, 0.2]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-orange/20 blur-[130px] rounded-full pointer-events-none"
        />

        {/* Hero Content */}
        <div className="relative z-10 text-center text-white max-w-4xl w-full px-4 sm:px-6 md:px-8 py-16 sm:py-24">
          
          {/* Heading in Times New Roman */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white drop-shadow-md tracking-tight leading-tight font-serif"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          >
            Professional Thesis &amp; Dissertation Support for PhD and Master&apos;s Students
          </motion.h1>

          {/* Descriptive Text */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 md:mb-10 max-w-2xl text-justify mx-auto text-slate-100 px-3 sm:px-0 leading-relaxed tracking-wide text-sm xs:text-base sm:text-lg md:text-xl font-normal"
          >
            Research Lens is a venture of AEG Consultancy Services Private Limited, formerly known as Assurance Educational Group. We support researchers worldwide with expert guidance in research, simulation, model development, and academic publishing, aligned with international standards of quality and research integrity.
          </motion.p>

          {/* 2 Call to Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center items-center"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/thesis-home/contact"
              onClick={handleContactClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold shadow-xl shadow-brand-orange/30 text-sm sm:text-base text-white bg-brand-orange hover:bg-brand-crimson cursor-pointer transition-colors"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/services"
              onClick={handleServicesClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold shadow-lg text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md cursor-pointer transition-colors"
            >
              <BookOpen className="w-4 h-4 text-brand-peach" />
              <span>Explore Academic Services</span>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Floating Half-Overlapping Premium Stats Cards */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 lg:-mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative bg-white/95 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_40px_-10px_rgba(255,107,53,0.18)] hover:border-brand-orange/40 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Top Subtle Gradient Accent Line that glows on hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Ambient Soft Glow in bottom corner on hover */}
                <div
                  className={`absolute -right-8 -bottom-8 w-28 h-28 rounded-full bg-gradient-to-br ${stat.accentGlow} to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Header row: Icon & Tag */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-xs transition-transform duration-300 group-hover:scale-110 ${stat.iconBg}`}
                  >
                    <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200/60 group-hover:bg-brand-peach/60 group-hover:text-brand-orange group-hover:border-brand-orange/30 transition-colors">
                    {stat.badge}
                  </span>
                </div>

                {/* Stat Numbers & Label */}
                <div>
                  <h3
                    className="text-3xl sm:text-4xl font-extrabold text-brand-slate tracking-tight font-serif mb-1 group-hover:text-brand-orange transition-colors"
                    style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                  >
                    {stat.target}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-slate-800 leading-snug">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Hero;
