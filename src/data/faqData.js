/**
 * Research Lens FAQ Database organized by Service Page
 * 
 * Each service entry defines:
 * - title: Heading for the FAQ section
 * - subtitle: Explanatory paragraph below the title
 * - categories: Array of category filter tags
 * - faqs: Array of FAQ items with id, question, answer, category, and optional highlights
 */

export const FAQS_BY_SERVICE = {
  // ========================================================
  // 1. HOME / GENERAL RESEARCH LENS FAQS
  // ========================================================
  home: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about our research guidance, thesis drafting, plagiarism removal, research methodologies, and publication assistance.',
    categories: [
      'All Questions',
      'Thesis & Dissertation',
      'Plagiarism & AI',
      'Data Analysis & Tools',
      'Timeline & Delivery',
      'Publishing & Indexing'
    ],
    faqs: [
      {
        id: 1,
        category: 'Thesis & Dissertation',
        question: 'Which research domains and university guidelines do you support?',
        answer:
          'We support research across Computer Science, AI/ML, Electronics, Mechanical, Civil, Management, Biotechnology, Pharmacy, and Social Sciences. Every thesis and dissertation is formatted precisely according to your university or institute guidelines (IEEE, APA 7, Harvard, Chicago, Springer, Elsevier, or custom university formats).',
      },
      {
        id: 2,
        category: 'Plagiarism & AI',
        question: 'How do you guarantee 100% plagiarism-free and AI-free content?',
        answer:
          'Every chapter is drafted from scratch by subject-matter experts using authentic literature and your experimental datasets. We run rigorous verification through licensed Turnitin software and provide a certified similarity report (<10% similarity). We also scrub AI signatures to ensure 0% AI detection across Turnitin AI and GPTZero without depositing drafts into public repositories.',
      },
      {
        id: 3,
        category: 'Timeline & Delivery',
        question: 'What is the typical turnaround time for a complete PhD thesis or proposal?',
        answer:
          'A full PhD thesis typically takes between 4 to 8 weeks, delivered phase-by-phase in chapter milestones (e.g., Chapter 1-2 first) so you can review each section with your research guide. For urgent university submission deadlines, we offer an expedited fast-track route (2 to 3 weeks). Research proposals and synopses are typically finalized within 5 to 7 days.',
      },
      {
        id: 4,
        category: 'Data Analysis & Tools',
        question: 'Do you assist with statistical modeling and simulation software (MATLAB, Python, SPSS)?',
        answer:
          'Yes. Our technical lab experts implement real simulations and empirical analyses using MATLAB, Python, R, SPSS, AMOS, SmartPLS (SEM), ANSYS, CST Studio, and NS3. You receive fully commented source code, dataset files, high-resolution figures, and formatted interpretation tables ready for thesis integration.',
      },
      {
        id: 5,
        category: 'Revisions & Defense',
        question: 'What happens if my guide or university review committee requests revisions?',
        answer:
          'We provide unlimited revision support based on supervisor feedback and Doctoral Review Committee (DRC/RDC) comments. Our academic team updates the manuscript, refines methodology arguments, or re-runs analysis until your guide approves the submission for final defense.',
      },
      {
        id: 6,
        category: 'Confidentiality & Ethics',
        question: 'Is my research concept, proprietary data, and identity kept strictly confidential?',
        answer:
          'Absolutely. We adhere to stringent non-disclosure policies (NDA). Your research data, concept notes, institutional affiliations, and drafts are stored in encrypted environments and are never reused, resold, or deposited into public repositories or institutional databases.',
        highlights: ['Legally Binding NDA', 'Encrypted Storage', '100% Data Ownership']
      },
      {
        id: 7,
        category: 'Publishing & Indexing',
        question: 'Can you assist with publishing in SCI, SCIE, Scopus, and UGC-CARE journals?',
        answer:
          'Yes, we provide complete manuscript preparation, target journal selection (indexing verification via Scopus/Web of Science databases), cover letter drafting, formatting to author guidelines, and structured point-by-point response formulation for peer-review comments.',
        highlights: ['Scopus & Web of Science', 'Peer-Review Rebuttals', 'Journal Matching']
      },
      {
        id: 8,
        category: 'Thesis & Dissertation',
        question: 'Can I get help with only specific chapters (e.g. Methodology or Literature Review)?',
        answer:
          'Yes, our services are modular. You can opt for end-to-end complete thesis drafting, or engage our experts exclusively for Chapter 2 (Literature Review Matrix), Chapter 3 (Methodology & Architecture), or Chapter 4 (Results, Statistical Analysis & Discussion).',
        highlights: ['Modular Engagement', 'Specific Chapter Guidance', 'Custom Scope']
      }
    ]
  },

  // ========================================================
  // 2. DISSERTATION DEVELOPMENT & GUIDANCE FAQS
  // ========================================================
  'dissertation-development': {
    title: 'Frequently Asked Questions',
    subtitle: 'Common questions regarding our structured dissertation development, methodology planning, and academic guidance.',
    categories: [
      'All Questions',
      'Scope & Topics',
      'Methodology & Analysis',
      'Editing & Standards',
      'Pricing & Policies'
    ],
    faqs: [
      {
        id: 1,
        category: 'Scope & Topics',
        question: 'What is dissertation development and guidance?',
        answer:
          'It is structured support for planning, organizing, reviewing, and improving a dissertation, from initial research ideas to final document preparation.',
        highlights: ['Structured Guidance', 'Proposal to Final Draft', 'Academic Mentorship']
      },
      {
        id: 2,
        category: 'Scope & Topics',
        question: "Do you support both Master's and PhD scholars?",
        answer:
          "Yes. Guidance can be tailored to Master's and doctoral research requirements, depending on the subject and requested service.",
        highlights: ["Master's & PhD", "Tailored Support", "Subject-Specific"]
      },
      {
        id: 3,
        category: 'Scope & Topics',
        question: 'Can you help me choose a dissertation topic?',
        answer:
          'Yes. Topic consultation can help you refine your interests, assess feasibility, define a research problem, and establish clear objectives.',
        highlights: ['Feasibility Analysis', 'Problem Definition', 'Clear Objectives']
      },
      {
        id: 4,
        category: 'Methodology & Analysis',
        question: 'Do you provide research methodology guidance?',
        answer:
          'Yes. Support may include research design, sampling, data collection, analytical planning, and selection of appropriate methods.',
        highlights: ['Sampling & Design', 'Data Collection', 'Method Selection']
      },
      {
        id: 5,
        category: 'Methodology & Analysis',
        question: 'Can you help with data analysis?',
        answer:
          'Research Lens can discuss suitable analytical approaches and provide guidance on data preparation, interpretation, and presentation, subject to the project scope and available expertise.',
        highlights: ['Analytical Methods', 'Data Preparation', 'Interpretation & Charts']
      },
      {
        id: 6,
        category: 'Editing & Standards',
        question: 'Can you review and format my dissertation?',
        answer:
          'Yes. Editing and review services may cover structure, clarity, referencing, formatting, and alignment with the guidelines you provide.',
        highlights: ['Formatting Checks', 'Citation Consistency', 'Guideline Compliance']
      },
      {
        id: 7,
        category: 'Pricing & Policies',
        question: 'How much does dissertation guidance cost?',
        answer:
          'Fees depend on the research stage, subject complexity, scope of support, and expected deliverables. The proposed scope and charges should be confirmed before work begins.',
        highlights: ['Transparent Quotes', 'Milestone-Based Fees', 'No Hidden Charges']
      },
      {
        id: 8,
        category: 'Pricing & Policies',
        question: 'Will my dissertation be accepted by my university?',
        answer:
          "Acceptance depends on your institution's rules, research quality, supervisor feedback, and assessment criteria. No service can guarantee academic approval or a particular result.",
        highlights: ['Institutional Alignment', 'Supervisor Feedback Support', 'Academic Integrity']
      }
    ]
  },

  // ========================================================
  // 3. PROFESSIONAL THESIS ASSISTANCE FAQS
  // ========================================================
  'thesis-assistance': {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about our professional thesis assistance, chapter-wise deliverables, methodology design, and defense preparation.',
    categories: [
      'All Questions',
      'Thesis Scopes',
      'Methodology & Data',
      'Formatting & Integrity',
      'Revisions & Defense'
    ],
    faqs: [
      {
        id: 1,
        category: 'Thesis Scopes',
        question: 'What is included in Professional Thesis Assistance?',
        answer:
          'Our thesis assistance is a comprehensive, mentor-led service covering topic refinement, synopsis formulation, literature review matrix, research methodology design, statistical/computational data analysis, chapter-by-chapter drafting, citation auditing, and viva defense preparation.',
        highlights: ['Full Thesis Lifecycle', 'Chapter-wise Guidance', 'PhD Mentors']
      },
      {
        id: 2,
        category: 'Thesis Scopes',
        question: "Do you assist with Master's, MTech, MBA, and PhD level theses?",
        answer:
          "Yes. We have dedicated subject panels tailored specifically to the structural and methodological expectations of Master's theses (MSc, MTech, MS, MBA) as well as advanced doctoral (PhD) dissertations across STEM, Management, and Social Sciences.",
        highlights: ['Master’s & Doctoral', 'Discipline-Specific', 'Global Universities']
      },
      {
        id: 3,
        category: 'Methodology & Data',
        question: 'How do you support complex data analysis and simulation models?',
        answer:
          'Our data scientists and lab experts assist with real simulations and empirical tests using MATLAB, Python, R, SPSS, AMOS, SmartPLS (SEM), STATA, and NVivo. You receive complete dataset files, runnable code scripts, and formatted interpretation tables ready for Chapter 4.',
        highlights: ['Runable Code & Scripts', 'SPSS / R / Python / MATLAB', 'Formatted Tables & Charts']
      },
      {
        id: 4,
        category: 'Formatting & Integrity',
        question: 'How do you ensure my thesis complies with university guidelines and citation manuals?',
        answer:
          'Every draft is formatted strictly against your university\'s prescribed manual of style (APA 7, IEEE, Harvard, Chicago, Vancouver, Springer, or custom university guidelines). We verify margins, heading hierarchies, caption styles, mathematical equations, and reference list accuracy.',
        highlights: ['University Style Guide', 'Citation Accuracy', 'Turnitin Certified']
      },
      {
        id: 5,
        category: 'Formatting & Integrity',
        question: 'Is my thesis research verified for plagiarism and AI similarity?',
        answer:
          'Yes. All academic drafting and guidance emphasize 100% author-led originality. Every chapter undergoes verification through licensed Turnitin software with a certified similarity report (<10%) and 0% AI detection without depositing your work into public repositories.',
        highlights: ['Turnitin Verified (<10%)', 'Zero AI Detection', 'No Repository Deposit']
      },
      {
        id: 6,
        category: 'Revisions & Defense',
        question: 'What if my research supervisor or DRC committee requests revisions?',
        answer:
          'We provide complete, iterative revision support based on supervisor feedback and Doctoral Review Committee (DRC/RDC) recommendations. Our mentors work closely with you to address reviewer comments until your thesis is formally approved for defense.',
        highlights: ['Iterative Revisions', 'Supervisor Comment Tracking', 'DRC Approval Support']
      },
      {
        id: 7,
        category: 'Revisions & Defense',
        question: 'Do you help prepare for the Viva Voce / Thesis Defense?',
        answer:
          'Yes. We conduct mock defense sessions, prepare professional PowerPoint presentation decks (25-35 slides), and provide anticipated examiner defense questions with structured answers to build your confidence before the panel.',
        highlights: ['Mock Viva Sessions', 'Defense Slide Deck', 'Anticipated Q&A']
      },
      {
        id: 8,
        category: 'Thesis Scopes',
        question: 'Can I request assistance for only specific thesis chapters?',
        answer:
          'Yes. Our engagement is completely modular. You can opt for end-to-end guidance from Chapter 1 to 5, or request specialized support for individual chapters such as the Literature Review, Methodology Framework, or Statistical Analysis & Findings.',
        highlights: ['Modular Engagement', 'Chapter-wise Flexibility', 'Transparent Milestones']
      }
    ]
  },

  // ========================================================
  // 4. THESIS WRITING SERVICES FAQS
  // ========================================================
  'thesis-writing': {
    title: 'Thesis Writing Services FAQs',
    subtitle: 'Key questions about our comprehensive thesis drafting, chapter-by-chapter delivery, and doctoral research formulation.',
    categories: ['All Questions', 'Chapter Deliverables', 'Turnaround', 'Revisions'],
    faqs: [
      {
        id: 1,
        category: 'Chapter Deliverables',
        question: 'How is a PhD thesis delivered to me?',
        answer:
          'We follow a phased milestone model. Each chapter is delivered sequentially (e.g. Introduction first, followed by Literature Review and Methodology) so you can review the content, submit it to your research guide, and incorporate feedback incrementally.',
        highlights: ['Sequential Delivery', 'Incremental Feedback', 'Quality Controlled']
      },
      {
        id: 2,
        category: 'Chapter Deliverables',
        question: 'Are simulation code and raw data files included with the thesis?',
        answer:
          'Yes, for engineering and scientific disciplines, all raw simulation code (MATLAB, Python, NS3, ANSYS) and raw statistical files (SPSS .sav, Excel datasets) are provided with complete instructions on how to replicate the findings.',
        highlights: ['Full Source Code', 'Dataset Files', 'Replication Guides']
      },
      {
        id: 3,
        category: 'Turnaround',
        question: 'Can you handle urgent deadlines for thesis submission?',
        answer:
          'Yes, we offer express fast-track tracks for researchers facing imminent university deadlines, deploying a dedicated team of doctoral mentors to meet your timeline without compromising academic rigor.',
        highlights: ['Fast-Track Available', 'Dedicated Doctoral Team', 'Guaranteed Timelines']
      },
      {
        id: 4,
        category: 'Revisions',
        question: 'What if my research supervisor requests major changes to the chapters?',
        answer:
          'We provide full revision support until your guide approves the thesis. Revisions based on your guide’s comments are carried out promptly at no additional cost within the agreed project scope.',
        highlights: ['Full Revision Support', 'Guide Alignment', 'Scope Protected']
      }
    ]
  },

  // ========================================================
  // 4. RESEARCH PROPOSAL & SYNOPSIS FAQS
  // ========================================================
  'research-proposal': {
    title: 'Research Proposal Guidance FAQs',
    subtitle: 'Frequently asked questions regarding research problem formulation, synopsis drafting, and institutional committee approval.',
    categories: ['All Questions', 'Proposal Structure', 'Topic Feasibility', 'Timeline'],
    faqs: [
      {
        id: 1,
        category: 'Proposal Structure',
        question: 'What is included in a Research Proposal package?',
        answer:
          'A standard research proposal includes background of the study, well-defined problem statement, research questions and objectives, comprehensive literature gap analysis, proposed methodology, expected outcomes, and preliminary bibliography in your required citation style.',
        highlights: ['Problem Formulation', 'Literature Gap Matrix', 'Methodological Blueprint']
      },
      {
        id: 2,
        category: 'Topic Feasibility',
        question: 'How do you ensure my proposal topic is feasible for a PhD?',
        answer:
          'Our mentors evaluate recent peer-reviewed publications from Scopus and Web of Science databases to verify that the proposed topic addresses an unaddressed research gap, has accessible data or simulation tools, and can realistically be completed within your university timeline.',
        highlights: ['Database Cross-Check', 'Gap Verification', 'Resource Feasibility']
      },
      {
        id: 3,
        category: 'Timeline',
        question: 'How quickly can I receive a complete research synopsis?',
        answer:
          'A complete, high-quality research synopsis is typically finalized within 5 to 7 business days, with draft review stages to ensure your inputs and preferences are accurately reflected.',
        highlights: ['5-7 Business Days', 'Draft Review Stages', 'Express Option Available']
      }
    ]
  },

  // ========================================================
  // 5. DATA ANALYSIS & STATISTICAL MODELING FAQS
  // ========================================================
  'research-data-analysis': {
    title: 'Data Analysis & Statistical Support FAQs',
    subtitle: 'Questions on statistical methods, software implementation (SPSS, Python, R, MATLAB), and result visualization.',
    categories: ['All Questions', 'Software & Tools', 'Statistical Tests', 'Interpretation'],
    faqs: [
      {
        id: 1,
        category: 'Software & Tools',
        question: 'Which statistical software packages do you support?',
        answer:
          'We support IBM SPSS, SmartPLS (PLS-SEM), AMOS (CB-SEM), STATA, R, Python (Pandas/Scikit-learn), MATLAB, GraphPad Prism, and NVivo for qualitative research.',
        highlights: ['SPSS & SmartPLS', 'R & Python', 'AMOS & STATA']
      },
      {
        id: 2,
        category: 'Statistical Tests',
        question: 'What statistical tests can you run for my hypothesis testing?',
        answer:
          'We cover descriptive statistics, normality tests, t-tests, ANOVA/MANOVA, multiple regression, logistic regression, structural equation modeling (SEM), mediation and moderation analysis, factor analysis (EFA/CFA), and time-series econometrics.',
        highlights: ['Regression & SEM', 'ANOVA & T-Tests', 'Mediation/Moderation']
      },
      {
        id: 3,
        category: 'Interpretation',
        question: 'Do you provide the written interpretation or only raw output tables?',
        answer:
          'You receive both: the original software output log/data file, high-resolution publication-ready vector charts, and comprehensive narrative text interpreting the statistical results in academic APA/IEEE format for your Chapter 4.',
        highlights: ['APA/IEEE Tables', 'Vector Charts', 'Narrative Interpretation']
      }
    ]
  },

  // ========================================================
  // 6. EDITING, PROOFREADING & FORMATTING FAQS
  // ========================================================
  'academic-editing-proofreading': {
    title: 'Academic Editing & Proofreading FAQs',
    subtitle: 'Inquiries regarding linguistic polish, formatting alignment, citation checks, and submission compliance.',
    categories: ['All Questions', 'Editing Scope', 'Citation Styles', 'Turnaround'],
    faqs: [
      {
        id: 1,
        category: 'Editing Scope',
        question: 'What is the difference between proofreading and substantive academic editing?',
        answer:
          'Proofreading focuses on eliminating spelling, punctuation, and grammatical errors. Substantive academic editing also improves academic tone, sentence flow, structural argumentation, terminology consistency, and alignment with journal/university author guidelines.',
        highlights: ['Grammar & Syntax', 'Scholarly Flow', 'Structural Coherence']
      },
      {
        id: 2,
        category: 'Citation Styles',
        question: 'Which referencing and citation styles can you format my document to?',
        answer:
          'We support APA 7th Edition, IEEE, Harvard, Chicago/Turabian, Vancouver, MLA 9, Springer, and Elsevier styles, along with custom institutional thesis formatting templates.',
        highlights: ['APA 7 & IEEE', 'Harvard & Chicago', 'Vancouver & Custom']
      },
      {
        id: 3,
        category: 'Turnaround',
        question: 'Do you provide tracked changes so I can see what was edited?',
        answer:
          'Yes, you receive two copies of your document: a "Track Changes" version showing every modification and editorial comment, and a clean, final publication-ready version ready for submission.',
        highlights: ['Track Changes File', 'Clean Submission File', 'Editorial Notes']
      }
    ]
  },

  // ========================================================
  // 7. PLAGIARISM & AI REMOVAL FAQS
  // ========================================================
  'ai-removal-plagiarism-fixing': {
    title: 'Plagiarism & AI Removal FAQs',
    subtitle: 'Questions on Turnitin similarity reduction, AI signature rewriting, and repository safety.',
    categories: ['All Questions', 'Turnitin Verification', 'AI Detection', 'Safety'],
    faqs: [
      {
        id: 1,
        category: 'Turnitin Verification',
        question: 'How do you check for plagiarism without risking repository storage?',
        answer:
          'We utilize licensed instructor-level Turnitin accounts configured strictly with "No Repository" settings. This ensures your manuscript is thoroughly checked against billions of publications and web pages without being added to the database, preventing accidental self-plagiarism flags upon your university submission.',
        highlights: ['No-Repository Safe', 'Instructor-Level Turnitin', 'Zero Self-Plagiarism Risk']
      },
      {
        id: 2,
        category: 'AI Detection',
        question: 'Can you rewrite sections flagged by AI detectors like Turnitin AI or GPTZero?',
        answer:
          'Yes, our expert human subject specialists meticulously rewrite and restructure flagged text, infusing nuanced academic reasoning, authentic scholarly citations, and domain-specific terminology that completely eliminates AI detection markers while preserving technical equations.',
        highlights: ['100% Human Rewriting', 'Preserves Technical Math', '0% AI Detection Guaranteed']
      },
      {
        id: 3,
        category: 'Turnaround',
        question: 'What similarity index percentage can you achieve?',
        answer:
          'We guarantee bringing the Turnitin similarity index below 10% (or your university-specified threshold, e.g. <5%), and provide a certified Turnitin PDF report confirming the clean result.',
        highlights: ['<10% Guaranteed', 'Certified PDF Report', 'University Compliant']
      }
    ]
  },

  // ========================================================
  // 8. DEFENSE & VIVA-VOCE PREPARATION FAQS
  // ========================================================
  'defense-preparation': {
    title: 'Viva-Voce & Defense Preparation FAQs',
    subtitle: 'Frequently asked questions about mock committee rehearsals, presentation slide decks, and examiner question dossiers.',
    categories: ['All Questions', 'Mock Rehearsals', 'Slide Decks', 'Examiner Questions'],
    faqs: [
      {
        id: 1,
        category: 'Mock Rehearsals',
        question: 'How does the mock defense viva session work?',
        answer:
          'You are paired with doctoral faculty who conduct a simulated oral examination over a video conference. They probe your research methodology, theoretical contributions, and empirical findings, followed by constructive feedback on your verbal delivery and scientific argumentation.',
        highlights: ['Simulated Committee Exam', 'Doctoral Faculty Panel', 'Oral Delivery Feedback']
      },
      {
        id: 2,
        category: 'Examiner Questions',
        question: 'What is included in the anticipated questions dossier?',
        answer:
          'You receive a tailored dossier of 50+ anticipated examiner questions categorized by introduction, methodology, statistical analysis, and limitations, along with recommended defensible answer frameworks.',
        highlights: ['50+ Questions Dossier', 'Categorized By Chapter', 'Answer Frameworks']
      },
      {
        id: 3,
        category: 'Slide Decks',
        question: 'Can you design my defense PowerPoint presentation?',
        answer:
          'Yes, our team crafts high-impact, professionally structured PowerPoint slide decks (typically 25-35 slides) that clearly communicate your problem statement, conceptual model, findings, and research contributions within your allocated defense time limit.',
        highlights: ['25-35 Structured Slides', 'High-Impact Visuals', 'Time-Optimized']
      }
    ]
  },

  // ========================================================
  // 9. RESEARCH METHODOLOGY & STUDY DESIGN FAQS
  // ========================================================
  'research-methodology': {
    title: 'Research Methodology & Study Design FAQs',
    subtitle: 'Everything about conceptual frameworks, sampling methodologies, survey instruments, and empirical research validity.',
    categories: ['All Questions', 'Research Design', 'Sampling & Power', 'Instruments & Validity', 'Ethical Approval'],
    faqs: [
      {
        id: 1,
        category: 'Research Design',
        question: 'How do you help determine whether quantitative, qualitative, or mixed-methods is best?',
        answer:
          'Our doctoral research mentors assess your primary research questions and theoretical constructs. If your objective is hypothesis testing and numerical measurement, a quantitative framework is adopted. If exploring nuanced human perceptions or emergent phenomena, a qualitative grounded theory or phenomenological design is selected. For complex multifaceted investigations, we construct a sequential or concurrent mixed-methods design.',
        highlights: ['Research Question Alignment', 'Quantitative vs Qualitative', 'Mixed-Methods Scaffolding']
      },
      {
        id: 2,
        category: 'Sampling & Power',
        question: 'Which sampling formulas and power calculation tools do you apply?',
        answer:
          'We calculate statistically representative sample sizes using Cochran’s formula, Yamane’s formula, or a priori statistical power analysis via G*Power (evaluating alpha levels, effect sizes, and statistical power at 0.80 or 0.95). For non-probability qualitative research, we establish criteria for saturation thresholds.',
        highlights: ['G*Power Calculation', 'Cochran & Yamane Formulas', 'Theoretical Saturation']
      },
      {
        id: 3,
        category: 'Instruments & Validity',
        question: 'Can you design and validate custom survey questionnaires or interview protocols?',
        answer:
          'Yes. We formulate multi-item Likert scales adapted from validated literature constructs, craft semi-structured qualitative interview protocols, and design observational rubrics. We then assess face and content validity through a panel of academic subject matter experts before pilot deployment.',
        highlights: ['Validated Scale Adaptation', 'Expert Panel Content Validity', 'Qualitative Protocols']
      },
      {
        id: 4,
        category: 'Instruments & Validity',
        question: 'How do you conduct pilot testing and test for instrument reliability?',
        answer:
          'We guide you through a preliminary pilot study on 30 to 50 respondents. We compute Cronbach’s alpha for internal consistency reliability, evaluate Composite Reliability (CR) and Average Variance Extracted (AVE) for convergent validity, and conduct exploratory factor analysis (EFA) to confirm scale unidimensionality.',
        highlights: ['Cronbach’s Alpha > 0.7', 'Convergent Validity (AVE)', 'EFA Construct Verification']
      },
      {
        id: 5,
        category: 'Ethical Approval',
        question: 'Do you assist with Institutional Review Board (IRB) and ethical clearance protocols?',
        answer:
          'Yes, we draft comprehensive informed consent forms, participant information sheets (PIS), data protection/anonymization statements, and ethical review board risk mitigation dossiers in compliance with international research ethics guidelines (Declaration of Helsinki, Belmont Report).',
        highlights: ['Informed Consent Forms', 'IRB / Ethics Protocol', 'Data Anonymization']
      }
    ]
  },

  // ========================================================
  // 10. ACADEMIC REFERENCING & CITATION MANAGEMENT FAQS
  // ========================================================
  'citation-referencing': {
    title: 'Academic Referencing & Citation Management FAQs',
    subtitle: 'Frequently asked questions regarding bibliography audits, citation style harmonization, reference manager sync, and DOI verification.',
    categories: ['All Questions', 'Style Manuals', 'Reference Managers', 'Audits & Inconsistencies'],
    faqs: [
      {
        id: 1,
        category: 'Style Manuals',
        question: 'Which citation manuals and referencing formats do you support?',
        answer:
          'We provide complete formatting and verification across APA 7th Edition, IEEE, Harvard (Cite Them Right), Chicago 17th (Notes & Bibliography / Author-Date), Vancouver (NLM), MLA 9th, Springer, Elsevier, Nature, and bespoke university thesis manuals.',
        highlights: ['APA 7 & IEEE', 'Harvard & Chicago', 'Vancouver & Springer']
      },
      {
        id: 2,
        category: 'Reference Managers',
        question: 'Can you synchronize and organize my references in Zotero, Mendeley, or EndNote?',
        answer:
          'Yes. We organize your digital library in Zotero, Mendeley, or EndNote with tagged collections, standardized author names, verified publication years, linked full-text PDFs, and export clean .bib, .ris, or XML database files.',
        highlights: ['Zotero / Mendeley / EndNote', 'Clean .BIB / .RIS Export', 'Tagged Digital Library']
      },
      {
        id: 3,
        category: 'Audits & Inconsistencies',
        question: 'How do you resolve "orphan citations" and in-text citation discrepancies?',
        answer:
          'We conduct a line-by-line cross-audit between all in-text citations (author, year) and the concluding bibliography. We flag and resolve orphan citations (cited in text but absent in references), unreferenced bibliography items (in bibliography but never cited), and mismatched publication dates.',
        highlights: ['100% In-Text Cross Matching', 'Eliminates Orphan Citations', 'Verified Date Alignment']
      },
      {
        id: 4,
        category: 'Audits & Inconsistencies',
        question: 'Do you verify DOIs and active indexing links for all cited works?',
        answer:
          'Yes. We validate every Digital Object Identifier (DOI) against the Crossref database, verify active hyperlink resolution, and append correct permanent URLs to ensure peer-reviewers and thesis examiners can verify every source instantly.',
        highlights: ['Crossref DOI Validation', 'Live Hyperlink Verification', 'Examiner-Ready Accuracy']
      }
    ]
  }
};

