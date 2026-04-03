'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const reviews = [
  {
    name: 'Jenny Wilson',
    role: 'Property Owner',
    rating: 4,
    initials: 'JW',
    color: '#FFB5C8',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Esther Howard',
    role: 'Airbnb Host',
    rating: 5,
    initials: 'EH',
    color: '#B5D5FF',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Robert Fox',
    role: 'Real Estate Investor',
    rating: 4,
    initials: 'RF',
    color: '#B5FFD9',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    name: 'Cameron Williamson',
    role: 'Property Manager',
    rating: 5,
    initials: 'CW',
    color: '#FFD9B5',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
]

function getIndex(i: number, length: number) {
  return ((i % length) + length) % length
}

export default function ClientReviews() {
  const [activeIndex, setActiveIndex] = useState(1)

  const prev = () => setActiveIndex((p) => getIndex(p - 1, reviews.length))
  const next = () => setActiveIndex((p) => getIndex(p + 1, reviews.length))

  const prevIdx = getIndex(activeIndex - 1, reviews.length)
  const nextIdx = getIndex(activeIndex + 1, reviews.length)

  const visibleCards = [
    { review: reviews[prevIdx], position: 'left', idx: prevIdx },
    { review: reviews[activeIndex], position: 'center', idx: activeIndex },
    { review: reviews[nextIdx], position: 'right', idx: nextIdx },
  ]

  return (
    <section id="reviews" className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Check Our Clients <span className="text-primary">Review</span>
        </h2>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="relative">
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          {visibleCards.map(({ review, position, idx }) => (
            <div
              key={idx}
              onClick={() => position !== 'center' && setActiveIndex(idx)}
              className={`rounded-2xl p-6 transition-all duration-300 cursor-pointer flex-shrink-0 ${
                position === 'center'
                  ? 'bg-white shadow-xl scale-100 sm:scale-105 w-72 sm:w-80'
                  : 'bg-gray-50 opacity-60 w-64 hidden sm:block'
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-gray-700"
                  style={{ backgroundColor: review.color }}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="text-sm font-bold">{review.name}</p>
                  <p className="text-[11px] text-gray-400">{review.role}</p>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">{review.text}</p>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      s < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation arrows */}
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Previous review"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
          aria-label="Next review"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-8">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-gray-300'
            }`}
            aria-label={`Go to review ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
