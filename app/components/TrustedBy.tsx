'use client'

const logos = [
  { name: 'airbnb', color: '#FF5A5F', text: 'airbnb' },
  { name: 'Booking.com', color: '#003580', text: 'Booking.com' },
  { name: 'Vrbo', color: '#3B3B6D', text: 'Vrbo' },
  { name: 'Tripadvisor', color: '#34E0A1', text: 'Tripadvisor' },
  { name: 'agoda', color: '#5C2D91', text: 'agoda' },
  { name: 'Expedia', color: '#00355F', text: 'Expedia' },
  { name: 'HomeToGo', color: '#FF6B35', text: 'HomeToGo' },
]

function LogoItem({ logo }: { logo: typeof logos[0] }) {
  return (
    <div className="flex-shrink-0 mx-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
      <span
        className="text-xl sm:text-2xl font-bold tracking-tight"
        style={{ color: logo.color }}
      >
        {logo.text}
      </span>
    </div>
  )
}

export default function TrustedBy() {
  const doubled = [...logos, ...logos]

  return (
    <section className="py-12 bg-white overflow-hidden">
      <p className="text-center text-sm font-semibold text-gray-800 mb-8 tracking-wide">
        Trusted by leaders in 50+ industries
      </p>
      <div className="relative">
        <div className="flex marquee-track" style={{ width: 'max-content' }}>
          {doubled.map((logo, i) => (
            <LogoItem key={`${logo.name}-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  )
}
