function Footer() {
  return (
    <footer className="border-t border-brand-dark/10 bg-white py-8">
      <div className="section-container flex flex-col items-start justify-between gap-4 text-sm text-brand-dark/75 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} Elevare Consulting. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#about" className="transition hover:text-brand-teal">About</a>
          <a href="#services" className="transition hover:text-brand-teal">Services</a>
          <a href="#contact" className="transition hover:text-brand-teal">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
