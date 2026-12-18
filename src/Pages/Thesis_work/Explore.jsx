import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';
import Navigation from '../../Components/common/Navigation';
import NewFooter from '../../Components/common/NewFooter';
import SEO from '../../Components/common/SEO';

// Replace with your local video import (e.g., import exploreVideo from '../../assets/videos/explore.mp4') or hosted MP4 URL
const EXPLORE_VIDEO_URL ='/indore office.mp4';

// Website URL for the bottom "More Details" button
const MORE_DETAILS_URL = 'https://www.aegresearch.in/thesis-home';

const Explore = () => {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    // Ensure automatic playback when the user visits the page
    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <SEO
        title="Explore Research Lens | Academic & Thesis Support Overview"
        description="Explore Research Lens by AEG Group through our showcase video and discover our thesis writing, simulation, and journal publication services."
        canonicalPath="/thesis-home/explore"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Thesis Writing Services', path: '/thesis-home' },
          { name: 'Explore', path: '/thesis-home/explore' },
        ]}
      />

      {/* Global Navigation Header */}
      <Navigation />

      <main className="flex-1 pt-36 sm:pt-44 pb-16  ">
        <div className="max-w-5xl mx-auto">
          {/* Header Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wide mb-4"
              style={{ backgroundColor: '#FFE5DB', color: '#FF6B35' }}
            >
              <Sparkles className="w-4 h-4" />
              <span>Explore Research Lens</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Discover Our Research &amp; Academic Solutions
            </h1>
            {/* <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Watch how Research Lens empowers scholars worldwide with expert thesis guidance, simulation modeling, and high-impact journal publication support.
            </p> */}
          </motion.div>

          {/* Auto-Playing Video Showcase (9:16 Vertical Format) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] md:max-w-[420px] rounded-2xl overflow-hidden shadow-2xl bg-slate-900"
          >
            <div
              className="relative w-full bg-black"
              style={{ aspectRatio: '9 / 16' }}
            >
              <video
                ref={videoRef}
                src={EXPLORE_VIDEO_URL}
                autoPlay
                muted
                loop
                playsInline
                controls
                controlsList="nodownload"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              >
                Your browser does not support HTML5 video playback.
              </video>
            </div>
          </motion.div>

          {/* Bottom More Details CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 text-center bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-gray-100"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
              Want to Learn More About Our Services?
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6 max-w-xl mx-auto">
              Visit our official website for complete details on thesis mentoring, simulation tools, conferences, and publication packages.
            </p>
            <a
              href={MORE_DETAILS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-white font-semibold text-base shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: '#FF6B35' }}
            >
              <span>More Details</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <NewFooter />
    </div>
  );
};

export default Explore;