/**
 * Helper to fetch FAQs and configuration for a given service key.
 * Normalizes input and falls back gracefully to 'home'.
 * 
 * @param {string} serviceKey - e.g. 'dissertation-development', 'thesis-writing'
 * @returns {object} FAQ configuration object
 */
export const getFaqsForService = (serviceKey) => {
  if (!serviceKey) return FAQS_BY_SERVICE.home;

  const normalized = String(serviceKey).toLowerCase().trim();

  // Comprehensive alias mappings for all URL routes & navigation identifiers
  const aliasMap = {
    // Dissertation
    'dissertation-development-guidance': 'dissertation-development',
    'dissertation-development': 'dissertation-development',
    'dissertation-writing': 'dissertation-development',
    'dissertation': 'dissertation-development',
    // Thesis
    'professional-thesis-assistance': 'thesis-assistance',
    'thesis-assistance': 'thesis-assistance',
    'thesis-writing-services': 'thesis-writing',
    'thesis-writing': 'thesis-writing',
    'thesis': 'thesis-assistance',
    // Research Proposal
    'research-proposal-development': 'research-proposal',
    'research-proposal': 'research-proposal',
    'proposal': 'research-proposal',
    // Data Analytics
    'advanced-research-data-analytics': 'research-data-analysis',
    'research-data-analysis': 'research-data-analysis',
    'data-analysis': 'research-data-analysis',
    'data-analytics': 'research-data-analysis',
    // Editing & Proofreading
    'academic-editing-proofreading': 'academic-editing-proofreading',
    'dissertation-thesis-proofreading': 'academic-editing-proofreading',
    'proofreading': 'academic-editing-proofreading',
    'editing': 'academic-editing-proofreading',
    // Plagiarism & AI
    'research-originality-academic-integrity-review': 'ai-removal-plagiarism-fixing',
    'research-originality-academic-integrity': 'ai-removal-plagiarism-fixing',
    'ai-removal-plagiarism-fixing': 'ai-removal-plagiarism-fixing',
    'plagiarism': 'ai-removal-plagiarism-fixing',
    'plagiarism-ai': 'ai-removal-plagiarism-fixing',
    // Defense / Viva
    'thesis-defense-viva-preparation': 'defense-preparation',
    'defense-preparation': 'defense-preparation',
    'viva': 'defense-preparation',
    'viva-preparation': 'defense-preparation',
    // Research Methodology & Study Design
    'research-methodology-study-design': 'research-methodology',
    'primary-research-design': 'research-methodology',
    'comprehensive-research-design': 'research-methodology',
    'research-methodology': 'research-methodology',
    'methodology': 'research-methodology',
    // Citation & Referencing
    'academic-referencing-citation-management': 'citation-referencing',
    'citation-reference-integrity': 'citation-referencing',
    'citation-referencing': 'citation-referencing',
    'citation': 'citation-referencing',
    'referencing': 'citation-referencing',
    // General
    'home': 'home',
    'default': 'home'
  };

  const resolvedKey = aliasMap[normalized] || normalized;

  return FAQS_BY_SERVICE[resolvedKey] || FAQS_BY_SERVICE.home;
};
