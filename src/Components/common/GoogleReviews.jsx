import React, { useEffect } from 'react';

const GoogleReviews = () => {
  useEffect(() => {
    const scriptUrl = 'https://widgets.sociablekit.com/google-reviews/widget.js';
    let script = document.querySelector(`script[src="${scriptUrl}"]`);

    if (!script) {
      script = document.createElement('script');
      script.src = scriptUrl;
      script.defer = true;
      document.body.appendChild(script);
    }

    // Continuously check and hide SociableKIT branding attribution link
    const hideBranding = () => {
      const brandingLinks = document.querySelectorAll('a[href*="sociablekit"]');
      brandingLinks.forEach((link) => {
        link.style.setProperty('display', 'none', 'important');
        if (link.parentElement && link.parentElement.tagName !== 'BODY') {
          link.parentElement.style.setProperty('display', 'none', 'important');
        }
      });
    };

    hideBranding();
    const interval = setInterval(hideBranding, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-6 md:py-8 bg-white/90 backdrop-blur-md shadow-sm my-6 rounded-2xl max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* CSS to hide branding element instantly without layout shift */}
      <style>{`
        .sk-ww-google-reviews a[href*="sociablekit"],
        .sk-ww-google-reviews .sk_branding,
        .sk-ww-google-reviews .sk-branding,
        .sk-ww-google-reviews div:has(a[href*="sociablekit"]),
        a[href*="sociablekit.com"] {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          pointer-events: none !important;
        }
      `}</style>

      <div className="text-center mb-2">
        <span className="text-xs sm:text-sm font-bold text-orange-600 uppercase tracking-widest block mb-2">
          CLIENT REVIEWS &amp; RATING
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
          Verified Google reviews from PhD scholars, researchers, and clients who trust Assurance Education Group (AEG Group).
        </p>
      </div>

      {/* SociableKIT Embed Container */}
      <div className="sk-ww-google-reviews overflow-hidden rounded-xl" data-embed-id="25711885"></div>
    </section>
  );
};

export default GoogleReviews;
