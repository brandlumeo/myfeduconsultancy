import { processSteps } from '../data/siteData'
import { FaComments, FaListAlt, FaFileSignature, FaPassport, FaCheck } from 'react-icons/fa'

const stepIcons = [FaComments, FaListAlt, FaFileSignature, FaPassport]

export default function Process({ standalone = false }) {
  return (
    <section className={standalone ? 'bg-transparent' : 'py-20 lg:py-28'}>
      <div className="section-container">
        {!standalone && (
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              How It Works
            </span>
            <h2 className="section-title mt-2">Simple 4-Step Process</h2>
            <p className="section-subtitle mx-auto">
              Our streamlined admission process makes it easy to go from consultation to confirmed
              admission.
            </p>
          </div>
        )}

        {standalone ? (
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-6 top-4 bottom-4 w-1 rounded-full bg-gradient-to-b from-brand-400 via-brand-600 to-brand-800 sm:left-8 lg:left-1/2 lg:-translate-x-1/2" />

            <div className="space-y-10 lg:space-y-14">
              {processSteps.map((item, index) => {
                const Icon = stepIcons[index]
                const isLeft = index % 2 === 0

                return (
                  <div
                    key={item.step}
                    className={`relative flex flex-col gap-4 pl-16 sm:pl-20 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-16 ${
                      isLeft ? '' : ''
                    }`}
                  >
                    <div
                      className={`absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white shadow-lg ring-4 ring-white sm:h-16 sm:w-16 sm:text-xl lg:left-1/2 lg:-translate-x-1/2`}
                    >
                      {item.step}
                    </div>

                    <div className={`${isLeft ? 'lg:pr-12 lg:text-right' : 'lg:col-start-2 lg:pl-12'}`}>
                      <div
                        className={`rounded-3xl border border-brand-100 bg-gradient-to-br from-white to-brand-50 p-6 shadow-lg transition hover:shadow-xl sm:p-8 ${
                          isLeft ? 'lg:ml-auto' : ''
                        }`}
                      >
                        <div
                          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 ${
                            isLeft ? 'lg:ml-auto' : ''
                          }`}
                        >
                          <Icon className="text-xl" />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
                          Step {item.step}
                        </span>
                        <h3 className="mt-1 text-2xl font-bold text-brand-900">{item.title}</h3>
                        <p className="mt-3 text-slate-600">{item.description}</p>
                        <div
                          className={`mt-4 flex items-center gap-2 text-sm font-medium text-green-600 ${
                            isLeft ? 'lg:justify-end' : ''
                          }`}
                        >
                          <FaCheck /> Free with consultation
                        </div>
                      </div>
                    </div>

                    {isLeft && <div className="hidden lg:block" />}
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, index) => (
              <div key={item.step} className="relative text-center">
                {index < processSteps.length - 1 && (
                  <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-brand-200 lg:block" />
                )}
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white shadow-lg">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
