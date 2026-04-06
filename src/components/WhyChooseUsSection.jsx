import { Clock3, Shield, Sparkles, Users } from 'lucide-react'

const items = [
  { title: 'Specialist Team', desc: 'Cross-functional experts in taxation, legal, finance and operations.', icon: Users },
  { title: 'Fast Turnaround', desc: 'Clear timelines, dedicated manager and proactive communication.', icon: Clock3 },
  { title: 'Reliable Compliance', desc: 'Risk-first approach to keep your business secure and audit-ready.', icon: Shield },
  { title: 'Premium Experience', desc: 'Modern advisory with dashboards, insights and actionable outcomes.', icon: Sparkles },
]

function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-20 md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(244,207,174,0.78) 0%, rgba(255,255,255,0.88) 100%), url('https://images.pexels.com/photos/3182764/pexels-photo-3182764.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="section-container">
        <h2 className="section-title">Why Businesses Choose Elevare</h2>
        <p className="section-subtitle">We blend strategic depth with execution speed so your team can stay focused on growth.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <div key={item.title} className="rounded-2xl border border-brand-dark/10 bg-white/90 p-6 transition hover:-translate-y-1 hover:shadow-premium">
              <item.icon className="h-10 w-10 rounded-xl bg-brand-dark p-2 text-brand-apricot" />
              <h3 className="mt-4 text-xl font-semibold text-brand-dark">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-dark/75">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection
