function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(100deg, rgba(255,255,255,0.97) 30%, rgba(255,255,255,0.85) 100%), url('https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">Advisory That Feels Like an In-House Team</h2>
          <p className="section-subtitle">
            Elevare Consulting combines CA-level expertise, legal precision and growth-focused strategy to help businesses move faster with less risk.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['10+ Years', 'Industry experience'],
              ['1200+', 'Clients served'],
              ['98%', 'Client retention'],
              ['24/7', 'Priority support'],
            ].map(([number, label]) => (
              <div key={label} className="rounded-xl border border-brand-dark/10 bg-white p-5 shadow-sm">
                <p className="text-2xl font-bold text-brand-teal">{number}</p>
                <p className="mt-1 text-sm text-brand-dark/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-brand-dark/10 bg-brand-dark/95 p-8 text-white shadow-premium backdrop-blur-sm">
          <h3 className="text-2xl font-semibold">Our Mission</h3>
          <p className="mt-4 leading-relaxed text-white/85">
            To simplify business complexity for founders and management teams by delivering practical, trustworthy, and performance-oriented consulting.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/90">
            <li>- Transparent process and pricing</li>
            <li>- Senior experts for every engagement</li>
            <li>- Compliance + growth under one roof</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
