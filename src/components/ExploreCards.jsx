import { Link } from 'react-router-dom'
import {
  FaBookOpen,
  FaConciergeBell,
  FaGraduationCap,
  FaRoute,
  FaQuestionCircle,
  FaPhoneAlt,
  FaArrowRight,
} from 'react-icons/fa'

const exploreLinks = [
  {
    to: '/about',
    icon: FaGraduationCap,
    title: 'About Us',
    desc: 'Our mission, vision & why students trust us',
    color: 'from-blue-500 to-brand-700',
  },
  {
    to: '/services',
    icon: FaConciergeBell,
    title: 'Our Services',
    desc: 'Admissions, visa, counseling & more',
    color: 'from-brand-500 to-brand-800',
  },
  {
    to: '/courses',
    icon: FaBookOpen,
    title: 'Courses',
    desc: 'UG & PG programs we guide you for',
    color: 'from-indigo-500 to-brand-900',
  },
  {
    to: '/about#process',
    icon: FaRoute,
    title: 'Our Process',
    desc: 'Simple 4-step path to your admission',
    color: 'from-sky-500 to-brand-700',
  },
  {
    to: '/about#faq',
    icon: FaQuestionCircle,
    title: 'FAQ',
    desc: 'Answers to common questions',
    color: 'from-cyan-500 to-brand-800',
  },
  {
    to: '/contact',
    icon: FaPhoneAlt,
    title: 'Contact',
    desc: 'Offices in Kozhikode & Malappuram',
    color: 'from-teal-500 to-brand-900',
  },
]

export default function ExploreCards() {
  return (
    <section className="py-20 lg:py-28">
      <div className="section-container">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Explore
          </span>
          <h2 className="section-title mt-2">Everything You Need, One Click Away</h2>
          <p className="section-subtitle mx-auto">
            Browse our dedicated pages to learn about services, courses, process, and how to reach
            us.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {exploreLinks.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${item.color} opacity-10 transition group-hover:scale-150`}
                />
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}
                >
                  <Icon className="text-xl" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition group-hover:gap-3">
                  Visit page
                  <FaArrowRight className="text-xs" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
