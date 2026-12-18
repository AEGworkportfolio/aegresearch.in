import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroCarousel = ({ videos, typography }) => {
  const navigate = useNavigate();
  const [currentVideo, setCurrentVideo] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [slidingDirection, setSlidingDirection] = useState('right');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth < 1024);
  const [progress, setProgress] = useState(0);
  const carouselRef = useRef(null);
  const autoPlayRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
      setIsTablet(window.innerWidth < 1024);
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  useEffect(() => {
    const startAutoPlay = () => {
      if (autoPlay) {
        autoPlayRef.current = setInterval(() => {
          setSlidingDirection('right');
          setCurrentVideo(prev => (prev + 1) % videos.length);
          setProgress(0);
        }, 8000);

        progressRef.current = setInterval(() => {
          setProgress(prev => Math.min(prev + 100 / 80, 100));
        }, 100);
      }
    };

    const pauseAutoPlay = () => {
      clearInterval(autoPlayRef.current);
      clearInterval(progressRef.current);
    };

    startAutoPlay();
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('mouseenter', pauseAutoPlay);
      carousel.addEventListener('mouseleave', startAutoPlay);
    }
    return () => {
      pauseAutoPlay();
      if (carousel) {
        carousel.removeEventListener('mouseenter', pauseAutoPlay);
        carousel.removeEventListener('mouseleave', startAutoPlay);
      }
    };
  }, [autoPlay, videos.length]);

  const nextVideo = () => {
    setSlidingDirection('right');
    setCurrentVideo(prev => (prev + 1) % videos.length);
    setProgress(0);
    resetAutoPlay();
  };

  const prevVideo = () => {
    setSlidingDirection('left');
    setCurrentVideo(prev => (prev - 1 + videos.length) % videos.length);
    setProgress(0);
    resetAutoPlay();
  };

  const goToVideo = index => {
    setSlidingDirection(index > currentVideo ? 'right' : 'left');
    setCurrentVideo(index);
    setProgress(0);
    resetAutoPlay();
  };

  const resetAutoPlay = () => {
    clearInterval(autoPlayRef.current);
    clearInterval(progressRef.current);
    if (autoPlay) {
      autoPlayRef.current = setInterval(() => {
        setSlidingDirection('right');
        setCurrentVideo(prev => (prev + 1) % videos.length);
        setProgress(0);
      }, 8000);

      progressRef.current = setInterval(() => {
        setProgress(prev => Math.min(prev + 100 / 80, 100));
      }, 100);
    }
  };

  const handleSlideClick = (e, path) =>
    !e.target.closest('button, a, .no-navigate') && navigate(path);

  const getCarouselHeight = () => {
    if (isMobile) {
      return 'min-h-[70vh]';
    }
    if (isTablet) {
      return 'min-h-[55vh]';
    }
    return 'min-h-[65vh]';
  };

  return (
    <section
      id='carousel'
      className='relative py-4 md:py-6 px-4 sm:px-6 z-10 transition-all duration-1000 delay-300'
    >
      <div className='max-w-7xl mx-auto'>
        <div className='relative'>
          <div
            ref={carouselRef}
            className={`relative overflow-hidden rounded-lg md:rounded-xl shadow-2xl ${getCarouselHeight()} border border-white/30`}
          >
            <div className='absolute top-0 left-0 right-0 h-1.5 z-20 bg-white/20'>
              <div
                className='h-full bg-white transition-all duration-100 ease-linear'
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {videos.map((video, index) => (
              <div
                key={video.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out cursor-pointer ${
                  index === currentVideo
                    ? 'opacity-100 z-10'
                    : slidingDirection === 'right'
                      ? 'opacity-0 translate-x-full'
                      : 'opacity-0 -translate-x-full'
                }`}
                onClick={e => handleSlideClick(e, video.path)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleSlideClick(e, video.path);
                  }
                }}
                role='button'
                tabIndex={0}
                aria-label={`Navigate to ${video.title}`}
              >
                <div
                  className={`absolute inset-0 ${video.color} opacity-95`}
                ></div>
                <div className='absolute inset-0 opacity-10'>
                  <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-shimmer'></div>
                </div>
                <div className='relative h-full flex flex-col md:flex-row items-center justify-center md:justify-between'>
                  <div className='w-full md:w-1/2 p-4 md:p-6 lg:p-8'>
                    <div className='max-w-lg mx-auto'>
                      <motion.h2
                        className={`${typography.heading3} text-slate-800 mb-3`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        {video.title}
                      </motion.h2>
                      <motion.p
                        className={`${typography.body} text-slate-700 mb-4`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {video.description}
                      </motion.p>
                      <motion.div
                        className='flex flex-wrap gap-2 mb-4'
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        {video.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`${typography.small} bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full font-medium border border-white/30`}
                          >
                            {tag}
                          </span>
                        ))}
                      </motion.div>

                      <motion.button
                        onClick={e => {
                          e.stopPropagation();
                          navigate(video.path);
                        }}
                        className={`bg-gradient-to-r ${video.accent} text-white px-4 py-2.5 md:px-5 md:py-3 rounded-lg font-medium hover:shadow-lg transition-all ${video.glowColor} flex items-center group`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span className={typography.button}>
                          Explore Solution
                        </span>
                        <ArrowRight className='w-4 h-4 md:w-5 md:h-5 ml-2 inline group-hover:translate-x-1 transition-transform' />
                      </motion.button>
                    </div>
                  </div>
                  <div className='w-full md:w-1/2 h-full flex items-center justify-center p-2 md:p-4'>
                    <motion.div
                      className='relative w-full max-w-[500px] mx-auto h-0 pb-[56.25%]'
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className='absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg opacity-20 blur-lg'></div>
                      <div className='absolute inset-0 rounded-lg overflow-hidden shadow-lg border border-white/20 backdrop-blur-sm'>
                        <video
                          className='w-full h-full object-cover'
                          autoPlay
                          muted
                          loop
                          playsInline
                          poster={video.thumbnail}
                        >
                          <source src={video.videoUrl} type='video/mp4' />
                          Your browser does not support the video tag.
                        </video>
                        <div className='absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent'></div>
                        <div className='absolute bottom-2 left-2 text-white'>
                          <h3 className='text-xs md:text-sm font-bold'>
                            {video.title}
                          </h3>
                        </div>
                        <div className='absolute top-2 right-2 bg-white/20 backdrop-blur-sm p-1 rounded-full'>
                          <Sparkles className='w-3 h-3 text-white animate-spin-slow' />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
                <div className='absolute inset-0 transition-all duration-500 ease-in-out hover:scale-105 opacity-0 hover:opacity-100 pointer-events-none'>
                  <div className='absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent'></div>
                </div>
              </div>
            ))}
          </div>

          <div className='flex justify-center mt-3 md:mt-4 space-x-2'>
            <button
              onClick={e => {
                e.stopPropagation();
                prevVideo();
              }}
              className='bg-white/80 backdrop-blur-sm shadow-md p-1.5 rounded-lg hover:bg-white transition-all hover:shadow-lg border border-white/30'
            >
              <ChevronLeft className='w-5 h-5 text-slate-700 hover:text-blue-600' />
            </button>
            <div className='flex items-center space-x-1 bg-white/80 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-white/30'>
              {videos.map((_, index) => (
                <button
                  key={index}
                  onClick={e => {
                    e.stopPropagation();
                    goToVideo(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === currentVideo
                      ? 'bg-blue-500 scale-125 shadow'
                      : 'bg-slate-300 hover:bg-slate-400 hover:scale-110'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={e => {
                e.stopPropagation();
                nextVideo();
              }}
              className='bg-white/80 backdrop-blur-sm shadow-md p-1.5 rounded-lg hover:bg-white transition-all hover:shadow-lg border border-white/30'
            >
              <ChevronRight className='w-5 h-5 text-slate-700 hover:text-blue-600' />
            </button>
            <button
              onClick={e => {
                e.stopPropagation();
                setAutoPlay(!autoPlay);
              }}
              className='bg-white/80 backdrop-blur-sm shadow-md p-1.5 rounded-lg hover:bg-white transition-all hover:shadow-lg border border-white/30'
            >
              {autoPlay ? (
                <div className='w-5 h-5 flex items-center justify-center text-slate-700 hover:text-red-500'>
                  <div className='w-2 h-3 border-l border-r border-current'></div>
                </div>
              ) : (
                <div className='w-5 h-5 flex items-center justify-center text-slate-700 hover:text-green-500'>
                  <div className='w-0 h-0 border-t-3 border-b-3 border-l-4 border-r-0 border-transparent border-l-current translate-x-0.5'></div>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
