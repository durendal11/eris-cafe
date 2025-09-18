import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
import Booking from './pages/Booking'
import MealPage from './pages/MealPage'
import BeveragePage from './pages/BeveragePage'
import PastriesPage from './pages/PastriesPage'
import Cart from './pages/CartPage'
import { AnimatePresence } from 'framer-motion'

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode='wait'>
     <Routes location={location} key={location.pathname}>
        <Route path="/home" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/mealpage" element={<MealPage />} />
        <Route path="/beveragepage" element={<BeveragePage />} />
        <Route path="/pastriespage" element={<PastriesPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<Home />} /> 
      </Routes>
    </AnimatePresence>
  )
}

export default AnimatedRoutes