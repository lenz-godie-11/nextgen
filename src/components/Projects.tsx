import { useState } from 'react'

const slides = [
  {
    src: '/assets/emmil.png',
    alt: 'Emmil collaborating in the Next Gen Innovators lab',
    caption: 'NEXT GEN INNOVATORS',
  },
  {
    src: '/assets/jamali.jpg',
    alt: 'Jamali building practical digital solutions',
    caption: 'NEXT GEN INNOVATORS',
  },
]

export function Projects() {
  const [activeSlide, setActiveSlide] = useState(0)

  const handleToggleSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <section
      className="section projects-showcase"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="projects-card">
          {/* Left Side: White Content Panel */}
          <div className="projects-card__content">
            <h2 id="projects-title" className="projects-card__title">
              Built by innovators. Driven by technology.
            </h2>

            <p className="projects-card__desc">
              We turn research and emerging technology into practical digital solutions across AI, software, fintech, and healthcare—built to solve everyday challenges.
            </p>

            <div className="projects-card__actions">
              <a href="#presentation" className="projects-card__pill-btn">
                <span className="projects-card__play-icon" aria-hidden="true">
                  ▶
                </span>
                <span>View presentation</span>
              </a>
            </div>
          </div>

          {/* Right Side: Full-Bleed Photo Banner */}
          <div
            className="projects-card__media"
            onClick={handleToggleSlide}
            role="button"
            tabIndex={0}
            aria-label="Switch featured innovator photo"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleToggleSlide()
              }
            }}
          >
            <img
              src={slides[activeSlide].src}
              alt={slides[activeSlide].alt}
              className="projects-card__img"
            />
            <span className="projects-card__caption">
              {slides[activeSlide].caption}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
