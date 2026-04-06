import { motion } from 'framer-motion'
import { BadgeCheck, BarChart3, BookOpenCheck, BriefcaseBusiness, Building2, Landmark, ReceiptText, ShieldCheck } from 'lucide-react'

const services = [
  { title: 'Company Registration', desc: 'Private limited, LLP, OPC and startup incorporation with full documentation support.', icon: Building2 },
  { title: 'GST Registration & Filing', desc: 'End-to-end GST onboarding, returns, compliance checks and advisory.', icon: ReceiptText },
  { title: 'Income Tax & Compliance', desc: 'Tax planning, return filing, notices handling and year-round compliance.', icon: Landmark },
  { title: 'Trademark & IP Services', desc: 'Trademark search, filing and response management to protect your brand.', icon: ShieldCheck },
  { title: 'Accounting & Bookkeeping', desc: 'Monthly books, MIS reports and clean financial visibility for founders.', icon: BookOpenCheck },
  { title: 'ROC & Secretarial', desc: 'Annual filings, board resolutions and MCA compliance without bottlenecks.', icon: BadgeCheck },
  { title: 'Business Strategy Consulting', desc: 'Growth strategy, process optimization and market-entry planning.', icon: BriefcaseBusiness },
  { title: 'Funding & Financial Planning', desc: 'Investor-ready projections, valuation guidance and fundraising support.', icon: BarChart3 },
]

function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(244,207,174,0.25) 100%), url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="absolute inset-0 bg-white/40" />
      <div className="section-container relative">
        <h2 className="section-title">Complete Services for Growing Businesses</h2>
        <p className="section-subtitle">
          A single consulting partner for incorporation, finance, compliance and strategic growth.
        </p>

        <div className="relative mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className="group rounded-2xl border border-brand-dark/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium"
            >
              <service.icon className="h-10 w-10 rounded-xl bg-brand-apricot/60 p-2 text-brand-teal" />
              <h3 className="mt-4 text-lg font-semibold text-brand-dark">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-dark/75">{service.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
