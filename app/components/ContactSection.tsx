'use client'

import { useState, FormEvent } from 'react'
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react'

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false)
  const [succeeded, setSucceeded] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setErrors([])

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch('https://formspree.io/f/maqldojp', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setSucceeded(true)
        form.reset()
      } else {
        const json = await res.json()
        setErrors(json.errors?.map((err: { message: string }) => err.message) || ['Something went wrong.'])
      }
    } catch {
      setErrors(['Network error. Please try again.'])
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
        {/* Left — info */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-500 text-sm mb-10">
            We&apos;d love to hear from you. Reach out and we&apos;ll get back to you within 24 hours.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-primary-bg rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-1">Email</p>
                <a href="mailto:hello@airbnbassist.com" className="text-sm font-semibold hover:text-primary transition-colors">
                  hello@airbnbassist.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-primary-bg rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-1">Phone</p>
                <a href="tel:+15550000000" className="text-sm font-semibold hover:text-primary transition-colors">
                  +1 (555) 000-0000
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 bg-primary-bg rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium mb-1">Location</p>
                <p className="text-sm font-semibold">100 Main Street, New York</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-10">
            <a
              href="mailto:hello@airbnbassist.com"
              className="border border-primary text-primary text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              Email Us
            </a>
            <a
              href="tel:+15550000000"
              className="border border-primary text-primary text-xs font-semibold px-6 py-2.5 rounded-full hover:bg-primary hover:text-white transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>

        {/* Right — form */}
        <div className="bg-gray-50 rounded-2xl p-8">
          {succeeded ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle className="w-14 h-14 text-green-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
              <p className="text-sm text-gray-500">We&apos;ll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your property..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition bg-white resize-none"
                />
              </div>

              {errors.length > 0 && (
                <div className="text-xs text-red-500 space-y-1">
                  {errors.map((err, i) => <p key={i}>{err}</p>)}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary text-white font-semibold py-3.5 rounded-full hover:bg-primary-hover transition-colors text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
