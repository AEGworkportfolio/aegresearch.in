import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Sparkles,
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { getFaqsForService } from '../../../data/faqData';

const FaqSection = ({
  service = 'home',
  title,
  subtitle,
  customFaqs
}) => {
  // Fetch service configuration from centralized database
  const serviceConfig = useMemo(() => {
    return getFaqsForService(service);
  }, [service]);

  const effectiveTitle = title || serviceConfig.title;
  const effectiveSubtitle = subtitle || serviceConfig.subtitle;
  const categories = serviceConfig.categories || ['All Questions'];

  const [activeCategory, setActiveCategory] = useState('All Questions');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState(1); // Default open first question

  // Reset filter state when service changes
  useEffect(() => {
    setActiveCategory('All Questions');
    setSearchQuery('');
    setOpenId(1);
  }, [service]);

  // Filtered FAQ list based on category & search query
  const filteredFaqs = useMemo(() => {
    const list = customFaqs || serviceConfig.faqs || [];
    return list.filter((faq) => {
      const matchesCategory =
        activeCategory === 'All Questions' || faq.category === activeCategory;
      
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesQuestion = faq.question.toLowerCase().includes(query);
      const matchesAnswer = faq.answer.toLowerCase().includes(query);
      const matchesHighlights =
        faq.highlights &&
        faq.highlights.some((h) => h.toLowerCase().includes(query));

      return matchesCategory && (matchesQuestion || matchesAnswer || matchesHighlights);
    });
  }, [customFaqs, serviceConfig.faqs, activeCategory, searchQuery]);

  const toggleAccordion = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/thesis-home/contact';
    }
  };

  return (
    <section
      id="faq"
      className="py-20 bg-gradient-to-b from-brand-peach/45 via-brand-peach/25 to-brand-peach/45 relative overflow-hidden border-t border-brand-orange/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-brand-slate tracking-tight leading-tight mb-4 font-serif"
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          >
            {effectiveTitle}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal"
          >
            {effectiveSubtitle}
          </motion.p>
        </div>

        {/* Category Filter Pills (Only rendered if more than 1 category exists) */}
        {categories.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-brand-peach/40 hover:text-brand-orange hover:border-brand-orange/30'
                  }`}
                >
                  {cat}
                </motion.button>
              );
            })}
          </motion.div>
        )}

        {/* FAQ Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm"
            >
              <Sparkles className="w-10 h-10 text-brand-orange mx-auto mb-3 opacity-60" />
              <h3
                className="text-lg font-bold text-brand-slate mb-1 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                No matching questions found
              </h3>
              <p className="text-sm text-slate-500 mb-4">
                Can&apos;t find what you are looking for? Our research advisors are available to answer your questions directly.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All Questions');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-orange text-white text-xs font-bold hover:bg-brand-crimson transition-all shadow-sm cursor-pointer"
              >
                Reset Filters
              </motion.button>
            </motion.div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: (index % 5) * 0.06 }}
                  className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                    isOpen
                      ? 'bg-white border-brand-orange/40 shadow-sm ring-1 ring-brand-orange/20'
                      : 'bg-white border-slate-200 hover:border-brand-orange/30 shadow-xs'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(faq.id)}
                    className={`faq-accordion-btn w-full text-left px-5 sm:px-7 py-5 flex items-center justify-between gap-4 cursor-pointer transition-colors duration-200 ${
                      isOpen ? 'is-open bg-brand-peach' : 'bg-white hover:bg-brand-peach/30'
                    }`}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-brand-orange text-white'
                            : 'bg-brand-peach text-brand-orange'
                        }`}
                      >
                        <span className="text-xs font-bold">
                          {faq.id < 10 ? `0${faq.id}` : faq.id}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-brand-slate transition-colors font-serif"
                            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}>
                          {faq.question}
                        </h3>
                      </div>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-brand-orange text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Content with Framer Motion AnimatePresence */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-4 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-brand-orange/20 bg-white">
                          <p className="text-slate-700 font-normal leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Bottom "Still have questions?" Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 max-w-4xl mx-auto rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-brand-slate via-slate-900 to-brand-slate text-white shadow-xl relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-peach text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                <span>Need Personalized Guidance?</span>
              </div>
              <h4
                className="text-xl sm:text-2xl font-bold font-serif mb-1"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Still have unanswered questions?
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
                Speak directly with our senior research mentors. We offer 1-on-1 confidential consultation to review your dissertation topic, methodology, or draft chapters.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/thesis-home/contact"
                onClick={handleContactClick}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-orange hover:bg-brand-crimson text-white font-bold text-xs sm:text-sm shadow-lg shadow-brand-orange/30 transition-colors cursor-pointer"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/916268558700"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                <span>WhatsApp Now</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
