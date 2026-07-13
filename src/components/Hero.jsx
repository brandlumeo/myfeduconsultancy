import { Link } from 'react-router-dom'
import { FaWhatsapp, FaPhone, FaArrowRight } from 'react-icons/fa'
import { siteInfo, contact } from '../data/siteData'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 pt-24 lg:pt-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-brand-300 blur-3xl" />
      </div>

      <div className="section-container relative pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-brand-100 backdrop-blur-sm">
              Domestic & International Admissions
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {siteInfo.name}
            </h1>
            <p className="mt-4 text-xl font-medium text-brand-100">{siteInfo.tagline}</p>
            <p className="mt-6 text-lg leading-relaxed text-brand-100/90">
              Expert guidance for course selection, college admissions, career counseling,
              documentation, and visa assistance.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="btn-primary gap-2 bg-white text-brand-700 hover:bg-brand-50"
              >
                Book Free Consultation
                <FaArrowRight className="text-sm" />
              </Link>
              <a
                href={siteInfo.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
              >
                <FaWhatsapp className="text-lg" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:+91${phone}`}
                  className="flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm text-brand-100 backdrop-blur-sm transition hover:bg-white/20"
                >
                  <FaPhone className="text-brand-300" />
                  +91 {phone}
                </a>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Medical & Nursing', count: '15+ Courses' },
                { label: 'Engineering & Tech', count: 'B.Tech / BE' },
                { label: 'Management', count: 'MBA / BBA' },
                { label: 'Study Abroad', count: 'Visa Support' },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-sm ${
                    i % 2 === 1 ? 'translate-y-6' : ''
                  }`}
                >
                  <p className="text-2xl font-bold text-white">{item.count}</p>
                  <p className="mt-1 text-sm text-brand-200">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 40L60 35C120 30 240 20 360 18.7C480 17.3 600 24 720 29.3C840 34.7 960 38.7 1080 37.3C1200 36 1320 28 1380 24L1440 20V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V40Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
