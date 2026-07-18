import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import { siteInfo, contact, socialLinks } from '../data/siteData'

const quickLinks = [
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/courses', label: 'Courses' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="section-container py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-block rounded-xl bg-white p-2 shadow-sm">
              <img
                src="/logo.png"
                alt={siteInfo.name}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed">{siteInfo.tagline}</p>
            <div className="mt-4 flex gap-3">
              <a
                href={siteInfo.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500 text-white transition hover:bg-green-600"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              {socialLinks.instagram.map((ig) => (
                <a
                  key={ig.url}
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-white transition hover:bg-brand-600"
                  aria-label={`Instagram ${ig.label}`}
                >
                  <FaInstagram />
                </a>
              ))}
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-white transition hover:bg-brand-600"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {contact.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:+91${phone}`} className="transition hover:text-white">
                    +91 {phone}
                  </a>
                </li>
              ))}
              {contact.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="transition hover:text-white">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">Offices</h4>
            <ul className="mt-4 space-y-4 text-sm">
              {contact.offices.map((office) => (
                <li key={office.city}>
                  <p className="font-medium text-white">{office.city}</p>
                  <p className="mt-1">{office.address}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-800 pt-8 text-center text-sm">
          <p>
            &copy; {currentYear} {siteInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
