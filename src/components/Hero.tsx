import { brand } from '../data'

export function Hero() {
  return (
    <section className="nile-hero" id="home" aria-labelledby="hero-title">
      <div className="container nile-hero__grid">
        {/* Left Column: Clean Editorial Typography & Crisp Rectangular Buttons */}
        <div className="nile-hero__content">
          <h1 id="hero-title" className="nile-hero__title">
            Turning{' '}
            <span className="nile-hero__accent">
              impossible
              <br />
              ideas
            </span>{' '}
            into
            <br />
            reality.
          </h1>

          <p className="nile-hero__desc">{brand.description}</p>

          <div className="nile-hero__actions">
            <a className="nile-btn nile-btn--primary" href="#projects">
              Explore Our Work
            </a>
            <a className="nile-btn nile-btn--outline" href="#contact">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Right Column: Translucent Overlapping Concentric Rings */}
        <div className="nile-hero__art" aria-hidden="true">
          <div className="nile-rings">
            <span className="nile-ring nile-ring--1" />
            <span className="nile-ring nile-ring--2" />
            <span className="nile-ring nile-ring--3" />
          </div>
        </div>
      </div>
    </section>
  )
}
