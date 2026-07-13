import { FaUniversity, FaBookReader, FaStar } from 'react-icons/fa'
import { academicAreas, topUniversities } from '../data/siteData'

export default function Academic() {
  return (
    <section id="academic" className="scroll-mt-24 py-20 lg:py-28">
      <div className="section-container">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
            <FaBookReader /> Academic
          </span>
          <h2 className="section-title mt-2">Academic Pathways & Top Universities</h2>
          <p className="section-subtitle mx-auto">
            Strong academic guidance across major streams — plus admissions support for leading
            universities in India and abroad.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {academicAreas.map((area, index) => (
            <article
              key={area.title}
              className={`rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${
                index % 2 === 0
                  ? 'border-brand-100 bg-brand-50/60'
                  : 'border-slate-100 bg-white shadow-sm'
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <FaUniversity />
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand-900">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {area.programs.map((program) => (
                  <span
                    key={program}
                    className="rounded-lg border border-brand-100 bg-white px-2.5 py-1 text-xs font-medium text-brand-700"
                  >
                    {program}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-8 text-white lg:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-100">
                <FaStar className="text-yellow-300" /> Featured Institutions
              </span>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">Top Universities We Guide For</h3>
              <p className="mt-2 max-w-2xl text-brand-100">
                We help students apply to reputed colleges and universities across India and popular
                study-abroad destinations.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {topUniversities.map((uni) => (
              <div
                key={uni.name}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm transition hover:bg-white/15"
              >
                <p className="font-semibold text-white">{uni.name}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-brand-100">
                    {uni.location}
                  </span>
                  <span className="text-brand-200">{uni.focus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
