import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaGraduationCap } from 'react-icons/fa'
import { siteInfo } from '../data/siteData'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/courses', label: 'Courses' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const showSolid = scrolled || !isHome

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      showSolid
        ? isActive
          ? 'text-brand-600'
          : 'text-slate-700 hover:text-brand-600'
        : isActive
          ? 'text-white'
          : 'text-brand-100 hover:text-white'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2.5 text-sm font-medium ${
      isActive
        ? 'bg-brand-50 text-brand-600'
        : 'text-slate-700 hover:bg-brand-50 hover:text-brand-600'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        showSolid ? 'bg-white/95 shadow-md backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex h-16 items-center justify-between lg:h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <FaGraduationCap className="text-xl" />
            </div>
            <div>
              <span
                className={`block text-lg font-bold leading-tight ${
                  showSolid ? 'text-brand-900' : 'text-white'
                }`}
              >
                {siteInfo.name}
              </span>
              <span
                className={`hidden text-xs sm:block ${
                  showSolid ? 'text-brand-600' : 'text-brand-200'
                }`}
              >
                Education Consultancy
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                showSolid
                  ? 'bg-brand-600 text-white hover:bg-brand-700'
                  : 'bg-white text-brand-700 hover:bg-brand-50'
              }`}
            >
              Free Consultation
            </Link>
          </nav>

          <button
            type="button"
            className={`rounded-lg p-2 lg:hidden ${showSolid ? 'text-brand-900' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="section-container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={mobileLinkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary mt-2 text-center">
              Free Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
