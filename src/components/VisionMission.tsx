const pillars = [
  {
    title: 'Foundations',
    eyebrow: 'LONG-TERM THINKING',
    description:
      'We invest in deep technical inquiry, clear reasoning, and durable architectures built to last.',
  },
  {
    title: 'Execution',
    eyebrow: 'PRACTICAL IMPACT',
    description:
      'We translate ambitious ideas into dependable tools that solve everyday challenges in the field.',
  },
  {
    title: 'Shared Growth',
    eyebrow: 'COLLABORATIVE PROGRESS',
    description:
      'We document what we learn and build in the open so teams and builders can move forward together.',
  },
]

const exploreLinks = [
  {
    title: 'Journal',
    description: 'Engineering notes, milestone updates, and field observations.',
    href: '#journal',
  },
  {
    title: 'Creator Lab',
    description: 'Interactive sandboxes, starter kits, and community experiments.',
    href: '#lab',
  },
]

export function VisionMission() {
  return (
    <section
      className="section vm-editorial"
      id="vision-mission"
      aria-labelledby="vm-title"
    >
      <div className="container">
        {/* Top Centered Header */}
        <header className="vm-editorial__header">
          <h2 id="vm-title" className="vm-editorial__heading">
            How we turn vision into reality
          </h2>
          <span className="vm-editorial__rule vm-editorial__rule--center" aria-hidden="true" />
          <p className="vm-editorial__lead">
            Guided by curiosity, built for real-world usefulness, and shared to help others grow.
          </p>
        </header>

        {/* Three-Column Pillars */}
        <div className="vm-editorial__pillars">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="vm-editorial__pillar">
              <span className="vm-editorial__rule" aria-hidden="true" />
              <h3 className="vm-editorial__pillar-title">{pillar.title}</h3>
              <p className="vm-editorial__eyebrow">{pillar.eyebrow}</p>
              <p className="vm-editorial__body">{pillar.description}</p>
            </article>
          ))}
        </div>

        <hr className="vm-editorial__divider" />

        {/* Bottom Split Callout */}
        <div className="vm-editorial__bottom">
          <div className="vm-editorial__cta">
            <h3 className="vm-editorial__cta-title">Build alongside us</h3>
            <span className="vm-editorial__rule" aria-hidden="true" />
            <p className="vm-editorial__cta-text">
              Partner on new ideas, launch meaningful solutions, or discover how our work can support your goals.
            </p>
          </div>

          <aside className="vm-editorial__explore" aria-label="Also explore">
            <p className="vm-editorial__eyebrow">ALSO EXPLORE</p>
            <div className="vm-editorial__links">
              {exploreLinks.map((item) => (
                <a key={item.title} href={item.href} className="vm-editorial__link-card">
                  <div className="vm-editorial__link-copy">
                    <h4 className="vm-editorial__link-title">{item.title}</h4>
                    <p className="vm-editorial__link-desc">{item.description}</p>
                  </div>
                  <span className="vm-editorial__arrow-badge" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
