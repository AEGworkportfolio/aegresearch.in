import React, { useState, useEffect, useRef } from 'react';
import { Book, Award, MessageCircle, Calendar, ExternalLink, Star } from 'lucide-react';

const VerticalScrollingContent = () => {
  const [isHovered, setIsHovered] = useState(false);
  const testimonialsRef = useRef(null);
  const blogRef = useRef(null);
  const achievementsRef = useRef(null);
  const booksRef = useRef(null);

  // Sample data
  const testimonials = [
    { 
      text: "Exceptional technical expertise and clear communication. A true professional who delivers beyond expectations.",
      author: "Sarah Johnson",
      position: "CTO at TechCorp",
      rating: 5
    },
    {
      text: "Outstanding work quality and innovative solutions. Highly recommended for complex technical projects.",
      author: "Mike Chen",
      position: "Lead Developer at InnovateCo",
      rating: 5
    },
    {
      text: "Delivers beyond expectations with attention to detail and creativity. A pleasure to work with on any project.",
      author: "Emily Rodriguez",
      position: "Project Manager at Visionary Labs",
      rating: 5
    },
    {
      text: "Professional, reliable, and produces high-quality results consistently. Would hire again without hesitation.",
      author: "David Kim",
      position: "Senior Engineer at DataSystems",
      rating: 5
    },
    {
      text: "Brought fresh ideas and technical excellence to our project. Exceeded all our expectations and delivered ahead of schedule.",
      author: "Alexandra Petrov",
      position: "Product Director at FutureTech",
      rating: 5
    }
  ];

  const blogLinks = [
    { title: "Advanced React Patterns for Modern Applications", url: "#", date: "Aug 25, 2025" },
    { title: "Machine Learning Fundamentals for Developers", url: "#", date: "Aug 20, 2025" },
    { title: "Web Development Best Practices in 2025", url: "#", date: "Aug 15, 2025" },
    { title: "Data Structures Deep Dive: Beyond the Basics", url: "#", date: "Aug 10, 2025" },
    { title: "Modern JavaScript Features You Should Be Using", url: "#", date: "Aug 5, 2025" },
    { title: "Building Scalable APIs with GraphQL", url: "#", date: "Jul 28, 2025" }
  ];

  const achievements = [
    { title: "Top Developer Award 2024", organization: "Tech Excellence Awards", icon: "🏆" },
    { title: "Published 50+ Technical Articles", organization: "Technical Publications", icon: "📝" },
    { title: "10K+ GitHub Stars", organization: "Open Source Community", icon: "⭐" },
    { title: "Speaker at DevCon 2024", organization: "International Conference", icon: "🎤" },
    { title: "Certified Cloud Architect", organization: "AWS Certification", icon: "☁️" },
    { title: "Open Source Contributor of the Year", organization: "GitHub Awards", icon: "🚀" }
  ];

  const upcomingBooks = [
    {
      title: "Modern Web Development Mastery",
      subtitle: "From Basics to Advanced Patterns",
      publishDate: "December 2025",
      publisher: "Tech Publications",
      scopus: true,
      description: "Comprehensive guide to modern web development practices, frameworks, and advanced patterns for building scalable applications."
    },
    {
      title: "AI-Driven Development",
      subtitle: "Building Intelligent Applications",
      publishDate: "March 2026",
      publisher: "Innovation Press",
      scopus: true,
      description: "Exploring the integration of AI technologies in software development, from concept to production deployment."
    },
    {
      title: "Scalable System Architecture",
      subtitle: "Design Patterns for Growth",
      publishDate: "June 2026",
      publisher: "Engineering Books",
      scopus: false,
      description: "Best practices for building systems that scale with your business, including case studies from successful tech companies."
    },
    {
      title: "Cloud-Native Applications",
      subtitle: "From Development to Deployment",
      publishDate: "September 2026",
      publisher: "Cloud Publishing",
      scopus: true,
      description: "Complete guide to building, deploying, and maintaining applications in cloud environments using modern methodologies."
    }
  ];

  // Continuous vertical scrolling for all sections
  useEffect(() => {
    const refs = [testimonialsRef, blogRef, achievementsRef, booksRef];
    let animationFrameIds = [];
    
    const scrollAll = () => {
      refs.forEach(ref => {
        if (ref.current && !isHovered) {
          ref.current.scrollTop += 0.5; // Slower, smoother scroll
          
          // Reset to top when reaching bottom for infinite scroll
          if (ref.current.scrollTop >= ref.current.scrollHeight - ref.current.clientHeight) {
            ref.current.scrollTop = 0;
          }
        }
      });
      
      animationFrameIds = refs.map(() => requestAnimationFrame(scrollAll));
    };

    // Start scrolling after a brief delay
    const timeoutId = setTimeout(() => {
      animationFrameIds = refs.map(() => requestAnimationFrame(scrollAll));
    }, 1000);

    return () => {
      animationFrameIds.forEach(id => cancelAnimationFrame(id));
      clearTimeout(timeoutId);
    };
  }, [isHovered]);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-indigo-800 mb-3">Content Showcase</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore testimonials, blog posts, achievements, and upcoming publications all in one place
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          {/* Testimonials Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-5">
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-6 h-6 text-white" />
                <h2 className="text-xl font-semibold text-white">Testimonials</h2>
              </div>
            </div>
            <div 
              className="relative h-80 overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div 
                ref={testimonialsRef}
                className="h-full overflow-y-auto scrollbar-hide p-5"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  WebkitScrollbar: { display: 'none' }
                }}
              >
                <div className="space-y-5 pb-5">
                  {[...testimonials, ...testimonials].map((testimonial, index) => (
                    <div key={index} className="bg-indigo-50 rounded-xl p-5 border border-indigo-100">
                      <div className="flex mb-3">
                        {renderStars(testimonial.rating)}
                      </div>
                      <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
                      <div>
                        <p className="font-medium text-indigo-800">{testimonial.author}</p>
                        <p className="text-sm text-gray-600">{testimonial.position}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4">
                <div className={`w-3 h-3 rounded-full ${isHovered ? 'bg-red-400' : 'bg-green-400 animate-pulse'}`} />
              </div>
            </div>
          </div>

          {/* Blog Links Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-5">
              <div className="flex items-center space-x-3">
                <Book className="w-6 h-6 text-white" />
                <h2 className="text-xl font-semibold text-white">Recent Blog Posts</h2>
              </div>
            </div>
            <div 
              className="relative h-80 overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div 
                ref={blogRef}
                className="h-full overflow-y-auto scrollbar-hide p-5"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  WebkitScrollbar: { display: 'none' }
                }}
              >
                <div className="space-y-4 pb-5">
                  {[...blogLinks, ...blogLinks].map((blog, index) => (
                    <div key={index} className="bg-blue-50 rounded-xl p-4 border border-blue-100 hover:bg-blue-100 transition-colors duration-300 group">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-medium text-blue-800 group-hover:text-blue-900">{blog.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{blog.date}</p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-blue-500 mt-1 flex-shrink-0" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4">
                <div className={`w-3 h-3 rounded-full ${isHovered ? 'bg-red-400' : 'bg-green-400 animate-pulse'}`} />
              </div>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-5">
              <div className="flex items-center space-x-3">
                <Award className="w-6 h-6 text-white" />
                <h2 className="text-xl font-semibold text-white">Achievements & Awards</h2>
              </div>
            </div>
            <div 
              className="relative h-80 overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div 
                ref={achievementsRef}
                className="h-full overflow-y-auto scrollbar-hide p-5"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  WebkitScrollbar: { display: 'none' }
                }}
              >
                <div className="space-y-4 pb-5">
                  {[...achievements, ...achievements].map((achievement, index) => (
                    <div key={index} className="bg-purple-50 rounded-xl p-4 border border-purple-100 hover:bg-purple-100 transition-colors duration-300">
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl">{achievement.icon}</span>
                        <div>
                          <h3 className="font-medium text-purple-800">{achievement.title}</h3>
                          <p className="text-sm text-gray-600">{achievement.organization}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4">
                <div className={`w-3 h-3 rounded-full ${isHovered ? 'bg-red-400' : 'bg-green-400 animate-pulse'}`} />
              </div>
            </div>
          </div>

          {/* Upcoming Books Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-green-500 to-teal-600 p-5">
              <div className="flex items-center space-x-3">
                <Calendar className="w-6 h-6 text-white" />
                <h2 className="text-xl font-semibold text-white">Upcoming Publications</h2>
              </div>
            </div>
            <div 
              className="relative h-80 overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div 
                ref={booksRef}
                className="h-full overflow-y-auto scrollbar-hide p-5"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none',
                  WebkitScrollbar: { display: 'none' }
                }}
              >
                <div className="space-y-5 pb-5">
                  {[...upcomingBooks, ...upcomingBooks].map((book, index) => (
                    <div key={index} className="bg-green-50 rounded-xl p-5 border border-green-100 hover:bg-green-100 transition-colors duration-300">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-green-800">{book.title}</h3>
                        {book.scopus && (
                          <span className="bg-green-200 text-green-800 text-xs px-2 py-1 rounded-full">
                            Scopus
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-blue-600 mb-2">{book.subtitle}</p>
                      <p className="text-sm text-gray-700 mb-3">{book.description}</p>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{book.publisher}</span>
                        <span className="text-amber-700 font-medium">{book.publishDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4">
                <div className={`w-3 h-3 rounded-full ${isHovered ? 'bg-red-400' : 'bg-green-400 animate-pulse'}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600">
          <p>© 2025 Content Showcase | All sections feature continuous auto-scrolling</p>
        </div>
      </div>
    </div>
  );
};

export default VerticalScrollingContent;