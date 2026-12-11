import { brand } from '../data'

const currentYear = new Date().getFullYear()

const solutionLinks = [
  { href: '#what-we-do', label: 'Software Development' },
  { href: '#what-we-do', label: 'AI & Automation' },
  { href: '#what-we-do', label: 'Digital Platforms' },
  { href: '#projects', label: 'Case Studies' },
]

const exploreLinks = [
  { href: '#about', label: 'About' },
  { href: '#vision-mission', label: 'Vision & Mission' },
  { href: '#process', label: 'Process' },
  { href: '#values', label: 'Values' },
]

const resourceLinks = [
  { href: '#projects', label: 'Projects' },
  { href: '#process', label: 'How We Work' },
  { href: '#contact', label: 'Consultation' },
  { href: '#contact', label: 'Support' },
]

const legalLinks = [
  { href: '#privacy', label: 'Privacy Policy' },
  { href: '#terms', label: 'Terms of Service' },
  { href: '#top', label: 'Sitemap' },
]

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer__top">
          {/* Left Column: Brand, Description, Social Icons & Partner Badges */}
          <div className="footer__brand-col">
            <div className="footer__brand">
              <img src='../assets/logo1.jpg' alt={`${brand.name} logo`} />
              <div>
                <h2 className="footer__title">{brand.name}</h2>
                <div className="footer__tag">{brand.tagline}</div>
              </div>
            </div>

            <p className="footer__desc">{brand.description}</p>

            {/* Circular Social Icons */}
            <div className="footer__socials" aria-label="Social media">
              <a href="#contact" className="footer__social-btn" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#contact" className="footer__social-btn" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#top" className="footer__social-btn" aria-label="Website">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
              </a>
            </div>

            {/* Bottom-left Partner */}
            <div className="footer__badges">
              <div className="footer__badge">
                <span className="footer__badge-dot">N</span>
                <span>NextGen Labs</span>
              </div>
              <div className="footer__badge-stack">
                <strong>Innovation Partner</strong>
                <span>Dar es Salaam, TZ</span>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Solutions, Explore, Resources, Contact */}
          <div className="footer__columns">
            <nav className="footer__nav" aria-labelledby="footer-solutions">
              <h3 className="footer__heading" id="footer-solutions">
                Solutions
              </h3>
              <div className="footer__links">
                {solutionLinks.map((link) => (
                  <a href={link.href} key={link.label}>
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>

            <nav className="footer__nav" aria-labelledby="footer-explore">
              <h3 className="footer__heading" id="footer-explore">
                Explore
              </h3>
              <div className="footer__links">
                {exploreLinks.map((link) => (
                  <a href={link.href} key={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>

            <nav className="footer__nav" aria-labelledby="footer-resources">
              <h3 className="footer__heading" id="footer-resources">
                Resources
              </h3>
              <div className="footer__links">
                {resourceLinks.map((link) => (
                  <a href={link.href} key={link.label}>
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="footer__nav" aria-labelledby="footer-contact">
              <h3 className="footer__heading" id="footer-contact">
                Contact
              </h3>
              <div className="footer__contact-list">
                <p>
                  Ubungo, Dar es Salaam,
                  <br />
                  Tanzania
                </p>
                <a href="mailto:info@nextgeninnovators.co.tz">
                  info@nextgeninnovators.co.tz
                </a>
                <a href="tel:+255694836880">+255 694836880</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Right Legal Links */}
        <div className="footer__bottom">
          <span>
            © {currentYear} {brand.name}. All rights reserved.
          </span>

          <div className="footer__legal">
            {legalLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Oversized Subtle Watermark Cropped at the Bottom */}
        <div className="footer__wordmark" aria-hidden="true">
          NEXT GEN
        </div>
      </div>
    </footer>
  )
}
