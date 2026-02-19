import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-primary text-white sticky top-0 z-50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center py-2">
              <Logo className="h-14" />
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'About Us', 'Products', 'Services', 'Business Associates'].map((item, index) => (
                <Link
                  key={index}
                  to={item === 'Home' ? '/' : item === 'About Us' ? '/about' : `/${item.toLowerCase().replace(' ', '-')}`}
                  className="relative group px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-secondary"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </Link>
              ))}
              <Link to="/contact" className="bg-secondary px-4 py-2 rounded-md text-sm font-medium hover:bg-opacity-90 transition-all hover:scale-105 active:scale-95 shadow-md hover:shadow-lg">Contact Us</Link>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md hover:text-secondary focus:outline-none transition-transform active:scale-90">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary border-t border-blue-900 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block hover:bg-blue-950 px-3 py-2 rounded-md text-base font-medium">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block hover:bg-blue-950 px-3 py-2 rounded-md text-base font-medium">About Us</Link>
            <Link to="/products" onClick={() => setIsOpen(false)} className="block hover:bg-blue-950 px-3 py-2 rounded-md text-base font-medium">Products</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block hover:bg-blue-950 px-3 py-2 rounded-md text-base font-medium">Services</Link>
            <Link to="/business-associates" onClick={() => setIsOpen(false)} className="block hover:bg-blue-950 px-3 py-2 rounded-md text-base font-medium">Business Associates</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block bg-secondary px-3 py-2 rounded-md text-base font-medium mt-4">Contact Us</Link>
          </div>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
