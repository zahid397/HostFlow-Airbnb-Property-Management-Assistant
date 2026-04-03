'use client'

import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { scrollToSection } from '../lib/utils'

const featureList = [
  '20,000+ PNG & SVG graphics',
  'Access to 100 million stock images',
  'Upload custom icons and fonts',
  'Unlimited Sharing',
  'Upload graphics & video in up to 4k',
  'Unlimited Projects',
  'Instant Access to our design system',
  'Create teams to collaborate on designs',
]

const plans = [
  {
    name: 'Freebie',
    desc: 'Ideal for individuals who need quick access to basic features.',
    priceMonthly: 0,
    priceYearly: 0,
    highlighted: false,
    features: [true, true, false, false, false, false, false, false],
  },
  {
    name: 'Professional',
    desc: 'Ideal for individuals who need advanced features and tools for client work.',
    priceMonthly: 25,
    priceYearly: 19,
    highlighted: true,
    features: [true, true, true, true, true, true, false, false],
  },
  {
    name: 'Enterprise',
    desc: 'Ideal for businesses who need personalized services and security for large teams.',
    priceMonthly: 100,
    priceYearly: 75,
    highlighted: false,
    features: [true, true, true, true, true, true, true, true],
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Airbnb Assistent <span className="text-primary">pricing</span>
        </h2>
        <p className="mt-3 text-gray-500 text-sm">Choose a plan that&apos;s right for you</p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={`text-sm font-medium ${!yearly ? 'text-gray-900' : 'text-gray-400'}`}>
            Pay Monthly
          </span>
          <button
            onClick={() => setYearly(!yearly)}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
              yearly ? 'bg-primary' : 'bg-gray-300'
            }`}
            aria-label="Toggle yearly pricing"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
                yearly ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${yearly ? 'text-gray-900' : 'text-gray-400'}`}>
            Pay Yearly
          </span>
          {yearly && (
            <span className="text-primary text-sm font-semibold ml-1">Save 25%</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-2xl p-7 border transition-all duration-300 ${
              plan.highlighted
                ? 'bg-primary text-white border-primary scale-100 lg:scale-105 shadow-2xl order-first sm:order-none'
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <h3 className={`text-lg font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
              {plan.name}
            </h3>
            <p className={`text-xs mt-1 leading-relaxed ${plan.highlighted ? 'text-white/80' : 'text-gray-500'}`}>
              {plan.desc}
            </p>

            <div className="mt-6 mb-6">
              <span className="text-4xl font-bold">
                ${yearly ? plan.priceYearly : plan.priceMonthly}
              </span>
              <span className={`text-sm ml-1 ${plan.highlighted ? 'text-white/70' : 'text-gray-400'}`}>
                / Month
              </span>
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className={`w-full py-3 rounded-full text-sm font-semibold transition-colors ${
                plan.highlighted
                  ? 'bg-white text-primary hover:bg-gray-100'
                  : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
              }`}
            >
              Get Started Now
            </button>

            <ul className="mt-7 space-y-3">
              {featureList.map((feat, fi) => (
                <li key={fi} className="flex items-center gap-3 text-sm">
                  {plan.features[fi] ? (
                    <Check className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-white' : 'text-primary'}`} />
                  ) : (
                    <X className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-white/40' : 'text-gray-300'}`} />
                  )}
                  <span className={plan.features[fi] ? '' : plan.highlighted ? 'text-white/40' : 'text-gray-400'}>
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
