import { useState } from 'react'
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaExternalLinkAlt,
  FaClock,
} from 'react-icons/fa'
import { contact, socialLinks, siteInfo } from '../data/siteData'

export default function Contact({ standalone = false }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = encodeURIComponent(
      `*New Inquiry from Website*\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nCourse Interest: ${formData.course}\nMessage: ${formData.message}`
    )
    window.open(`${siteInfo.whatsapp.url}&text=${text}`, '_blank')
    setSubmitted(true)
    setFormData({ name: '', phone: '', email: '', course: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section className={`${standalone ? 'bg-slate-50 py-16 lg:py-24' : 'bg-brand-50 py-20 lg:py-28'}`}>
      <div className="section-container">
        {!standalone && (
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
              Contact Us
            </span>
            <h2 className="section-title mt-2">Get In Touch</h2>
            <p className="section-subtitle mx-auto">
              Visit our offices in Kozhikode or Malappuram, or reach out via phone, email, or
              WhatsApp.
            </p>
          </div>
        )}

        <div className={`grid gap-8 lg:grid-cols-5 ${standalone ? '' : 'mt-14'}`}>
          <div className="space-y-5 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-6 text-white shadow-xl">
              <h3 className="text-lg font-bold">Call Us Anytime</h3>
              <p className="mt-1 text-sm text-brand-200">We&apos;re happy to guide you</p>
              <div className="mt-5 space-y-3">
                {contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:+91${phone}`}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 transition hover:bg-white/20"
                  >
                    <FaPhone className="text-brand-200" />
                    <span className="font-semibold">+91 {phone}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-bold text-brand-900">
                <FaEnvelope className="text-brand-600" /> Email
              </h3>
              <div className="mt-4 space-y-2">
                {contact.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block text-sm text-slate-600 transition hover:text-brand-600"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-bold text-brand-900">
                <FaClock className="text-brand-600" /> Follow Us
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={siteInfo.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-600"
                >
                  <FaWhatsapp /> WhatsApp
                </a>
                {socialLinks.instagram.map((ig) => (
                  <a
                    key={ig.url}
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-2.5 text-sm font-medium text-white hover:opacity-90"
                  >
                    <FaInstagram /> {ig.label}
                  </a>
                ))}
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <FaFacebook /> Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">
              <div className="bg-gradient-to-r from-brand-600 to-brand-800 px-6 py-5 text-white sm:px-8">
                <h3 className="text-xl font-bold">Book a Free Consultation</h3>
                <p className="mt-1 text-sm text-brand-100">
                  Fill the form — we&apos;ll connect on WhatsApp shortly.
                </p>
              </div>

              <div className="p-6 sm:p-8">
                {submitted && (
                  <div className="mb-4 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                    Thank you! Your inquiry has been sent via WhatsApp.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        placeholder="10-digit mobile"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="course" className="block text-sm font-medium text-slate-700">
                        Course Interest
                      </label>
                      <select
                        id="course"
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      >
                        <option value="">Select a course</option>
                        <option value="Medical (MBBS/BDS)">Medical (MBBS/BDS)</option>
                        <option value="Nursing">Nursing</option>
                        <option value="Paramedical">Paramedical & Allied Health</option>
                        <option value="Pharmacy">Pharmacy</option>
                        <option value="Engineering">Engineering (B.Tech/BE)</option>
                        <option value="Management (BBA/MBA)">Management (BBA/MBA)</option>
                        <option value="Commerce & Arts">Commerce & Arts</option>
                        <option value="Study Abroad">Study Abroad</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      placeholder="Tell us about your goals..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full gap-2 py-3.5">
                    <FaWhatsapp className="text-lg" />
                    Send via WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {standalone && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {contact.offices.map((office, i) => (
              <a
                key={office.city}
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`h-28 bg-gradient-to-r ${
                    i === 0
                      ? 'from-brand-600 to-brand-800'
                      : 'from-sky-600 to-brand-800'
                  } flex items-end p-5`}
                >
                  <div className="flex items-center gap-2 text-white">
                    <FaMapMarkerAlt className="text-xl" />
                    <span className="text-xl font-bold">{office.city} Office</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-slate-600">{office.address}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 group-hover:underline">
                    Open in Google Maps <FaExternalLinkAlt className="text-xs" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
