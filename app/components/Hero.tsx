'use client'

import { scrollToSection } from '../lib/utils'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-grid-bg overflow-hidden pt-16">
      {/* Decorative dots */}
      <div className="absolute top-24 left-12 w-3 h-3 rounded-full bg-[#4285F4]" />
      <div className="absolute top-40 right-[30%] w-2.5 h-2.5 rounded-full bg-[#34A853]" />
      <div className="absolute bottom-32 left-[15%] w-3 h-3 rounded-full bg-[#EA4335]" />
      <div className="absolute top-[35%] right-16 w-2 h-2 rounded-full bg-[#FBBC05]" />
      <div className="absolute bottom-[20%] right-[20%] w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
      <div className="absolute top-[60%] left-8 w-2 h-2 rounded-full bg-primary" />

      {/* Floating brand icons — hidden on mobile */}
      <div className="hidden lg:block absolute top-32 left-[8%] animate-float">
        <div className="w-16 h-16 bg-[#FF5A5F] rounded-2xl flex items-center justify-center shadow-lg -rotate-12">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
            <path d="M12 2C8.5 2 5 5 5 9c0 3.5 5 10.5 7 13 2-2.5 7-9.5 7-13 0-4-3.5-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 6.5 12 6.5s2.5 1.1 2.5 2.5S13.4 11.5 12 11.5z"/>
          </svg>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-40 left-[10%] animate-float-reverse">
        <div className="w-14 h-14 bg-[#3B3B6D] rounded-xl flex items-center justify-center shadow-lg -rotate-[8deg]">
          <span className="text-white font-bold text-lg">V</span>
        </div>
      </div>

      <div className="hidden lg:block absolute top-28 right-[10%] animate-float">
        <div className="w-16 h-16 bg-[#003580] rounded-2xl flex items-center justify-center shadow-lg rotate-[10deg]">
          <span className="text-white font-bold text-2xl">B.</span>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-36 right-[8%] animate-float-reverse">
        <div className="w-14 h-14 bg-[#34E0A1] rounded-xl flex items-center justify-center shadow-lg rotate-[8deg]">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="currentColor">
            <circle cx="12" cy="12" r="4" />
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="12" r="2.5" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight animate-fade-in-up delay-0">
          Airbnb Assistants For{' '}
          <span className="block">Property Management</span>
        </h1>

        <p className="mt-6 text-gray-500 text-base sm:text-lg max-w-lg mx-auto animate-fade-in-up delay-200">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-primary text-white font-semibold px-8 py-3.5 rounded-full hover:bg-primary-hover transition-colors text-sm"
          >
            Schedule A Meeting →
          </button>
          <button
            onClick={() => scrollToSection('pricing')}
            className="text-gray-700 font-medium underline underline-offset-4 hover:text-primary transition-colors text-sm"
          >
            See Pricing
          </button>
        </div>
      </div>
    </section>
  )
}
