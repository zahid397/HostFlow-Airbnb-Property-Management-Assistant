'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { scrollToSection } from '../lib/utils'

const faqs = [
  {
    q: 'Is there a free trial available?',
    a: 'Yes, you can try us for free for 30 days. If you want, we\'ll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible.',
  },
  {
    q: 'Can I change my plan later?',
    a: 'Of course! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'You can cancel your subscription at any time. Your access will continue until the end of your current billing period.',
  },
  {
    q: 'Can other info be added to an invoice?',
    a: 'Yes, you can add additional information such as your company name, VAT number, and billing address to your invoices from the settings page.',
  },
  {
    q: 'How does billing work?',
    a: 'We offer monthly and yearly billing options. Yearly plans come with a 25% discount. All payments are processed securely through Stripe.',
  },
  {
    q: 'How do I change my account email?',
    a: 'You can update your account email from the profile settings page. A verification email will be sent to your new address.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-20 px-4 max-w-3xl mx-auto">
      <div className="bg-gray-50 rounded-3xl p-8 sm:p-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Frequently asked <span className="text-primary">questions</span>
          </h2>
          <p className="mt-3 text-gray-500 text-sm">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="divide-y divide-gray-200">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} className="py-5">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-sm font-bold text-gray-900 pr-4">{faq.q}</span>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                    isOpen ? 'border-primary text-primary' : 'border-gray-300 text-gray-400'
                  }`}>
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-48 mt-3' : 'max-h-0'
                  }`}
                >
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Still have questions */}
        <div className="text-center mt-12 pt-10 border-t">
          <div className="flex justify-center -space-x-2 mb-4">
            {['#FFB5C8', '#B5D5FF', '#B5FFD9'].map((c, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-white"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <h3 className="font-bold text-lg">Still have Questions?</h3>
          <p className="text-sm text-gray-500 mt-1">
            Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="mt-5 bg-primary text-white font-semibold px-7 py-3 rounded-full hover:bg-primary-hover transition-colors text-sm"
          >
            Get in touch
          </button>
        </div>
      </div>
    </section>
  )
}
