const testimonials = [
  {
    quote: 'The team redesigned our compliance and finance workflow. We now close monthly books 40% faster.',
    name: 'Ankit Verma',
    role: 'Founder, Nexa Foods',
  },
  {
    quote: 'From incorporation to tax strategy, they handled every step with speed and precision.',
    name: 'Priya Shah',
    role: 'Director, LensCraft Media',
  },
  {
    quote: 'Our investor process became significantly smoother because of their financial planning support.',
    name: 'Rohit Menon',
    role: 'COO, GreenPulse Tech',
  },
]

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-20 md:py-24 bg-cover-center"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(31,55,64,0.88) 0%, rgba(6,109,116,0.82) 100%), url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1400')",
      }}
    >
      <div className="section-container">
        <h2 className="text-3xl font-bold leading-tight text-white md:text-4xl">What Our Clients Say</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">Real outcomes from businesses that partnered with us to unlock growth.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-2xl border border-white/20 bg-white/95 p-6 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-premium">
              <p className="text-sm leading-relaxed text-brand-dark/85">"{item.quote}"</p>
              <p className="mt-5 text-base font-semibold text-brand-dark">{item.name}</p>
              <p className="text-sm text-brand-teal">{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
