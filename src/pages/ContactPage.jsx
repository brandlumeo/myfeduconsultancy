import { useEffect } from 'react'
import PageBanner from '../components/PageBanner'
import Contact from '../components/Contact'
import { contact } from '../data/siteData'
import { FaMapMarkerAlt } from 'react-icons/fa'

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact | Make Your Future'
  }, [])

  return (
    <>
      <PageBanner
        variant="contact"
        badge="Get In Touch"
        crumb="Contact"
        title="Contact Make Your Future"
        subtitle="Visit our Kozhikode or Malappuram office, or reach us by phone, email, or WhatsApp for a free consultation."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          {contact.offices.map((office) => (
            <a
              key={office.city}
              href={office.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm transition hover:bg-white/20"
            >
              <FaMapMarkerAlt className="mt-1 shrink-0 text-brand-200" />
              <div>
                <p className="font-semibold text-white">{office.city} Office</p>
                <p className="mt-1 text-sm text-brand-100">{office.address}</p>
                <span className="mt-2 inline-block text-xs font-medium text-white/80 group-hover:underline">
                  Open in Google Maps →
                </span>
              </div>
            </a>
          ))}
        </div>
      </PageBanner>
      <Contact standalone />
    </>
  )
}
