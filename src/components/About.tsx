import { brand } from '../data'

export function About() {
  return (
    <section className="section about-editorial" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-editorial__inner">
          <p className="about-editorial__eyebrow" id="about-title">
            Who we are
          </p>

          {/* Featured Tinted Quote Box */}
          <blockquote className="about-editorial__quote-box">
            <span className="about-editorial__quote-mark about-editorial__quote-mark--open" aria-hidden="true">
              “
            </span>
            <p className="about-editorial__quote-text">
              We are a problem-solving startup built for meaningful impact, and we believe technology should serve everyone.
            </p>
            <span className="about-editorial__quote-mark about-editorial__quote-mark--close" aria-hidden="true">
              ”
            </span>
          </blockquote>

          {/* Stacked Paragraphs Below */}
          <div className="about-editorial__prose">
            <p>{brand.description}</p>

            <p>
              We exist to observe the challenges around us, understand where opportunity lives inside
              those challenges, and use technology to build solutions that are practical, useful, and
              scalable. That belief drives how we work: curious, creative, and always asking who
              benefits.
            </p>

            <p>{brand.belief}</p>

            <p>
              NEXT GEN INNOVATORS transforms real-world challenges into practical technology
              solutions. We see difficult problems not as dead ends, but as opportunities for
              innovation, progress, and measurable impact.{' '}
              <a href="#what-we-do" className="about-editorial__read-more">
                <span>Read more</span>
                <span className="about-editorial__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
