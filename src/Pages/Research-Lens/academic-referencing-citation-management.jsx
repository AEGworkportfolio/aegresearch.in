import React from 'react';
import {
  BookmarkCheck,
  Search,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Clock,
  Check,
  Link2,
  FolderSync,
  Layers,
} from 'lucide-react';
import Header from '../../Components/ResearchLens/common/Header';
import Footer from '../../Components/ResearchLens/common/footer';
import SEO from '../../Components/common/SEO';
import FaqSection from '../../Components/ResearchLens/common/faqsection';

const CITATION_SERVICES = [
  {
    icon: BookmarkCheck,
    title: '100% In-Text to Bibliography Cross-Audit',
    description:
      'Rigorous line-by-line verification ensuring that every author-year or numbered citation in chapters 1-5 has an exact matching entry in the concluding reference list.',
    tag: 'Phase 1'
  },
  {
    icon: Search,
    title: 'Orphan & Ghost Citation Elimination',
    description:
      'Locating and resolving "orphan citations" (cited in body text but omitted in references) and "ghost references" (listed in bibliography but never cited).',
    tag: 'Phase 1'
  },
  {
    icon: Link2,
    title: 'Crossref DOI & Permanent Link Verification',
    description:
      'Validating every Digital Object Identifier (DOI) against Crossref databases and embedding active, authenticated hyperlinks for examiner verification.',
    tag: 'Phase 2'
  },
  {
    icon: FolderSync,
    title: 'Zotero, Mendeley & EndNote Library Sync',
    description:
      'Cleaning and structuring your digital reference database, tagging metadata, eliminating duplicates, and exporting verified .bib, .ris, or XML library files.',
    tag: 'Phase 2'
  },
  {
    icon: Layers,
    title: 'Multi-Manual Style Formatting & Compliance',
    description:
      'Strict alignment with APA 7th Edition, IEEE, Harvard Cite Them Right, Chicago 17th, Vancouver, MLA 9th, Springer, or university-custom thesis templates.',
    tag: 'Phase 3'
  },
  {
    icon: ShieldCheck,
    title: 'Retracted Paper & Predatory Journal Screen',
    description:
      'Screening your bibliography against Retraction Watch and Beall’s list to ensure no retracted, fraudulent, or predatory journal sources compromise your thesis.',
    tag: 'Phase 3'
  }
];

const CITATION_STAGES = [
  {
    number: '01',
    icon: Search,
    stage: 'Extraction & Discrepancy Screening',
    tagline: 'Comprehensive Reference Audit',
    points: [
      'Extracting all in-text parenthetical and narrative citations across all chapters',
      'Generating an automated discrepancy report of missing and duplicate sources',
      'Flagging misspelled author surnames and mismatched publication dates'
    ]
  },
  {
    number: '02',
    icon: Link2,
    stage: 'Crossref DOI & Metadata Verification',
    tagline: 'Primary Source Authentication',
    points: [
      'Querying Crossref and PubMed APIs to retrieve official publisher metadata',
      'Appending active, permanent https://doi.org/ links for all peer-reviewed papers',
      'Correcting volume numbers, issue numbers, and exact page ranges'
    ]
  },
  {
    number: '03',
    icon: FolderSync,
    stage: 'Reference Manager Database Cleanup',
    tagline: 'Digital Library Standardization',
    points: [
      'Deduplicating references and standardizing journal titles and author conventions',
      'Building organized collections in Zotero, Mendeley, or EndNote',
      'Exporting clean BibTeX (.bib) or EndNote (.ris) database archives'
    ]
  },
  {
    number: '04',
    icon: BookmarkCheck,
    stage: 'Style Formatting & Final Harmonization',
    tagline: 'Examiner-Ready Bibliography',
    points: [
      'Formatting hanging indents, italics, and punctuation per target citation manual',
      'Final verification check with Turnitin similarity bibliography exclusion rules',
      'Delivering clean document with clickable in-text citation hyperlinks'
    ]
  }
];

