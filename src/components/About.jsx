import { siteInfo } from '../data/siteData'
import {
  FaCheckCircle,
  FaGlobe,
  FaHandshake,
  FaUserGraduate,
  FaQuoteLeft,
} from 'react-icons/fa'

const highlights = [
  { icon: FaHandshake, text: 'Transparent & honest guidance', desc: 'No hidden fees or false promises' },
  { icon: FaGlobe, text: 'India & abroad admissions', desc: 'Domestic and international pathways' },
  { icon: FaUserGraduate, text: 'Experienced counselors', desc: 'Years of admission expertise' },
  { icon: FaCheckCircle, text: 'Student-first approach', desc: 'Your goals drive every decision' },
]

export default function About({ standalone = false }) {
  return (
    <section className={standalone ? 'py-16 lg:py-24' : 'py-20 lg:py-28'}>
      <div className="section-container">
        {standalone ? (
          <div className="space-y-16 lg:space-y-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="section-title">Our Story & Commitment</h2>
                <p className="mt-6 text-lg leading-relaxed text-slate-600">{siteInfo.description}</p>
                <div className="mt-8 rounded-2xl border-l-4 border-brand-600 bg-brand-50 p-6">
                  <FaQuoteLeft className="text-brand-300" />
                  <p className="mt-3 text-base font-medium italic text-brand-900">
                    &ldquo;We believe every student deserves clear guidance and a fair chance at their
                    dream college — in India or abroad.&rdquo;
                  </p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
                {highlights.map(({ icon: Icon, text, desc }) => (
                  <div
                    key={text}
                    className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <Icon />
                    </div>
                    <p className="mt-3 text-sm font-bold text-brand-900">{text}</p>
                    <p className="mt-1 text-xs text-slate-500">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-8 text-white shadow-xl lg:p-10">
                <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/10" />
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                  Mission
                </span>
                <h3 className="mt-5 text-3xl font-bold">Empower Every Student</h3>
                <p className="mt-4 leading-relaxed text-brand-100">
                  To empower every student with the knowledge, resources, and confidence to make
                  informed education decisions and achieve their dream career — whether in India or
                  internationally.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-3xl border-2 border-brand-200 bg-white p-8 shadow-xl lg:p-10">
                <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-brand-50" />
                <span className="relative rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
                  Vision
                </span>
                <h3 className="relative mt-5 text-3xl font-bold text-brand-900">
                  Kerala&apos;s Most Trusted
                </h3>
                <p className="relative mt-4 leading-relaxed text-slate-600">
                  To be Kerala&apos;s most trusted education consultancy, recognized for transparency,
                  student success, and excellence in admission guidance.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                About Us
              </span>
              <h2 className="section-title mt-2">Building Bright Futures Through Education</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">{siteInfo.description}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 rounded-xl border border-brand-100 bg-brand-50/50 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <Icon className="text-sm" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white shadow-xl">
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <p className="mt-4 leading-relaxed text-brand-100">
                  Empower every student to make informed education decisions and achieve their dream
                  career.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-brand-200 bg-white p-8 shadow-lg lg:ml-8">
                <h3 className="text-2xl font-bold text-brand-900">Our Vision</h3>
                <p className="mt-4 leading-relaxed text-slate-600">
                  To be Kerala&apos;s most trusted education consultancy for transparent, student-first
                  guidance.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
