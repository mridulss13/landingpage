import React from 'react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          {/* Sound Wave Icon */}
          <div className="flex items-end gap-1 h-6">
            <div className="w-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full h-3 group-hover:h-4 transition-all duration-300"></div>
            <div className="w-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full h-5 group-hover:h-6 transition-all duration-300 delay-75"></div>
            <div className="w-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full h-4 group-hover:h-5 transition-all duration-300 delay-150"></div>
            <div className="w-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full h-6 group-hover:h-7 transition-all duration-300 delay-75"></div>
            <div className="w-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-full h-3 group-hover:h-4 transition-all duration-300"></div>
          </div>
          
          {/* Logo Text with Gradient */}
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 bg-clip-text text-transparent tracking-tight">
            SoundWave
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">
            Features
          </a>
          <a href="#testimonials" className="text-gray-700 hover:text-blue-600 transition-colors">
            Testimonials
          </a>
          <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">
            Pricing
          </a>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
          Get Started
        </button>
      </nav>
    </header>
  );
}