const CITATION_APPROACH_PILLARS = [
  {
    step: '01',
    icon: BookmarkCheck,
    badge: 'Step 01 • Zero Discrepancies',
    title: 'Eliminating the #1 Examiner Complaint',
    desc: 'External thesis examiners routinely fail or delay thesis submissions due to citation mismatches. We guarantee a 100% match between every in-text citation and the final bibliography, leaving no room for negative examiner commentary.',
    highlight: 'Zero Mismatched or Missing Citations Guaranteed'
  },
  {
    step: '02',
    icon: Link2,
    badge: 'Step 02 • Crossref Verified DOIs',
    title: 'Verified DOI & Link Resolution',
    desc: 'Broken URLs frustrate academic reviewers. We validate every digital object identifier against the Crossref international registry, guaranteeing that every link opens the authentic publisher source.',
    highlight: '100% Crossref Verified DOIs with Active Hyperlinks'
  },
  {
    step: '03',
    icon: ShieldCheck,
    badge: 'Step 03 • Predatory & Retracted Source Screen',
    title: 'Protecting Your Academic Integrity',
    desc: 'Accidentally citing a retracted study or a paper from a predatory journal can invalidate your experimental rationale. We cross-reference your sources against Retraction Watch to safeguard your thesis.',
    highlight: 'Retraction Watch & Predatory Publishing Screening'
  },
  {
    step: '04',
    icon: FolderSync,
    badge: 'Step 04 • Reference Manager Ready',
    title: 'Turnkey Zotero & EndNote Databases',
    desc: 'We don’t just deliver a static Word document bibliography. You receive a structured, fully populated Zotero, Mendeley, or EndNote digital library (.bib / .ris) that you can maintain throughout your academic career.',
    highlight: 'Clean Zotero, Mendeley & EndNote Database Archives'
  },
  {
    step: '05',
    icon: Layers,
    badge: 'Step 05 • Strict Manual Alignment',
    title: 'Mastery of APA, IEEE, Harvard & Chicago',
    desc: 'Whether your faculty mandates APA 7th Edition (with hanging indents and up to 20 authors) or IEEE (bracketed numbers sorted chronologically), our formatting strictly aligns with official publication manuals.',
    highlight: 'Precision Formatting per APA 7, IEEE, Harvard & Chicago'
  }
];

const CITATION_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Submit Thesis & Current References',
    desc: 'Send your full thesis manuscript or chapters, existing reference list, and your university’s mandatory citation style manual.'
  },
  {
    step: '02',
    title: 'Automated Discrepancy Audit',
    desc: 'We generate an initial diagnostic audit highlighting orphan citations, missing publisher details, and invalid links.'
  },
  {
    step: '03',
    title: 'Metadata Enrichment & Style Formatting',
    desc: 'Our bibliographers query Crossref, repair metadata, standardize entries, and format every citation to style guidelines.'
  },
  {
    step: '04',
    title: 'Receive Harmonized File & Library',
    desc: 'Download your updated manuscript with hyperlinked citations, verified bibliography, and exported Zotero/EndNote library files.'
  }
];

