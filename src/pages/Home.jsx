import React, { useState, useEffect } from 'react';
import {Link as RouterLink} from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from '../assets/cafe_logo.png'
import hero from '../assets/hero/HERO.jpg'
import hero2 from '../assets/hero/HERO2.jpg'
import hero3 from '../assets/hero/HERO3.jpg'

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedPackages, setSavedPackages] = useState(new Set());

  const heroImages = [
    {
      id: 1,
      img: hero,
      alt: "Mountain Lake",
      width: 800,
    height: 600
    },
    {
      id: 2,
      img: hero2,
      alt: "Boat on Lake",
      width: 800,
    height: 600
    },
    {
      id: 3,
      img: hero3,
      alt: "Rice Terraces",
      width: 800,
      height: 600
    }
  ];

  const packages = [
    {
      id: 1,
      title: "Espresso Iced",
      features: ["Moyen", "Grande"],
      image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=400&h=300&fit=crop",
      rating: 4.8
    },
    {
      id: 2,
      title: "Espresso Hot",
      features: ["Moyen", "Grande"],
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop",
      rating: 4.7
    },
    {
      id: 3,
      title: "Non-Coffee",
      features: ["Moyen", "Grande"],
      image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=300&fit=crop",
      rating: 4.9
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const toggleSavePackage = (packageId) => {
    setSavedPackages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(packageId)) {
        newSet.delete(packageId);
      } else {
        newSet.add(packageId);
      }
      return newSet;
    });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    
    <motion.div className="min-h-screen h-400 lg:h-250 bg-gradient-to-br from-stone-900 via-olive-850 to-slate-400 text-white"
     initial={{ width: 0, opacity: 0 }}
      animate={{ width: "100vw", opacity: 1 }}
      exit={{
        x: window.innerWidth,
        opacity: 0,
        transition: { duration: 0.1, ease: "easeInOut"},
      }}
      transition={{ duration: 0.1, ease: "easeInOut" }}
     >
      {/* Header */} 
      
      <header className="relative z-50 px-4 sm:px-6 lg:px-8 py-4">
        
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img className='w-12' src={logo} alt="" />
            <span className="text-xl font-bold text-amber-50">Eris Cafe.</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-amber-200 transition-colors font-medium text-amber-50">HOME</a>
            <RouterLink to={"/menu"} className="hover:text-amber-200 transition-colors font-medium text-amber-50">MENU</RouterLink>
            <RouterLink to={"/cart"} className="hover:text-amber-200 transition-colors font-medium text-amber-50">CART</RouterLink>
            <a href="#" className="hover:text-amber-200 transition-colors font-medium text-amber-50">ABOUT US</a>
          </div>

          {/* Profile & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">JD</span>
              </div>
            </div>
            
            <button 
              className="md:hidden text-amber-50 hover:text-amber-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-amber-900/95 backdrop-blur-sm p-4 space-y-4">
            <a href="#" className="block hover:text-amber-200 transition-colors font-medium text-amber-50">HOME</a>
            <a href="#" className="block hover:text-amber-200 transition-colors font-medium text-amber-50">MENU</a>
            <a href="#" className="block hover:text-amber-200 transition-colors font-medium text-amber-50">ABOUT US</a>
          </div>
        )}
      </header>
      

      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-amber-50">
                YOUR DAILY DOSE OF
                <br />
                <span className="text-amber-900">CAFFEINE</span> AND COMFORT
              </h1>
              <div className="w-8 h-8 bg-amber-100 rounded transform rotate-12 flex items-center justify-center">
              <span className="text-amber-800 font-bold">📍</span>
            </div>
              <p className="text-lg sm:text-xl text-amber-100 leading-relaxed max-w-lg">
                
               Located inside Bukidnon State University Campus, we offer a cozy ambiance and a variety of delicious coffee blends and meals to satisfy your cravings.
              </p>
              
              <div className="flex items-center space-x-2 text-amber-200">
                <span>GRAB A COFFEE OR HAVE A MEAL!</span>
              </div>
            </div>

            {/* Image Carousel */}
            <div className="relative">
              <div className="relative h-80 rounded-2xl overflow-hidden">
                <div 
                  className="flex transition-transform duration-500 ease-in-out h-full"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {heroImages.map((image, index) => (
                    <div key={image.id} className="flex-none w-full h-full relative">
                      <img
                        src={image.img}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </div>
                  ))}
                </div>
                
                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-amber-50/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-amber-50/30 transition-colors text-white text-lg"
                >
                  ←
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-amber-50/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-amber-50/30 transition-colors text-white text-lg"
                >
                  →
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {heroImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentSlide ? 'bg-amber-300' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Trip Packages */}
          <div className="bg-amber-50/10 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-amber-200/20">
            {/* Search Bar */}
            <div className="relative mb-8">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500">🔍</span>
              <input
                type="text"
                placeholder="Search For Coffee or Meals"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-16 py-4 bg-white rounded-2xl text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2">
                <span className="text-stone-400 hover:text-stone-600 transition-colors text-lg">⚙️</span>
              </button>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-white-800">Beverages</h2>

            {/* Package Cards */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {packages.map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow border border-stone-100">
                  <div className="flex gap-4">
                    <div className="relative flex-none">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-20 h-20 rounded-xl object-cover"
                      />
                      <button
                        onClick={() => toggleSavePackage(pkg.id)}
                        className="absolute -top-2 -left-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <span className={`text-lg ${
                          savedPackages.has(pkg.id) ? 'text-amber-500' : 'text-stone-400'
                        }`}>
                          {savedPackages.has(pkg.id) ? '🔖' : '📑'}
                        </span>
                      </button>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-stone-800">{pkg.title}</h3>
                        <div className="text-right">
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-amber-500">⭐</span>
                        <span className="text-sm text-stone-600">{pkg.rating}</span>
                      </div>
                      
                      <div className="space-y-1 mb-3">
                        {pkg.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm text-stone-600">
                            <div className="w-1.5 h-1.5 bg-amber-900 rounded-full" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      
                      <button className="bg-amber-900 hover:bg-amber-600 text-white font-semibold px-6 py-2 rounded-full transition-colors">
                        View More
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Action Button */}
            <div className="mt-6 flex justify-center">
              <button className="w-100 h-12 bg-amber-950 hover:bg-stone-800 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all text-white text-lg">
                LOGIN / SIGN UP
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pb-8 text-center">
          <div className="text-amber-200 text-sm">
            ALL RIGHTS RESERVE 2025
          </div>
        </footer>
      </main>
    </motion.div>
  );
};

export default Home;