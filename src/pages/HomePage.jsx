import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import About from '../components/About'
import Team from '../components/Team'
import Services from '../components/Services'
import Courses from '../components/Courses'
import Destinations from '../components/Destinations'
import Academic from '../components/Academic'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import { siteInfo } from '../data/siteData'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Make Your Future | Education Consultancy'
  }, [])

  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Team />
      <Services />
      <Courses />
      <Destinations />
      <Academic />
      <WhyChooseUs />
      <Process />
      <Testimonials compact />
      <FAQ />
      <Contact />

      <section className="relative overflow-hidden bg-brand-600 py-16 lg:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-brand-300 blur-3xl" />
        </div>
        <div className="section-container relative text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">
            Book a free consultation with {siteInfo.name} and take the first step toward your dream
            career.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact" className="btn-primary bg-white text-brand-700 hover:bg-brand-50">
              Book Free Consultation
            </Link>
            <Link
              to="/courses"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
