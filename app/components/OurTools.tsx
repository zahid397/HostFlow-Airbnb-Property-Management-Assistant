'use client'

const tools = [
  { name: 'PriceLabs', emoji: '📊', color: '#EF4444' },
  { name: 'Wheelhouse', emoji: '🏠', color: '#8B5CF6' },
  { name: 'Beyond Pricing', emoji: '💰', color: '#10B981' },
  { name: 'Hostfully', emoji: '🏡', color: '#F59E0B' },
  { name: 'Guesty', emoji: '🔑', color: '#3B82F6' },
  { name: 'Lodgify', emoji: '🛏️', color: '#EC4899' },
  { name: 'Airbnb', emoji: '❤️', color: '#FF5A5F' },
  { name: 'Booking.com', emoji: '📘', color: '#003580' },
  { name: 'Vrbo', emoji: '🏖️', color: '#3B3B6D' },
]

export default function OurTools() {
  return (
    <section id="tools" className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Our <span className="text-primary">Tools</span>
        </h2>
        <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        {tools.map((t, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl border border-gray-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer bg-white"
          >
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
              style={{ backgroundColor: `${t.color}15` }}
            >
              {t.emoji}
            </div>
            <span className="font-semibold text-sm text-gray-800">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
