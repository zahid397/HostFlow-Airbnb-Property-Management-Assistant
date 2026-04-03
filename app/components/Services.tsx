'use client'

import { ClipboardList, CalendarCheck, Sparkles, Star, BarChart3, MessageCircleQuestion } from 'lucide-react'

const services = [
  {
    icon: ClipboardList,
    title: 'Manage Property Listings',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    icon: CalendarCheck,
    title: 'Manage Customer Bookings',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    icon: Sparkles,
    title: 'Schedule House Cleaning',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    icon: Star,
    title: 'Monitor Guest Reviews',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    icon: BarChart3,
    title: 'Track & Report Expenses',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    icon: MessageCircleQuestion,
    title: 'Guest Inquiry & Support',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <span className="text-primary text-sm font-semibold tracking-wide uppercase">What We Offer</span>
        <h2 className="text-3xl sm:text-4xl font-bold mt-3">
          Our <span className="text-primary">Service</span>
        </h2>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => {
          const Icon = s.icon
          return (
            <div
              key={i}
              className="group border border-gray-100 rounded-2xl p-7 hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>
              <button className="text-xs font-semibold border border-primary text-primary px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-colors">
                Read More
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
