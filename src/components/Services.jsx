import {
  FaBook,
  FaSchool,
  FaCompass,
  FaFileAlt,
  FaGlobeAmericas,
  FaAward,
  FaArrowRight,
} from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { services } from '../data/siteData'

const iconMap = {
  book: FaBook,
  school: FaSchool,
  compass: FaCompass,
  document: FaFileAlt,
  globe: FaGlobeAmericas,
  award: FaAward,
}

export default function Services({ standalone = false }) {
  return (
    <section className={standalone ? 'py-16 lg:py-24' : 'bg-brand-50 py-20 lg:py-28'}>
      <div className="section-container">
        {!standalone && (
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Our Services
            </span>
            <h2 className="section-title mt-2">Complete Admission Support</h2>
            <p className="section-subtitle mx-auto">
              From choosing the right course to securing your seat — we handle every step.
            </p>
          </div>
        )}

        {standalone ? (
          <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon]
              const layouts = [
                'lg:col-span-5 lg:row-span-2 bg-gradient-to-br from-brand-600 to-brand-900 text-white border-0 min-h-[320px]',
                'lg:col-span-4 bg-white',
                'lg:col-span-3 bg-brand-50',
                'lg:col-span-3 bg-white',
                'lg:col-span-4 bg-gradient-to-br from-sky-50 to-white',
                'lg:col-span-5 bg-white',
              ]
              const featured = index === 0

              return (
                <div
                  key={service.title}
                  className={`group relative overflow-hidden rounded-3xl border border-slate-100 p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${layouts[index]}`}
                >
                  {featured && (
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
                  )}
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${
                      featured
                        ? 'bg-white/20 text-white'
                        : 'bg-brand-100 text-brand-600 group-hover:bg-brand-600 group-hover:text-white'
                    }`}
                  >
                    <Icon className="text-2xl" />
                  </div>
                  <h3
                    className={`relative mt-6 text-xl font-bold ${
                      featured ? 'text-white sm:text-2xl' : 'text-brand-900'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`relative mt-3 text-sm leading-relaxed ${
                      featured ? 'text-brand-100 sm:text-base' : 'text-slate-600'
                    }`}
                  >
                    {service.description}
                  </p>
                  {featured && (
                    <Link
                      to="/contact"
                      className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
                    >
                      Get started <FaArrowRight className="text-xs" />
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon]
              return (
                <div key={service.title} className="card group hover:border-brand-200">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-brand-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
