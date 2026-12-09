const focusAreas = [
  {
    number: '01',
    category: 'DISCOVERY',
    title: 'Problem & opportunity research',
    text: 'We observe real challenges across communities and businesses to understand what people truly need.',
    href: '#process',
  },
  {
    number: '02',
    category: 'IDEATION',
    title: 'Creative concept & system design',
    text: 'We explore possibilities with curiosity and creative thinking to shape practical digital workflows.',
    href: '#process',
  },
  {
    number: '03',
    category: 'ENGINEERING',
    title: 'Scalable software & technology',
    text: 'We apply the right tools, modern architectures, and technical knowledge to build reliable products.',
    href: '#projects',
  },
  {
    number: '04',
    category: 'IMPACT',
    title: 'Measurable value for society',
    text: 'We deliver usable solutions that solve hard operational problems and create lasting impact.',
    href: '#contact',
  },
]

export function WhatWeDo() {
  return (
    <section className="section whatwedo-editorial" id="what-we-do" aria-labelledby="whatwedo-title">
      <div className="container">
        <div className="whatwedo-editorial__inner">
          {/* Centered Header */}
          <header className="whatwedo-editorial__head">
            <h2 id="whatwedo-title" className="whatwedo-editorial__title">
              What we do
            </h2>
            <span className="whatwedo-editorial__dash" aria-hidden="true" />
            <p className="whatwedo-editorial__lead">
              We turn real-world challenges into practical, working technology that creates
              meaningful impact for people and businesses.
            </p>
          </header>

          {/* 2-Column Editorial Grid */}
          <div className="whatwedo-editorial__grid">
            {focusAreas.map((item) => (
              <a href={item.href} className="whatwedo-editorial__item" key={item.number}>
                <div className="whatwedo-editorial__top">
                  <span className="whatwedo-editorial__meta">
                    <strong className="whatwedo-editorial__num">{item.number}</strong>{' '}
                    <span className="whatwedo-editorial__cat">{item.category}</span>
                  </span>

                  <span className="whatwedo-editorial__arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <h3 className="whatwedo-editorial__item-title">{item.title}</h3>
                <p className="whatwedo-editorial__item-text">{item.text}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
