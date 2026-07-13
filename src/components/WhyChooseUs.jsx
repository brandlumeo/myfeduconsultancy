import { whyChooseUs } from '../data/siteData'
import {
  FaUserTie,
  FaEye,
  FaHeart,
  FaGlobe,
  FaMapMarkerAlt,
  FaHandsHelping,
} from 'react-icons/fa'

const icons = [FaUserTie, FaEye, FaHeart, FaGlobe, FaMapMarkerAlt, FaHandsHelping]

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-brand-900 py-20 lg:py-28">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      <div className="section-container relative">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-300">
            Why Choose Us
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Your Success Is Our Priority
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-200">
            Thousands of students trust Make Your Future for honest, expert, and personalized
            admission guidance.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index]
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-brand-400/50 hover:bg-white/10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white transition group-hover:scale-110">
                  <Icon className="text-xl" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-200">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
