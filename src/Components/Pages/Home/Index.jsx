import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Users, FlaskConical, BookOpen } from 'lucide-react';
import HeroCarousel from './HeroCarousel';
import ServicesSection from './ServicesSection';
import ContactSection from './ContactSection';
import NewFooter from '../../common/NewFooter';
import ContactWidget from '../../ui/ContactWidget';
// import softwareVideo from '../../../assets/videos/software/software.mp4';
// import audienceVideo from '../../../assets/videos/software/Audience.mp4';
// import robotVideo from '../../../assets/videos/software/Robot.mp4';
import GlobalStyle from '../../style/Global/GlobalStyle.jsx';
import typography from '../../../utils/typography';

// Import a background image (replace with your actual image path)
import heroBgImage from '../../../assets/images/pages/Research/About.jpg';

const Index = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});

 const services = [
  {
    id: 1,
    title: 'Thesis Development',
  description: 'Comprehensive thesis guidance from topic selection and methodology to analysis, structured writing, editing, and final defense.',
  icon: 'BookOpen',
    rating: 4.9,
    features: [
      'Topic Selection & Proposal',
      'Research Methodology Design',
      'Data Collection & Analysis',
      'Thesis Writing & Editing',
      'Presentation & Viva Support',
    ],
    path: '/Thesis-Home',
    buttonText: 'Research Lens',
    gradient: 'from-indigo-500 to-purple-500',
    hoverGradient: 'from-indigo-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Conference & Events',
    description: 'End-to-end management of academic conferences, seminars, and technical events with seamless coordination, global participation, and advanced digital integration.',

    icon: 'Users',
    rating: 4.8,
    features: [
      'Smart Event Planning',
      'Virtual & Physical Conferences',
      'Global Participation',
      'Live Streaming',
    ],
    path: '/ConferenceHome',
    buttonText: 'AEG Research Solutions',
    gradient: 'from-indigo-500 to-purple-500',
    hoverGradient: 'from-indigo-500 to-purple-500',
  },
  {
    id: 3,
    title: 'Research & Development',
    description:
      'At AEG Consultancy Services Pvt. Ltd., we focus on exploring new ideas and improving software technologies to create smarter and more reliable solutions for everyday use.',
    icon: 'FlaskConical',
    rating: 4.7,
    features: [
      'Innovative Software Projects',
      'Improving App Performance',
      'User-Friendly Designs',
      'Continuous Testing & Feedback',
    ],
    path: '/ResearchHome',
    buttonText: 'AEG Consultancy Services',
    gradient: 'from-indigo-500 to-purple-500',
    hoverGradient: 'from-indigo-500 to-purple-500',
  },
];

  useEffect(() => {
    const handleMouseMove = e => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(entry =>
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }))
        ),
      { threshold: 0.1 }
    );
    document
      .querySelectorAll('[data-animate]')
      .forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className='min-h-screen overflow-hidden relative bg-gradient-to-br from-orange-100 via-orange-50 to-orange-100 font-sans'>
      {/* Animated Background */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className='absolute rounded-full opacity-20 animate-float'
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              background: `linear-gradient(45deg, ${['#3B82F6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'][Math.floor(Math.random() * 5)]}40, transparent)`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 20 + 15}s`,
            }}
          ></div>
        ))}
        <div
          className='absolute inset-0 opacity-5'
          style={{
            backgroundImage: `linear-gradient(to right, #3B82F6 1px, transparent 1px), linear-gradient(to bottom, #3B82F6 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          }}
        ></div>
      </div>

      {/* Hero Section with Background Image */}
      <div 
        className="relative py-16 md:py-24 mb-4 md:mb-6"
        style={{
          backgroundImage: `url(${heroBgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
        
        <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
          <motion.h1
            className={`${typography.heading1} text-white mb-4`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="block mb-2">A E G Group</span>
            <span className='bg-gradient-to-r from-purple-400 to-blue-400  bg-clip-text text-transparent'>
              Engineering Excellence, Digital Innovation
            </span>
          </motion.h1>
          <p
            className={`${typography.subtitle} text-white max-w-2xl mx-auto bg-black bg-opacity-40 p-4 rounded-lg backdrop-blur-sm`}
          >
            AEG Group provides comprehensive end-to-end solutions in academic and professional domains, specializing in thesis development, conference and event management, as well as advanced research and innovation initiatives.
          </p>
        </div>
      </div>

      {/* <HeroCarousel videos={videos} typography={typography} /> */}
      <ServicesSection services={services}  typography={typography}/>
      <ContactSection typography={typography} />
      <ContactWidget />
      <NewFooter />
      <GlobalStyle />
    </div>
  );
};

export default Index;