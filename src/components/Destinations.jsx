import { FaMapMarkerAlt, FaGlobeAsia, FaPlane } from 'react-icons/fa'
import { destinations } from '../data/siteData'

export default function Destinations() {
  return (
    <section id="destinations" className="scroll-mt-24 bg-slate-50 py-20 lg:py-28">
      <div className="section-container">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
            <FaPlane /> Destinations
          </span>
          <h2 className="section-title mt-2">Study Destinations We Guide</h2>
          <p className="section-subtitle mx-auto">
            Explore top study locations in India and abroad — we help you choose the right country,
            city, and institution for your goals.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place, index) => (
            <article
              key={place.name}
              className={`group relative overflow-hidden rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-xl ${
                place.type === 'Domestic'
                  ? 'border-brand-200 bg-gradient-to-br from-brand-600 to-brand-900 text-white'
                  : 'border-slate-100 bg-white shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    place.type === 'Domestic'
                      ? 'bg-white/20 text-white'
                      : 'bg-brand-100 text-brand-600'
                  }`}
                >
                  {place.type === 'Domestic' ? <FaGlobeAsia /> : <FaMapMarkerAlt />}
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                    place.type === 'Domestic'
                      ? 'bg-white/20 text-white'
                      : 'bg-brand-50 text-brand-700'
                  }`}
                >
                  {place.type}
                </span>
              </div>
              <h3
                className={`mt-5 text-xl font-bold ${
                  place.type === 'Domestic' ? 'text-white' : 'text-brand-900'
                }`}
              >
                {place.name}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  place.type === 'Domestic' ? 'text-brand-100' : 'text-slate-600'
                }`}
              >
                {place.highlight}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {place.places.slice(0, index === 0 ? 6 : 4).map((city) => (
                  <span
                    key={city}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                      place.type === 'Domestic'
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-50 text-slate-600'
                    }`}
                  >
                    {city}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
