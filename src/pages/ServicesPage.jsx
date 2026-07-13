import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import Services from '../components/Services'

export default function ServicesPage() {
  useEffect(() => {
    document.title = 'Services | Make Your Future'
  }, [])

  return (
    <>
      <PageBanner
        variant="pattern"
        badge="What We Offer"
        crumb="Services"
        title="Complete Admission Support"
        subtitle="From course selection to visa assistance — we handle every step of your education journey with care and expertise."
      />
      <Services standalone />
      <section className="border-t border-brand-100 bg-slate-50 py-16">
        <div className="section-container">
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-white p-8 shadow-lg lg:grid-cols-2 lg:p-12">
            <div>
              <h2 className="text-2xl font-bold text-brand-900 sm:text-3xl">
                Need Personalized Guidance?
              </h2>
              <p className="mt-3 text-slate-600">
                Every student is unique. Our counselors create a custom admission plan based on your
                profile, budget, and career goals.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Link to="/about#process" className="btn-outline text-center">
                See Our Process
              </Link>
              <Link to="/contact" className="btn-primary text-center">
                Talk to a Counselor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
