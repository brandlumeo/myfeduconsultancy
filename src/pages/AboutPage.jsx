import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import About from '../components/About'
import Team from '../components/Team'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import FAQ from '../components/FAQ'
import Stats from '../components/Stats'
import { stats } from '../data/siteData'

export default function AboutPage() {
  const location = useLocation()

  useEffect(() => {
    document.title = 'About | Make Your Future'
  }, [])

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
      }
    }
  }, [location.hash])

  return (
    <>
      <PageBanner
        variant="split"
        badge="Who We Are"
        crumb="About"
        title="About Make Your Future"
        subtitle="A trusted education consultancy helping students achieve admissions in India and abroad with transparency and expert guidance."
      >
        <div className="grid max-w-4xl gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-center backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-brand-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </PageBanner>

      <About standalone />
      <Team />
      <WhyChooseUs />

      <section id="process" className="scroll-mt-24 border-t border-brand-100 bg-white py-16 lg:py-24">
        <div className="section-container mb-12 text-center lg:mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            How It Works
          </span>
          <h2 className="section-title mt-2">Your Path to Admission</h2>
          <p className="section-subtitle mx-auto">
            A simple, transparent 4-step process from first consultation to confirmed admission.
          </p>
        </div>
        <Process standalone />
        <div className="section-container mt-12 text-center lg:mt-16">
          <Link to="/contact" className="btn-primary">
            Book Free Consultation
          </Link>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-slate-100 bg-slate-50 py-16 lg:py-24">
        <div className="section-container mb-10 text-center lg:mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Help Center
          </span>
          <h2 className="section-title mt-2">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto">
            Quick answers about our services, admission process, courses, and office locations.
          </p>
        </div>
        <FAQ standalone />
        <div className="section-container mt-12">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-800 px-8 py-10 text-center text-white">
            <h3 className="text-xl font-bold sm:text-2xl">Still Have Questions?</h3>
            <p className="mx-auto mt-2 max-w-md text-brand-100">
              Our counselors are happy to help — reach out anytime.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Stats variant="dark" />
    </>
  )
}
