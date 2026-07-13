import { Link } from 'react-router-dom'
import { FaQuoteLeft } from 'react-icons/fa'
import { testimonials } from '../data/siteData'

export default function Testimonials({ compact = false }) {
  const items = compact ? testimonials.slice(0, 3) : testimonials

  return (
    <section className={`bg-brand-50 ${compact ? 'py-16 lg:py-20' : 'py-20 lg:py-28'}`}>
      <div className="section-container">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Testimonials
          </span>
          <h2 className="section-title mt-2">What Our Students Say</h2>
          {!compact && (
            <p className="section-subtitle mx-auto">
              Real stories from students who achieved their dream admissions with our guidance.
            </p>
          )}
        </div>

        <div className={`grid gap-6 md:grid-cols-3 ${compact ? 'mt-10' : 'mt-14'}`}>
          {items.map((item, index) => (
            <div
              key={item.name}
              className={`card flex flex-col ${
                index === 1 ? 'md:-translate-y-2 md:shadow-lg' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-brand-900">{item.name}</p>
                  <p className="text-xs text-brand-600">{item.course}</p>
                </div>
              </div>
              <FaQuoteLeft className="mt-4 text-xl text-brand-200" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {compact && (
          <div className="mt-10 text-center">
            <Link to="/contact" className="btn-outline">
              Share Your Story — Contact Us
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
