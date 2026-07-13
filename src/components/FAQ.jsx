import { useState } from 'react'
import { FaChevronDown, FaSearch } from 'react-icons/fa'
import { faqs } from '../data/siteData'

export default function FAQ({ standalone = false }) {
  const [openIndex, setOpenIndex] = useState(0)
  const [search, setSearch] = useState('')

  const filtered = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  )

  const list = filtered.length || !search ? filtered : []

  return (
    <section className={standalone ? 'bg-transparent' : 'py-20 lg:py-28'}>
      <div className="section-container">
        {!standalone && (
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">FAQ</span>
            <h2 className="section-title mt-2">Frequently Asked Questions</h2>
            <p className="section-subtitle mx-auto">
              Find answers to common questions about our services and admission process.
            </p>
          </div>
        )}

        {standalone && (
          <div className="mx-auto mb-10 max-w-2xl">
            <div className="relative">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setOpenIndex(0)
                }}
                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm shadow-sm transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          </div>
        )}

        <div
          className={`mx-auto max-w-3xl space-y-3 ${standalone ? '' : 'mt-14'} ${
            standalone ? 'lg:max-w-4xl' : ''
          }`}
        >
          {(list.length ? list : faqs).map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? 'border-brand-300 bg-brand-50/60 shadow-md'
                    : 'border-slate-100 bg-white shadow-sm hover:border-brand-200'
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="flex items-start gap-3 font-semibold text-brand-900">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs text-white">
                      {index + 1}
                    </span>
                    {faq.question}
                  </span>
                  <FaChevronDown
                    className={`shrink-0 text-brand-600 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-brand-100 px-6 py-4 pl-[3.25rem]">
                    <p className="text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {standalone && search && list.length === 0 && (
          <p className="mt-8 text-center text-slate-500">No questions match your search.</p>
        )}
      </div>
    </section>
  )
}
