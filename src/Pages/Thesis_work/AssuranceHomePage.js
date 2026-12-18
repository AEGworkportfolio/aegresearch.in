import React from "react";
import { BookOpen, FileText, Sparkles, ArrowUpRight } from "lucide-react";
import Navigation from "../Thesis_work/Navigation";
import SEO from "../../Components/common/SEO";


const AssuranceHomePage = () => {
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

      {/* Navbar fixed top pe rahega */}
      <Navigation />
      {/* Floating Action Buttons: Highlighted Synopsis Registration & General Registration */}
      <div className="fixed z-50 bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col items-end gap-3 select-none">
        
        {/* Primary Highlighted: Synopsis Registration Form */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSf-9wUUAHmCG6WLs55abrbRTMXbs15n3XrxHCh46yRqDmUEsQ/viewform?usp=publish-editor"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-2.5 
                    rounded-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 
                    px-5 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-bold text-white 
                    shadow-2xl shadow-orange-500/40 ring-4 ring-orange-400/30
                    transition-all duration-300
                    hover:from-orange-600 hover:via-amber-600 hover:to-orange-700
                    hover:scale-105 hover:shadow-orange-500/60 hover:ring-orange-400/50"
        >
          {/* Animated ping glow dot */}
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-400 border-2 border-white"></span>
          </span>

          <FileText className="w-5 h-5 text-white transition-transform group-hover:rotate-6 group-hover:scale-110" />
          <span className="tracking-wide">Synopsis Registration</span>
          <ArrowUpRight className="w-4 h-4 text-white/90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Secondary: General Thesis Registration */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSeHeauxibJQo0Vk_jJP2MI2U_Vz2oAK8uuUBZqkihljTOBf1Q/viewform?usp=send_form"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 
                    rounded-full bg-slate-800/95 hover:bg-slate-900 
                    px-4 py-2 sm:px-4.5 sm:py-2 text-xs sm:text-sm font-semibold text-white/90 hover:text-white 
                    border border-slate-700/80 shadow-lg shadow-black/20
                    transition-all duration-300 hover:scale-105"
        >
          <BookOpen className="w-3.5 h-3.5 text-blue-400" />
          <span>Registration</span>
        </a>
      </div>

    </div>
  );
};

export default AssuranceHomePage;
