import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Users, GraduationCap, Shield, Heart, Trophy, Star, ArrowRight } from 'lucide-react';

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      id: 1,
      title: "Academic Excellence & Support",
      subtitle: "Free Tutorial Sessions & Study Materials",
      description: "Join our comprehensive tutorial programs and access curated study resources for all computing courses at KASU.",
      icon: <GraduationCap size={52} className="text-white" />,
      accent: "from-emerald-400 to-green-300",
      buttonText: "Join Tutorials",
      buttonLink: "/events",
      badge: "Popular"
    },
    {
      id: 2,
      title: "Student Advocacy & Voice",
      subtitle: "Your Concerns, Our Priority",
      description: "We serve as your voice with lecturers and administration, ensuring your academic needs and concerns are properly addressed.",
      icon: <Shield size={52} className="text-white" />,
      accent: "from-green-300 to-emerald-400",
      buttonText: "Get Support",
      buttonLink: "/contact",
      badge: "Support"
    },
    {
      id: 3,
      title: "Vibrant Community",
      subtitle: "500+ Computing Students Strong",
      description: "Be part of our dynamic community of future tech leaders, innovators, and change-makers at Kaduna State University.",
      icon: <Users size={52} className="text-white" />,
      accent: "from-emerald-500 to-green-400",
      buttonText: "Meet Community",
      buttonLink: "/about/association",
      badge: "Community"
    },
    {
      id: 4,
      title: "Events & Activities",
      subtitle: "Sports, Workshops & Social Gatherings",
      description: "Participate in our diverse events designed for academic growth, skill development, and mental wellness.",
      icon: <Trophy size={52} className="text-white" />,
      accent: "from-green-400 to-emerald-500",
      buttonText: "View Events",
      buttonLink: "/events",
      badge: "Events"
    }
  ];

  // Auto-advance slides with animation control
  useEffect(() => {
    const interval = setInterval(() => {
      handleNextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide]);

  const handleNextSlide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsAnimating(false);
    }, 600);
  };

  const handlePrevSlide = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setIsAnimating(false);
    }, 600);
  };

  const goToSlide = (index) => {
    if (index === currentSlide) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsAnimating(false);
    }, 600);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Shapes */}
        <div className={`absolute top-20 left-10 w-20 h-20 bg-green-400 rounded-full opacity-20 blur-xl transition-all duration-1000 ${
          !isAnimating ? 'translate-y-0 animate-float' : 'scale-0 opacity-0'
        }`}></div>
        <div className={`absolute top-40 right-20 w-16 h-16 bg-emerald-300 rounded-lg opacity-25 blur-lg transition-all duration-1000 delay-200 ${
          !isAnimating ? 'translate-y-0 animate-float-reverse' : 'scale-0 opacity-0'
        }`}></div>
        <div className={`absolute bottom-32 left-1/4 w-24 h-24 bg-green-500 rounded-full opacity-15 blur-xl transition-all duration-1000 delay-400 ${
          !isAnimating ? 'translate-y-0 animate-float-slow' : 'scale-0 opacity-0'
        }`}></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Dynamic Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.accent} opacity-20`}></div>
          
          

          {/* Slide Content */}
          <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6">
            <div className="text-center text-white max-w-6xl w-full">

              {/* Icon with Glow */}
              <div className={`flex justify-center mb-8 transition-all duration-700 delay-300 ${
                index === currentSlide && !isAnimating 
                  ? 'translate-y-0 opacity-100 scale-100 rotate-0' 
                  : 'translate-y-10 opacity-0 scale-50 rotate-45'
              }`}>
                <div className="relative">
                  <div className="absolute inset-0 bg-green-400 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
                  <div className="relative p-5 bg-green-600 bg-opacity-40 backdrop-blur-sm rounded-2xl border border-green-400 border-opacity-50 transform hover:scale-110 transition-transform duration-500 shadow-2xl">
                    {slide.icon}
                  </div>
                </div>
              </div>

              {/* Title with Gradient Text */}
              <h1 className={`text-3xl md:text-5xl font-black mb-6 bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent transition-all duration-700 delay-500 ${
                index === currentSlide && !isAnimating 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-12 opacity-0'
              }`}>
                {slide.title}
              </h1>

              {/* Subtitle */}
              <h2 className={`text-xl md:text-2xl lg:text-3xl font-semibold mb-8 text-green-100 transition-all duration-700 delay-700 ${
                index === currentSlide && !isAnimating 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}>
                {slide.subtitle}
              </h2>

              {/* Description */}
              <p className={`text-lg md:text-xl lg:text-2xl mb-12 text-green-50 max-w-5xl mx-auto leading-relaxed transition-all duration-700 delay-900 ${
                index === currentSlide && !isAnimating 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-8 opacity-0'
              }`}>
                {slide.description}
              </p>

              {/* CTA Button */}
              <div className={`transition-all duration-700 delay-1100 ${
                index === currentSlide && !isAnimating 
                  ? 'translate-y-0 opacity-100 scale-100' 
                  : 'translate-y-10 opacity-0 scale-95'
              }`}>
                <button 
                  onClick={() => window.location.href = slide.buttonLink}
                  className="group inline-flex items-center px-10 py-5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold text-lg md:text-xl rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl active:scale-95 border-2 border-green-400 border-opacity-50"
                >
                  <span className="mr-3">{slide.buttonText}</span>
                  <ArrowRight size={24} className="transition-transform duration-300 group-hover:translate-x-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={handlePrevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-green-700 bg-opacity-60 hover:bg-opacity-80 text-white p-2 sm:p-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-2xl border border-green-400 border-opacity-30"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={handleNextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-green-700 bg-opacity-60 hover:bg-opacity-80 text-white p-2 sm:p-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-2xl border border-green-400 border-opacity-30"
        aria-label="Next slide"
      >
        <ChevronRight size={28} />
      </button>

      {/* Enhanced Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative transition-all duration-300 hover:scale-125 group ${
              index === currentSlide 
                ? 'scale-125' 
                : 'opacity-60 hover:opacity-100'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          >
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white shadow-lg animate-pulse' 
                : 'bg-green-200 group-hover:bg-white'
            }`}></div>
            {index === currentSlide && (
              <div className="absolute inset-0 w-3 h-3 rounded-full bg-white animate-ping opacity-75"></div>
            )}
          </button>
        ))}
      </div>

    </div>
  );
}

export default Hero;