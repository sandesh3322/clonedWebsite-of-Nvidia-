"use client"
import React, { useState } from 'react';
import { Search, MapPin, User, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="bg-white border-b-gray-600 text-gray-800 fixed top-0 left-0 right-0 z-50 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-1 h-auto">
          <div className="flex items-center justify-between h-15">
            {/* Left Side - Logo and Main Links */}
            <div className="flex items-center space-x-10">
              {/* Logo */}
              <div className="shrink-0">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkb9naqaG3UhOjNzK_qe8AtD-bkZwTOjDPNw&s" 
                  alt="NVIDIA Logo" 
                  className="h-9 w-auto object-contain transition-transform hover:scale-105"
                />
              </div>

              {/* Desktop Navigation - Left */}
              <div className="hidden lg:flex items-center space-x-8">
                <a href="#products" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-all duration-300 relative group">
                  Products
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#solutions" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-all duration-300 relative group">
                  Solutions
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#industries" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-all duration-300 relative group">
                  Industries
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </div>
            </div>

            {/* Right Side - Shop, Drivers, Support and Icons */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#shop" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-all duration-300 relative group">
                Shop
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#drivers" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-all duration-300 relative group">
                Drivers
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#support" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-all duration-300 relative group">
                Support
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </a>

              {/* Divider */}
              <div className="h-8 w-px bg-linear-to-b from-transparent via-gray-400 to-transparent"></div>

              {/* Icons */}
              <button className="p-2 rounded-full text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-110" aria-label="Search">
                <Search size={20} />
              </button>
              <button className="p-2 rounded-full text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-110" aria-label="Location">
                <MapPin size={20} />
              </button>
              <button className="p-2 rounded-full text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-110" aria-label="Sign In">
                <User size={20} />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-linear-to-b from-[#FFF8E7] to-[#FFF5DB] border-t border-gray-200 shadow-lg">
            <div className="px-6 pt-4 pb-6 space-y-2">
              <a
                href="#products"
                className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-300 font-medium"
              >
                Products
              </a>
              <a
                href="#solutions"
                className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-300 font-medium"
              >
                Solutions
              </a>
              <a
                href="#industries"
                className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-300 font-medium"
              >
                Industries
              </a>
              <a
                href="#shop"
                className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-300 font-medium"
              >
                Shop
              </a>
              <a
                href="#drivers"
                className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-300 font-medium"
              >
                Drivers
              </a>
              <a
                href="#support"
                className="block px-4 py-3 text-gray-700 hover:text-gray-900 hover:bg-white rounded-lg transition-all duration-300 font-medium"
              >
                Support
              </a>
              <div className="border-t border-gray-300 pt-4 mt-4 flex justify-center space-x-6">
                <button className="p-3 rounded-full text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300" aria-label="Search">
                  <Search size={22} />
                </button>
                <button className="p-3 rounded-full text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300" aria-label="Location">
                  <MapPin size={22} />
                </button>
                <button className="p-3 rounded-full text-gray-700 hover:text-gray-900 hover:bg-white hover:shadow-md transition-all duration-300" aria-label="Sign In">
                  <User size={22} />
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

   
    </>
  );
}