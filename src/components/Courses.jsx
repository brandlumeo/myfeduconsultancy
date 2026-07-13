import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaGraduationCap,
  FaUserGraduate,
  FaHeartbeat,
  FaUserNurse,
  FaFlask,
  FaPills,
  FaCogs,
  FaBriefcase,
  FaPalette,
  FaLaptopCode,
  FaBookOpen,
  FaArrowRight,
  FaGlobe,
} from 'react-icons/fa'
import { coursesAfter12th, coursesAfterUG, coursesByCountry } from '../data/siteData'

const categoryIcons = {
  Medical: FaHeartbeat,
  Nursing: FaUserNurse,
  'Paramedical & Allied Health Sciences': FaFlask,
  'Allied Health Sciences': FaFlask,
  Pharmacy: FaPills,
  'Engineering & Technology': FaCogs,
  'Management & Commerce': FaBriefcase,
  Management: FaBriefcase,
  'Arts & Science': FaPalette,
  'Computer Applications': FaLaptopCode,
  'Commerce & Arts': FaBookOpen,
}

function CategoryPanel({ group, index, accent }) {
  const Icon = categoryIcons[group.category] || FaBookOpen
  const isAlt = index % 2 === 1

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
        isAlt
          ? 'border-brand-200 bg-gradient-to-br from-brand-50 to-white'
          : 'border-slate-100 bg-white shadow-sm'
      }`}
    >
      <div
        className={`absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-10 transition group-hover:scale-125 ${
          accent === 'ug' ? 'bg-brand-600' : 'bg-sky-500'
        }`}
      />
      <div className="relative flex items-start gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg ${
            accent === 'ug'
              ? 'bg-gradient-to-br from-brand-500 to-brand-700'
              : 'bg-gradient-to-br from-sky-500 to-brand-800'
          }`}
        >
          <Icon className="text-xl" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-bold text-brand-900">{group.category}</h3>
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
              {group.courses.length} {group.courses.length === 1 ? 'course' : 'courses'}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {group.courses.map((course) => (
              <span
                key={course}
                className="rounded-xl border border-brand-100 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-400 hover:bg-brand-50 hover:text-brand-800"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

function CountryCourseMap() {
  return (
    <div className="mt-14">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
          <FaGlobe /> Courses by Country
        </span>
        <h3 className="mt-2 text-2xl font-bold text-brand-900 sm:text-3xl">
          Which Courses in Which Country?
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          See the type of programs we help you apply for in India and popular study-abroad
          destinations.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {coursesByCountry.map((item) => (
          <article
            key={item.country}
            className={`overflow-hidden rounded-3xl border transition hover:-translate-y-1 hover:shadow-lg ${
              item.type === 'Domestic'
                ? 'border-brand-200 bg-gradient-to-br from-brand-600 to-brand-900 text-white'
                : 'border-slate-100 bg-white shadow-sm'
            }`}
          >
            <div className="border-b border-white/10 p-5">
              <div className="flex items-center justify-between gap-2">
                <h4
                  className={`text-lg font-bold ${
                    item.type === 'Domestic' ? 'text-white' : 'text-brand-900'
                  }`}
                >
                  <span className="mr-2">{item.flag}</span>
                  {item.country}
                </h4>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    item.type === 'Domestic'
                      ? 'bg-white/20 text-white'
                      : 'bg-brand-50 text-brand-700'
                  }`}
                >
                  {item.type}
                </span>
              </div>
            </div>
            <div className="p-5 pt-4">
              <p
                className={`mb-3 text-xs font-semibold uppercase tracking-wide ${
                  item.type === 'Domestic' ? 'text-brand-200' : 'text-slate-500'
                }`}
              >
                Courses we provide guidance for
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.courses.map((course) => (
                  <span
                    key={course}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                      item.type === 'Domestic'
                        ? 'bg-white/15 text-white'
                        : 'border border-brand-100 bg-brand-50 text-slate-700'
                    }`}
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default function Courses({ standalone = false }) {
  const [activeTab, setActiveTab] = useState('ug')
  const data = activeTab === 'ug' ? coursesAfter12th : coursesAfterUG
  const totalCourses = data.reduce((sum, g) => sum + g.courses.length, 0)

  return (
    <section className={standalone ? 'bg-slate-50/80 py-16 lg:py-24' : 'py-20 lg:py-28'}>
      <div className="section-container">
        {!standalone && (
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Courses We Guide
            </span>
            <h2 className="section-title mt-2">Programs After 12th & Graduation</h2>
            <p className="section-subtitle mx-auto">
              Explore undergraduate and postgraduate programs — and see which course types we guide
              for in each country.
            </p>
          </div>
        )}

        {standalone && (
          <div className="mb-12">
            <div className="mx-auto flex max-w-xl overflow-hidden rounded-2xl border border-brand-100 bg-white p-1.5 shadow-lg">
              <button
                type="button"
                onClick={() => setActiveTab('ug')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition ${
                  activeTab === 'ug'
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                <FaGraduationCap className="text-lg" />
                After 12th (UG)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('pg')}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition ${
                  activeTab === 'pg'
                    ? 'bg-sky-600 text-white shadow-md'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                <FaUserGraduate className="text-lg" />
                After UG (PG)
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <div className="rounded-2xl border border-brand-100 bg-white px-5 py-3 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-brand-600">{data.length}</p>
                <p className="text-xs font-medium text-slate-500">Categories</p>
              </div>
              <div className="rounded-2xl border border-brand-100 bg-white px-5 py-3 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-brand-600">{totalCourses}+</p>
                <p className="text-xs font-medium text-slate-500">Programs</p>
              </div>
              <div className="rounded-2xl border border-brand-100 bg-white px-5 py-3 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-brand-600">
                  {activeTab === 'ug' ? '12th+' : 'Grad+'}
                </p>
                <p className="text-xs font-medium text-slate-500">Entry Level</p>
              </div>
            </div>
          </div>
        )}

        {standalone ? (
          <div className="space-y-5">
            <div
              className={`mb-8 overflow-hidden rounded-3xl p-8 text-white lg:p-10 ${
                activeTab === 'ug'
                  ? 'bg-gradient-to-r from-brand-700 via-brand-600 to-brand-800'
                  : 'bg-gradient-to-r from-sky-700 via-brand-700 to-brand-900'
              }`}
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
                {activeTab === 'ug' ? 'Undergraduate' : 'Postgraduate'}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
                {activeTab === 'ug' ? 'Courses After 12th' : 'Courses After Graduation'}
              </h2>
              <p className="mt-3 max-w-2xl text-white/85">
                {activeTab === 'ug'
                  ? 'Medical, Nursing, Paramedical, Pharmacy, Engineering, Management, Arts & Science — we guide you to the right college.'
                  : 'MD, MS, M.Sc Nursing, MBA, MCA, M.Pharm and specialized PG programs with expert admission support.'}
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {data.map((group, index) => (
                <CategoryPanel
                  key={group.category}
                  group={group}
                  index={index}
                  accent={activeTab}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {[
              { id: 'ug', label: 'After 12th', subtitle: 'Undergraduate', data: coursesAfter12th },
              { id: 'pg', label: 'After UG', subtitle: 'Postgraduate', data: coursesAfterUG },
            ].map((tab) => (
              <div key={tab.id} className="card h-full">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
                  {tab.subtitle}
                </span>
                <h3 className="mt-3 text-2xl font-bold text-brand-900">{tab.label}</h3>
                <div className="mt-6 space-y-5">
                  {tab.data.slice(0, 3).map((group) => (
                    <div key={group.category}>
                      <h4 className="text-sm font-semibold text-brand-700">{group.category}</h4>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {group.courses.map((course) => (
                          <span
                            key={course}
                            className="rounded-lg border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  to="/courses"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-800"
                >
                  View all courses <FaArrowRight className="text-xs" />
                </Link>
              </div>
            ))}
          </div>
        )}

        <CountryCourseMap />

        <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-8 text-center text-white shadow-2xl lg:p-12">
          <p className="text-xl font-bold sm:text-2xl">Not sure which course or country is right?</p>
          <p className="mx-auto mt-3 max-w-lg text-brand-100">
            Book a free counseling session — we will match the best course and destination for you.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition hover:bg-brand-50"
          >
            Get Free Counseling
            <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>
    </section>
  )
}
