import { motion } from 'framer-motion'

function HeroSection() {
  return (
    <section
      className="relative overflow-hidden pb-20 pt-24 text-white md:pb-24 md:pt-32 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(112deg, rgba(31,55,64,0.94) 0%, rgba(6,109,116,0.86) 55%, rgba(31,55,64,0.9) 100%), url('https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600')",
      }}
    >
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-brand-apricot/30 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand-teal/30 blur-3xl" />
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.25, 0.4, 0.25] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        className="absolute right-10 top-16 h-40 w-40 rounded-full bg-brand-apricot/40 blur-3xl"
      />

      <div className="section-container relative grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-block rounded-full border border-white/40 bg-white/10 px-4 py-1 text-sm font-medium">
            Trusted by founders, SMEs and scaling teams
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Grow Smarter with Strategic Business Consulting
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            We help businesses optimize operations, improve profitability, and scale with confidence through practical, results-driven advisory services.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#services" className="rounded-full bg-brand-apricot px-6 py-3 text-sm font-semibold text-brand-dark transition hover:-translate-y-0.5">
              Explore Services
            </a>
            <a href="#contact" className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold transition hover:bg-white hover:text-brand-dark">
              Talk to an Expert
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl bg-white/10 p-6 shadow-premium backdrop-blur-sm"
        >
          <div className="rounded-2xl bg-white p-8 text-brand-dark">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-teal">Business Health Snapshot</p>
            <div className="mt-6 space-y-5">
              {[
                ['Revenue Strategy', '92% readiness'],
                ['Operations Efficiency', '87% optimized'],
                ['Market Positioning', '95% clarity'],
              ].map(([title, value]) => (
                <div key={title}>
                  <div className="mb-2 flex items-center justify-between text-sm font-medium">
                    <span>{title}</span>
                    <span className="text-brand-teal">{value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-brand-dark/10">
                    <div className="h-full rounded-full bg-brand-teal" style={{ width: value.split('%')[0] + '%' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
