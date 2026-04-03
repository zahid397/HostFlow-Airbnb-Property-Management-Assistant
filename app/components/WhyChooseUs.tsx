'use client'

import { useState } from 'react'
import { CheckCircle, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { scrollToSection } from '../lib/utils'

const checklistItems = [
  'Brilliant Client Service',
  'Flexibility & Adaptability',
  'We make it Personal',
  'We have expert in our team',
]

const months = ['January','February','March','April','May','June','July','August','September','October','November','December']

function getDaysInMonth(month: number, year: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfWeek(month: number, year: number) {
  return new Date(year, month, 1).getDay()
}

export default function WhyChooseUs() {
  const [monthIndex, setMonthIndex] = useState(9) // October
  const year = 2024
  const daysInMonth = getDaysInMonth(monthIndex, year)
  const firstDay = getFirstDayOfWeek(monthIndex, year)
  // Adjust so Monday = 0
  const startDay = firstDay === 0 ? 6 : firstDay - 1

  const prevMonth = () => setMonthIndex((p) => (p === 0 ? 11 : p - 1))
  const nextMonth = () => setMonthIndex((p) => (p === 11 ? 0 : p + 1))

  const highlighted = monthIndex === 9 ? [9, 10] : []

  return (
    <section id="about" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="bg-primary-bg rounded-3xl p-8 sm:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Few Reasons Why you Choose us?
            </h2>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation.
            </p>

            <ul className="mt-8 space-y-4">
              {checklistItems.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-800">{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => scrollToSection('contact')}
              className="mt-8 bg-primary text-white font-semibold px-8 py-3.5 rounded-full hover:bg-primary-hover transition-colors text-sm"
            >
              Schedule A Meeting →
            </button>
          </div>

          {/* Right — visual mockup */}
          <div className="relative">
            {/* Brand icons top-right */}
            <div className="absolute -top-4 right-0 grid grid-cols-2 gap-2 z-10">
              <div className="w-10 h-10 bg-[#FF5A5F] rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <div className="w-10 h-10 bg-[#3B3B6D] rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">V</span>
              </div>
              <div className="w-10 h-10 bg-[#003580] rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">B.</span>
              </div>
              <div className="w-10 h-10 bg-[#34E0A1] rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-xs">T</span>
              </div>
            </div>

            {/* Price widget */}
            <div className="absolute top-6 right-20 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-3 z-10">
              <div className="w-8 h-8 bg-[#FF5A5F] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-[10px]">A</span>
              </div>
              <div>
                <p className="text-sm font-bold">$75<span className="text-[10px] font-normal text-gray-400">/night</span></p>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>

            {/* Main image placeholder */}
            <div className="bg-gradient-to-br from-pink-200 via-pink-100 to-white rounded-3xl h-80 sm:h-96 flex items-end justify-center overflow-hidden">
              <div className="w-48 h-64 bg-gradient-to-t from-blue-900 to-blue-600 rounded-t-full opacity-30" />
            </div>

            {/* Calendar widget */}
            <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg p-4 z-10 w-56">
              <div className="flex items-center justify-between mb-3">
                <button onClick={prevMonth} className="p-1 hover:bg-gray-100 rounded">
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-semibold">
                  {months[monthIndex]}
                </span>
                <button onClick={nextMonth} className="p-1 hover:bg-gray-100 rounded">
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-7 gap-0.5 text-[10px] text-center">
                {['Mo','Tu','We','Th','Fr','Sa','Su'].map((d) => (
                  <span key={d} className="font-semibold text-gray-400 py-1">{d}</span>
                ))}
                {[...Array(startDay)].map((_, i) => (
                  <span key={`e-${i}`} />
                ))}
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1
                  const isHighlighted = highlighted.includes(day)
                  return (
                    <span
                      key={day}
                      className={`py-1 rounded text-[10px] ${
                        isHighlighted
                          ? 'bg-primary text-white font-bold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {day}
                    </span>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
