import { useState, useEffect } from 'react';
import { Code2, ArrowDown, Mouse } from 'lucide-react';
import TypingEffect from './common/TypingEffect';
import ProfileImage from './common/ProfileImage';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  const texts = [
    "scalable",
    "robust",
    "innovative",
    "efficient",
    "cloud-native",
    "serverless"
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-[70vh] sm:min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8" id="home">
      {/* Modern Geometric Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
        
        {/* Modern Blob Shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          {/* Side-by-Side Layout: Image and Content */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12 xl:gap-16">
            
            {/* Profile Image - Left Side */}
            <div className="flex-shrink-0 animate-scale-in order-2 lg:order-1">
              <ProfileImage 
                src="/assets/profile.jpg" 
                alt="Fakhar Hayat - Software Engineer"
                size="lg"
              />
            </div>

            {/* Content - Right Side */}
            <div className="flex-1 text-center lg:text-left space-y-6 order-1 lg:order-2">
              {/* Modern Name Display */}
              <div>
                <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl font-extrabold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 text-transparent bg-clip-text animate-glow tracking-tight">
                  Fakhar Hayat
                </h1>
                <div className="flex items-center justify-center lg:justify-start gap-3 mt-4">
                  <div className="h-px w-16 bg-gradient-to-r from-transparent to-emerald-500"></div>
                  <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
                  <div className="h-px w-16 bg-gradient-to-l from-transparent to-teal-500"></div>
                </div>
              </div>

              {/* Animated Role Text with Typing Effect */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Building 
                  <span className="text-emerald-400 font-medium mx-2">
                    <TypingEffect words={texts} typingSpeed={150} deletingSpeed={100} pauseTime={2500} />
                  </span>
                  <span className="text-teal-400 font-medium">software solutions </span>
                  and 
                  <span className="text-cyan-400 font-medium mx-1">full-stack applications</span> 
                  that solve real-world problems
                </p>
              </div>

              {/* Quick Info */}
              <p className="text-gray-400 text-sm sm:text-base mt-4 italic max-w-xl mx-auto lg:mx-0">
                B.S. in Computer Science @ Drexel University (CGPA: 3.89) | Cloud Software Engineer @ PJM Interconnection
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mt-8">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="group w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full transition-all transform hover:scale-105 hover:shadow-lg text-base sm:text-lg font-semibold relative overflow-hidden"
                >
                  <span className="relative z-10">View Projects</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </button>
                <a
                  href="mailto:fh376@drexel.edu"
                  className="group w-full sm:w-auto px-8 py-3 border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-full transition-all transform hover:scale-105 hover:shadow-lg text-base sm:text-lg font-semibold relative overflow-hidden"
                >
                  <span className="relative z-10">Contact Me</span>
                  <div className="absolute inset-0 bg-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </a>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center space-y-2 text-gray-400">
              <Mouse className="w-6 h-6" />
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>

        </div>
      </div>

      {/* Modern Particle System */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-emerald-400/40 to-teal-400/40 blur-[1px]"
            style={{
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
