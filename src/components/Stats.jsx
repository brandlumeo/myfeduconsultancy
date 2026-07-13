import { stats } from '../data/siteData'

export default function Stats({ variant = 'light' }) {
  const isDark = variant === 'dark'

  return (
    <section
      className={
        isDark
          ? 'bg-brand-950 py-12'
          : 'border-y border-brand-100 bg-white py-12'
      }
    >
      <div className="section-container">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative text-center ${
                isDark ? 'rounded-xl bg-white/5 py-6' : ''
              }`}
            >
              {!isDark && index > 0 && (
                <div className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-brand-100 lg:block" />
              )}
              <div
                className={`text-3xl font-extrabold sm:text-4xl ${
                  isDark ? 'text-brand-300' : 'text-brand-600'
                }`}
              >
                {stat.value}
              </div>
              <div className={`mt-1 text-sm font-medium ${isDark ? 'text-brand-200' : 'text-slate-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
