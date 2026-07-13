import { Link } from 'react-router-dom'
import { FaChevronRight, FaHome } from 'react-icons/fa'

const variants = {
  gradient: 'bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700',
  pattern:
    'bg-gradient-to-br from-brand-800 to-brand-950',
  wave: 'bg-gradient-to-r from-brand-700 via-brand-600 to-brand-800',
  split: 'bg-brand-900',
  minimal: 'bg-gradient-to-b from-brand-50 to-white border-b border-brand-100',
  contact: 'bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900',
}

export default function PageBanner({
  title,
  subtitle,
  badge,
  variant = 'gradient',
  children,
  crumb,
}) {
  const isLight = variant === 'minimal'
  const bgClass = variants[variant] || variants.gradient

  return (
    <section className={`relative overflow-hidden pt-24 lg:pt-28 ${bgClass}`}>
      {!isLight && (
        <>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -left-10 top-10 h-64 w-64 rounded-full bg-white blur-3xl" />
            <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-brand-300 blur-3xl" />
          </div>
          {variant === 'pattern' && (
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
          )}
          {variant === 'wave' && (
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.15) 20px, rgba(255,255,255,0.15) 40px)',
              }}
            />
          )}
        </>
      )}

      <div className="section-container relative pb-16 pt-8 lg:pb-20 lg:pt-10">
        <nav
          className={`mb-6 flex flex-wrap items-center gap-2 text-sm ${
            isLight ? 'text-slate-500' : 'text-brand-200'
          }`}
          aria-label="Breadcrumb"
        >
          <Link
            to="/"
            className={`inline-flex items-center gap-1 transition hover:underline ${
              isLight ? 'hover:text-brand-600' : 'hover:text-white'
            }`}
          >
            <FaHome className="text-xs" />
            Home
          </Link>
          <FaChevronRight className="text-[10px] opacity-60" />
          <span className={isLight ? 'font-medium text-brand-700' : 'font-medium text-white'}>
            {crumb || title}
          </span>
        </nav>

        <div className={`max-w-3xl ${variant === 'split' ? 'lg:max-w-4xl' : ''}`}>
          {badge && (
            <span
              className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                isLight
                  ? 'bg-brand-100 text-brand-700'
                  : 'bg-white/10 text-brand-100 backdrop-blur-sm'
              }`}
            >
              {badge}
            </span>
          )}
          <h1
            className={`mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl ${
              isLight ? 'text-brand-900' : 'text-white'
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-4 text-lg leading-relaxed ${
                isLight ? 'text-slate-600' : 'text-brand-100'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        {children && <div className="relative mt-10">{children}</div>}
      </div>

      {variant === 'wave' && (
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path
              d="M0 30L48 27C96 24 192 18 288 16C384 14 480 16 576 22C672 28 768 38 864 40C960 42 1056 36 1152 32C1248 28 1344 26 1392 25L1440 24V60H0V30Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      )}
    </section>
  )
}
