import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {Link as RouterLink} from 'react-router-dom';
import logo from '../assets/cafe_logo.png'



const Menu = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedPackages, setSavedPackages] = useState(new Set());

  const heroImages = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1564671165093-20688ff1fffa?q=80&w=1298&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dw=800&h=600&fit=crop",
      alt: "MEALS & SNACKS"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1588483977150-9c2127ab7bcc?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dw=800&h=600&fit=crop",
      alt: "Boat on Lake"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1597733153203-a54d0fbc47de?q=80&w=2180&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dw=800&h=600&fit=crop",
      alt: "Rice Terraces"
    }
  ];

  


  return (
    <motion.div  className="min-h-screen h-400 bg-gradient-to-br from-stone-900 via-olive-950 to-slate-400 text-white lg:h-280" 
    initial={{ width: 0, opacity: 0 }}
    animate={{ width: "100vw", opacity: 1 }}
    exit={{
      x: window.innerWidth,
      opacity: 0,
      transition: { duration: 0.1, ease: "easeInOut" },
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
                   <RouterLink to={"/home"} className="hover:text-amber-200 transition-colors font-medium text-amber-50">HOME</RouterLink>
                   <a href="#" className="hover:text-amber-200 transition-colors font-medium text-amber-50">MENU</a>
                   <RouterLink to={"/cart"} className="hover:text-amber-200 transition-colors font-medium text-amber-50">CART</RouterLink>
                   <a href="#" className="hover:text-amber-200 transition-colors font-medium text-amber-50">ABOUT US</a>
                 </div>
       
                 {/* Profile & Mobile Menu */}
                 <div className="flex items-center space-x-4">
                   <div className="hidden md:flex items-center space-x-2">
                     <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                       <span className="text-sm font-bold text-white">AM</span>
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
            <a href="#" className="block hover:text-amber-200 transition-colors font-medium text-amber-50">OFFER</a>
            <a href="#" className="block hover:text-amber-200 transition-colors font-medium text-amber-50">FOR YOU</a>
            <a href="#" className="block hover:text-amber-200 transition-colors font-medium text-amber-50">ABOUT US</a>
          </div>
        )}
      </header>

      {/* Hero Section - 3 Divisions */}
      <main className="px-4 sm:px-6 lg:px-8 h-screen flex flex-col">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 mb-8">
          
          {/* Left Section - Explore Dreams */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-700/80 to-amber-900/80 backdrop-blur-sm border border-amber-200/20">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImages[0].url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            <div className="relative z-10 h-full flex flex-col justify-between p-6 lg:p-8 text-white">
              <div>
                <div className="text-2xl mb-2">🥡</div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  MEALS &
                  <br />
                  <span className="text-amber-300">SNACKS</span>
                </h2>
                <p className="text-amber-100 text-sm lg:text-base leading-relaxed">
                  Discover breathtaking peaks and pristine wilderness with our expert mountain guides.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center text-amber-200 text-sm">
                  <span className="mr-2">🍜</span>
                  <span>Freshly Cook.</span>
                </div>
                <RouterLink to={"/mealpage"}>
                <button className="w-full bg-amber-700 hover:bg-amber-600 text-white font-semibold py-3 px-6 rounded-full transition-all hover:scale-105 shadow-lg">
                  ORDER FOOD
                </button>
                </RouterLink>
              </div>
            </div>
          </div>

          {/* Center Section - Water Adventures */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-700/80 to-slate-900/80 backdrop-blur-sm border border-blue-200/20">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImages[1].url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            <div className="relative z-10 h-full flex flex-col justify-between p-6 lg:p-8 text-white">
              <div>
                <div className="text-2xl mb-2">🥤</div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  COFFEE &
                  <br />
                  <span className="text-slate-500">NON-COFFEE</span>
                </h2>
                <p className="text-blue-100 text-sm lg:text-base leading-relaxed">
                  Dive into crystal-clear waters and experience the ultimate aquatic adventures.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center text-blue-200 text-sm">
                  <span className="mr-2">☕</span>
                  <span>Blend and Brew.</span>
                </div>
                <RouterLink to={"/beveragepage"}>

                <button className="w-full bg-slate-500 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-full transition-all hover:scale-105 shadow-lg">
                  ORDER DRINKS
                </button>
                </RouterLink>
              </div>
            </div>
          </div>

          {/* Right Section - Cultural Experiences */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-700/80 to-stone-900/80 backdrop-blur-sm border border-stone-200/20">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImages[2].url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            <div className="relative z-10 h-full flex flex-col justify-between p-6 lg:p-8 text-white">
              <div>
                <div className="text-2xl mb-2">🫓</div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-tight">
                  BREAD &
                  <br />
                  <span className="text-stone-500">COOKIES</span>
                </h2>
                <p className="text-stone-50 text-sm lg:text-base leading-relaxed">
                  Immerse yourself in rich traditions and authentic local experiences around the world.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center text-stone-200 text-sm">
                  <span className="mr-2">🥐</span>
                  <span>Freshly Baked.</span>
                </div>
                <RouterLink to={"/pastriespage"}>

                <button className="w-full bg-stone-500 hover:bg-stone-600 text-white font-semibold py-3 px-6 rounded-full transition-all hover:scale-105 shadow-lg">
                  ORDER PASTRIES
                </button>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>

        {/* Main Call-to-Action Section */}
        <div className="bg-amber-50/10 backdrop-blur-sm rounded-3xl p-6 lg:p-8 border border-amber-200/20 mb-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-amber-50 mb-6">
              BOOK THE CAFE
              <br />
              <span className="text-amber-300">CO-WORK</span> WITH US
            </h1>
            
            <p className="text-lg sm:text-xl text-amber-100 leading-relaxed mb-8 max-w-2xl mx-auto">
              Book a table at Eris Cafe and enjoy a perfect blend of productivity and relaxation in our cozy co-working space.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
              <div className="relative flex-1 max-w-md">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500">📓</span>
                <input
                  type="text"
                  placeholder="What meeting are you planning?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-full text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-lg"
                />
              </div>
              <RouterLink to={'/booking'} className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 shadow-lg">
                Book Now
              </RouterLink>
            </div>

            <div className="flex items-center justify-center space-x-2 text-amber-200">
              <span className="text-lg">📅</span>
              <span>October 20, 2025</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pb-4 text-center">
          <div className="text-amber-200 text-sm">
            MADE WITH LUV BY: BSIT-3C
          </div>
        </footer>
      </main>
    </motion.div>
  );
};

export default Menu;