const AcademicReferencingCitationManagement = () => {
  const handleContactClick = (e) => {
    e.preventDefault();
    window.location.href = '/thesis-home/contact';
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const section = document.getElementById('citation-services');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-slate selection:bg-brand-orange selection:text-white">
      <SEO
        title="Academic Referencing & Citation Management | APA, IEEE, Harvard Integrity"
        description="Eliminate citation errors and orphan references. Research Lens provides comprehensive in-text bibliography cross-auditing, Crossref DOI verification, and Zotero/EndNote library cleanup."
        canonicalPath="/citation-reference-integrity"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Research Lens', path: '/thesis-home' },
          { name: 'Citation & Reference Integrity', path: '/citation-reference-integrity' }
        ]}
      />

      {/* Navigation Header */}
      <Header />

      <main className="flex-grow pt-20 md:pt-28">
        {/* ========================================================
            SECTION 1: HERO SECTION (HALF SCREEN WITH LIBRARY ARCHIVE BACKGROUND)
            ======================================================== */}
        <section className="relative overflow-hidden min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] flex items-center justify-center bg-slate-950">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1920&q=85')`
            }}
          />
          <div className="absolute inset-0 bg-slate-950/75" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-brand-orange/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14 text-center text-white">
            <h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-4 font-serif drop-shadow-md"
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            >
              Academic Referencing & Citation Management Integrity
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-light mb-6">
              Ensure 100% concordance between in-text citations and your bibliography. Crossref-validate DOIs, eliminate orphan sources, and format flawlessly to APA, IEEE, Harvard, or Chicago styles.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
              >
                <span>Request Citation Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleScrollToServices}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Explore Citation Styles</span>
              </button>
            </div>
          </div>
        </section>


        {/* ========================================================
            SECTION 2: COMPREHENSIVE CITATION SERVICES (6 CARDS)
            ======================================================== */}
        <section id="citation-services" className="py-16 sm:py-20 bg-slate-50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bibliographic Capabilities</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Comprehensive Referencing & Citation Services
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From fixing broken DOIs and resolving orphan citations to syncing your digital library in Zotero, we ensure your thesis bibliography meets the most stringent international standards.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {CITATION_SERVICES.map((srv, idx) => {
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
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-sm font-semibold bg-orange-50 text-brand-orange border border-orange-100 mb-3">
                        {srv.tag}
                      </span>
                      <p className="text-slate-600 text-sm sm:text-sm leading-relaxed mb-6">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>Audit & Harmonization Pipeline</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                The 4-Stage Citation Integrity Process
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A rigorous, multi-point verification workflow ensuring total accuracy, verified DOI linkages, and style manual compliance.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-brand-orange via-brand-peach to-brand-orange/40 z-0" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {CITATION_STAGES.map((stg, i) => {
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
                          <span className="text-sm font-bold px-2.5 py-1 rounded-full bg-orange-50 text-brand-orange border border-orange-100">
                            Stage {stg.number}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-brand-slate mb-1">
                          {stg.stage}
                        </h3>
                        <p className="text-sm font-semibold text-brand-orange mb-4">
                          {stg.tagline}
                        </p>
                        <ul className="space-y-2 mb-6 text-sm text-slate-600">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Quality Benchmarks</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                A Structured and Scholarly Approach to Reference Integrity
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Why doctoral scholars and academic authors rely on Research Lens to ensure total bibliographic perfection before submission.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-brand-orange via-brand-orange/60 to-brand-peach -translate-x-1/2 hidden sm:block" />

              <div className="space-y-12 sm:space-y-16">
                {CITATION_APPROACH_PILLARS.map((item, idx) => {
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
                          className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-sm font-bold bg-orange-50 text-brand-orange border border-orange-100 mb-2 ${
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
                        <p className="text-slate-600 text-sm sm:text-sm leading-relaxed mb-3">
                          {item.desc}
                        </p>
                        <div
                          className={`inline-flex items-center gap-1.5 text-sm font-semibold text-brand-orange bg-orange-50/80 px-3 py-1 rounded-md border border-orange-100 ${
                            isEven ? 'sm:ml-auto' : ''
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{item.highlight}</span>
                        </div>
                      </div>

                      <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white border-2 border-brand-orange shadow-md flex items-center justify-center z-10">
                        <span className="text-sm font-extrabold text-brand-orange">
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-peach border border-brand-orange/30 text-brand-orange text-sm font-bold tracking-wide uppercase mb-3">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Audit Process</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-slate tracking-tight mb-4 font-serif"
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              >
                Four Steps to Flawless Academic Citations
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                From initial document submission to receiving a verified bibliography and synchronized digital reference library.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CITATION_PROCESS_STEPS.map((step, sIdx) => (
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
                  <p className="text-sm text-slate-600 leading-relaxed">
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
        <FaqSection service="citation-referencing" />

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
              Never Lose Marks to Disorganized Academic Citations
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Submit your manuscript today for an automated discrepancy audit and comprehensive citation formatting quote.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-brand-orange text-white text-sm font-semibold hover:bg-orange-600 transition-all duration-200 shadow-lg active:scale-95"
              >
                <span>Request Free Citation Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:+916268558700"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-xs border border-white/20 transition-all duration-200"
              >
                <span>Call Reference Desk: +91 6268558700</span>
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

export default AcademicReferencingCitationManagement;
