import { team } from '../data/siteData'

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="section-container">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Our Leadership
          </span>
          <h2 className="section-title mt-2">Meet Our Team</h2>
          <p className="section-subtitle mx-auto">
            Experienced leaders guiding students with transparency, expertise, and a student-first
            approach.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[4/5] overflow-hidden bg-brand-100">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-600 to-brand-900">
                    <span className="text-5xl font-bold text-white/90">
                      {getInitials(member.name)}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-brand-900">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-600">{member.role}</p>
                {member.credentials?.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t border-brand-100 pt-3">
                    {member.credentials.map((item) => (
                      <li key={item} className="text-xs leading-relaxed text-slate-600">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
