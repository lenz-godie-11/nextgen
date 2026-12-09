const processPhases = [
  {
    title: 'Discover & Frame',
    description: 'Observe daily workflows, uncover hidden bottlenecks, and define problems worth solving.',
    href: '#discover',
  },
  {
    title: 'Prototype & Validate',
    description: 'Build rapid working models and test core assumptions directly with real people.',
    href: '#validate',
  },
  {
    title: 'Refine & Expand',
    description: 'Measure outcomes, sharpen performance, and scale solutions proven to work.',
    href: '#scale',
  },
]

export function InnovationProcess() {
  return (
    <section
      className="section process-editorial"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="container">
        <hr className="process-editorial__top-rule" />

        <div className="process-editorial__grid">
          {/* Left Column: Main Heading, Accent Line, Lead & CTA */}
          <div className="process-editorial__main">
            <h2 id="process-title" className="process-editorial__heading">
              How we build
            </h2>
            <span className="process-editorial__rule" aria-hidden="true" />
            <p className="process-editorial__lead">
              A disciplined, repeatable cycle that turns early observations into reliable tools built to grow.
            </p>
            <a href="#contact" className="process-editorial__cta">
              Start a project
            </a>
          </div>

          {/* Right Column: Divided List with Pink Arrow Badges */}
          <aside className="process-editorial__side" aria-label="Innovation phases">
            <p className="process-editorial__eyebrow">OUR CYCLE</p>

            <div className="process-editorial__list" role="list">
              {processPhases.map((phase) => (
                <a
                  key={phase.title}
                  href={phase.href}
                  role="listitem"
                  className="process-editorial__item"
                >
                  <div className="process-editorial__item-copy">
                    <h3 className="process-editorial__item-title">{phase.title}</h3>
                    <p className="process-editorial__item-desc">{phase.description}</p>
                  </div>
                  <span className="process-editorial__badge" aria-hidden="true">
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
