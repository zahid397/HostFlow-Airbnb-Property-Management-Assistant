'use client'

import { UserPlus, Users, Headphones } from 'lucide-react'

const steps = [
  {
    num: '01',
    icon: UserPlus,
    title: 'Add requirements & sign up today',
  },
  {
    num: '02',
    icon: Users,
    title: 'Connect with your CSM & onboarding team',
  },
  {
    num: '03',
    icon: Headphones,
    title: 'Meet your STR Assistant next week',
  },
]

export default function GettingStarted() {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Getting Started is <span className="text-primary">Easy</span>
        </h2>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
        {steps.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full border-2 border-primary flex items-center justify-center mb-5">
                <span className="text-primary font-bold text-sm">{s.num}</span>
              </div>
              <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mb-5">
                <Icon className="w-8 h-8 text-gray-600" />
              </div>
              <p className="text-sm font-medium text-gray-700 max-w-[180px]">{s.title}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
