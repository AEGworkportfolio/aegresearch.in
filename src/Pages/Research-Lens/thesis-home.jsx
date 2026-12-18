import React from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Hero from '../../Components/ResearchLens/Home/Hero';
// import AcademicTrustBar from '../../Components/ResearchLens/Home/AcademicTrustBar';
import CredibilityPillars from '../../Components/ResearchLens/Home/CredibilityPillars';
import Book from '../../Components/ResearchLens/Home/Book';
import Services from '../../Components/ResearchLens/Home/Services';
import CTASection from '../../Components/ResearchLens/Home/CTASection';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FlowChart from '../../Components/ResearchLens/Home/FlowChart';
import GoogleReviews from '../../Components/ResearchLens/common/GoogleReviews';
import ContactForm from '../../Components/ResearchLens/Home/ContactForm';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const ThesisHomePage = () => {
  return (
    <div>
      <SEO
        title="Best Thesis Writing Services in Bhopal | PhD & MTech Thesis Writing"
        description="Assurance Education Group provides the best thesis writing services in Bhopal, MTech thesis writing, PhD thesis writing help, paper writing, plagiarism check, SCI & Scopus paper publication."
        keywords={[
          "best thesis writing services in bhopal",
          "Mtech Thesis Writing",
          "PhD Thesis writing service and help",
          "Paper Writing Bhopal",
          "Plagiarism Check Bhopal",
          "Review paper writing bhopal",
          "Research paper writing and publication",
          "SCI paper writing bhopal",
          "Scopus paper writing bhopal"
        ]}
        canonicalPath="/thesis-home"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Thesis Writing Services", path: "/thesis-home" }
        ]}
        schemaData={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Thesis Writing Services in Bhopal",
          "serviceType": "Thesis writing, paper writing and research paper publication",
          "provider": { "@id": "https://aegresearch.in/#organization" },
          "areaServed": { "@type": "City", "name": "Bhopal" },
          "description": "Best thesis writing services in Bhopal by Assurance Education Group - thesis writing, paper writing, SCI research paper guidance, research paper publication, SCI paper publication and Scopus paper publication.",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Thesis and Publication Services",
            "itemListElement": [
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Thesis Writing" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Paper Writing" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SCI Research Paper Guidance" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Research Paper Publication" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SCI Paper Publication" } },
              { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Scopus Paper Publication" } }
            ]
          }
        }}
      />

      {/* Primary Navigation Header */}
      <Header />

      <main className="flex-grow">
        {/* 1. Hero Section (Academic Visual, Institutional Badge, Dual CTAs, Floating Stats) */}
        <Hero />

        {/* 2. Global Scholarly Indexing & Ethical Standards Bar */}
        {/* <AcademicTrustBar /> */}

        {/* 3. High-Impact Free Topic & Methodology Consultation Banner */}
        <CTASection />

        {/* 4. Interactive 3D Thesis & Dissertation Chapter Architecture */}
        <motion.section
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50/70 to-white relative overflow-hidden border-b border-slate-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-peach border border-brand-orange/40 text-brand-orange text-xs sm:text-sm font-bold tracking-wide uppercase shadow-xs mb-4"
            >
              <Compass className="w-4 h-4 text-brand-orange" />
              <span>Interactive Chapter Architecture</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-slate tracking-tight font-serif mb-4"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Explore Our Research &amp; Thesis Framework
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto font-normal leading-relaxed"
            >
              Flip through the foundational chapters of an internationally defensible doctoral dissertation from research questions to literature matrices, empirical methodologies, analytical findings, and oral defense conclusions.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center items-center"
          >
            <Book />
          </motion.div>
        </motion.section>

        {/* 5. Specialized Flagship Services (9 Academic Service Cards) */}
        <div id="services">
          <Services />
        </div>

        {/* 6. Phased Research Lifecycle FlowChart */}
        <FlowChart />

        {/* 7. The 4 Institutional Pillars of Academic Credibility (Why Research Lens) */}
        <CredibilityPillars />

        {/* 8. Verified Google Reviews & Scholar Testimonials */}
        <GoogleReviews />

        {/* 9. Direct Academic Consultation Booking Intake Portal */}
        <div id="contact" className="w-full scroll-mt-24">
          <ContactForm />
        </div>

        {/* 10. Frequently Asked Questions with Brand Peach Accordion */}
        <FaqSection />
      </main>

      {/* Global Academic Footer */}
      <Footer />

      {/* Floating Quick Consultation Action Badge */}
      <motion.a
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        href="https://docs.google.com/forms/d/e/1FAIpQLSeHeauxibJQo0Vk_jJP2MI2U_Vz2oAK8uuUBZqkihljTOBf1Q/viewform?usp=send_form"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-50 bottom-5 right-5 inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold text-white bg-brand-orange hover:bg-brand-crimson shadow-2xl shadow-brand-orange/40 transition-colors border-2 border-white/30 cursor-pointer"
        aria-label="Register"
      >
        <span>Register</span>
      </motion.a>
    </div>
  );
};

export default ThesisHomePage;
