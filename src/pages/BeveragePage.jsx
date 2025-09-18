import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import logo from '../assets/cafe_logo.png';

const BeveragePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      id: 1,
      name: "Grilled Salmon Teriyaki",
      description: "Fresh Atlantic salmon glazed with house-made teriyaki sauce, served with jasmine rice and steamed vegetables. A perfect balance of sweet and savory flavors.",
      price: "$28.99",
      category: "Seafood",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      dietary: ["Gluten-Free Option", "High Protein"]
    },
    {
      id: 2,
      name: "Truffle Mushroom Risotto",
      description: "Creamy Arborio rice cooked with wild mushrooms, truffle oil, and Parmesan cheese. Finished with fresh herbs and a drizzle of white truffle oil.",
      price: "$24.99",
      category: "Vegetarian",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      dietary: ["Vegetarian", "Contains Dairy"]
    },
    {
      id: 3,
      name: "Wagyu Beef Tenderloin",
      description: "Premium A5 Wagyu beef tenderloin cooked to perfection, accompanied by roasted root vegetables and red wine reduction sauce.",
      price: "$65.99",
      category: "Premium",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      dietary: ["High Protein", "Keto-Friendly"]
    },
    {
      id: 4,
      name: "Mediterranean Quinoa Bowl",
      description: "Nutritious quinoa bowl topped with grilled vegetables, chickpeas, feta cheese, olives, and tahini dressing. Fresh and healthy.",
      price: "$19.99",
      category: "Healthy",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      dietary: ["Vegan Option", "Gluten-Free", "High Fiber"]
    },
    {
      id: 5,
      name: "Lobster Thermidor",
      description: "Classic French preparation of fresh lobster in a rich, creamy sauce with herbs, served in the shell with a golden cheese crust.",
      price: "$42.99",
      category: "Seafood",
      image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      dietary: ["Contains Shellfish", "Contains Dairy"]
    },
    {
      id: 6,
      name: "Duck Confit",
      description: "Slow-cooked duck leg confit with crispy skin, served with garlic mashed potatoes, sautéed spinach, and cherry gastrique.",
      price: "$32.99",
      category: "French",
      image: "https://images.unsplash.com/photo-1432139509613-5c4255815697?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      dietary: ["High Protein", "Contains Dairy"]
    }
  ];

  return (
    <div className="relative">
      {/* Header */} 
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center space-x-3">
              <img className='w-12 h-12 rounded-full object-cover' src={logo} alt="Eris Cafe Logo" />
              <span className="text-xl font-bold text-white">Eris Cafe.</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <RouterLink to={"/home"} className="hover:text-amber-400 transition-colors font-medium text-white">
                HOME
              </RouterLink>
              <RouterLink to="/menu" className="hover:text-amber-400 transition-colors font-medium text-white">
                MENU
              </RouterLink>
              <RouterLink to="/cart" className="hover:text-amber-400 transition-colors font-medium text-white">
                CART
              </RouterLink>
              <RouterLink to="/about" className="hover:text-amber-400 transition-colors font-medium text-white">
                ABOUT US
              </RouterLink>
            </div>

            {/* Profile & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Profile Avatar */}
              <div className="hidden md:flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-sm font-bold text-white">JD</span>
                </div>
              </div>
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden text-white hover:text-amber-400 transition-colors p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
              <div className="space-y-4">
                <RouterLink 
                  to="/" 
                  className="block hover:text-amber-400 transition-colors font-medium text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  HOME
                </RouterLink>
                <RouterLink 
                  to="/menu" 
                  className="block text-amber-400 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  MENU
                </RouterLink>
                <RouterLink 
                  to="/cart" 
                  className="block hover:text-amber-400 transition-colors font-medium text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  CART
                </RouterLink>
                <RouterLink 
                  to="/about" 
                  className="block hover:text-amber-400 transition-colors font-medium text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  ABOUT US
                </RouterLink>
                <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white">JD</span>
                  </div>
                  <span className="text-white">John Doe</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <div className="relative h-screen overflow-hidden">
        {/* Background Image with Parallax Effect */}
        <div 
          className="absolute inset-0 w-full h-[120%]"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
            transform: `translateY(${scrollY * 0.5}px)`,
            willChange: 'transform'
          }}
        />
        
        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-8">
          <div className="text-center max-w-4xl">
            <div 
              className="transform transition-all duration-1000"
              style={{
                transform: `translateY(${scrollY * 0.2}px)`,
                opacity: Math.max(1 - scrollY / 500, 0)
              }}
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                Have a 
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"> Sip</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
                Experience extraordinary flavors crafted by world-class chefs using the finest ingredients
              </p>
              <button className="group relative px-8 py-4 sm:px-12 sm:py-5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-lg rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-amber-300 focus:ring-opacity-50">
                <span className="relative z-10">Explore Menu</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Signature
              <span className="text-amber-600"> Dishes</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Each dish is carefully crafted to deliver an unforgettable dining experience
            </p>
          </div>

          {/* Food Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {menuItems.map((item, index) => (
              <div 
                key={item.id}
                className="group bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div className="flex flex-col sm:flex-row">
                  {/* Image Section */}
                  <div className="w-full sm:w-1/2 h-64 sm:h-auto relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content Section */}
                  <div className="w-full sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors duration-300">
                        {item.name}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed text-sm sm:text-base">
                        {item.description}
                      </p>
                      
                      {/* Dietary Information */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.dietary.map((diet, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded border"
                          >
                            {diet}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price and Order Button */}
                    <div className="flex items-center justify-between">
                      <span className="text-2xl sm:text-3xl font-bold text-amber-600">
                        {item.price}
                      </span>
                      <button className="px-4 py-2 sm:px-6 sm:py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-400 text-sm sm:text-base">
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-bold text-lg rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-opacity-50">
              <span className="relative z-10">View Full Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeveragePage;