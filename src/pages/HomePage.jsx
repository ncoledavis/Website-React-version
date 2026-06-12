import { useState } from 'react'
import './HomePage.css'

const expertiseItems = [
  {
    title: 'Solutions Architecture',
    description:
      'Designing robust, scalable systems that align with business goals and technical constraints.',
  },
  {
    title: 'Project Management',
    description:
      'Leading teams through complex deliverables with clear communication, timelines, and accountability.',
  },
  {
    title: 'Stakeholder Alignment',
    description:
      'Bridging technical and business teams to ensure shared understanding and unified direction.',
  },
  {
    title: 'Technical Strategy',
    description:
      'Evaluating trade-offs and charting pragmatic paths from concept to production.',
  },
]

function HomePage() {
  const [expertiseIndex, setExpertiseIndex] = useState(0)

  const handlePrev = () => {
    setExpertiseIndex((prev) =>
      prev === 0 ? expertiseItems.length - 1 : prev - 1
    )
  }

  const handleNext = () => {
    setExpertiseIndex((prev) =>
      prev === expertiseItems.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">Nathaniel Cole Davis</h1>
          <h2 className="hero-title">Project Manager & Solutions Architect</h2>
          <p className="hero-description">
            I bridge the gap between business objectives and technical execution —
            turning complex challenges into structured, deliverable solutions.
          </p>
          <div className="hero-cta">
            <a href="#contact" className="btn btn-primary">Get in Touch</a>
            <a href="#expertise" className="btn btn-outline">View Expertise</a>
          </div>
        </div>
      </section>

      <section id="expertise" className="expertise">
        <div className="container">
          <h2 className="section-title">Expertise</h2>
          <div className="expertise-grid">
            {expertiseItems.map((item) => (
              <div key={item.title} className="expertise-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <div className="expertise-carousel">
            <button
              className="carousel-btn"
              onClick={handlePrev}
              aria-label="Previous expertise"
            >
              &#8249;
            </button>

            <div className="expertise-carousel-card">
              <h3>{expertiseItems[expertiseIndex].title}</h3>
              <p>{expertiseItems[expertiseIndex].description}</p>
            </div>

            <button
              className="carousel-btn"
              onClick={handleNext}
              aria-label="Next expertise"
            >
              &#8250;
            </button>
          </div>

          <div className="expertise-carousel-indicators">
            {expertiseItems.map((_, i) => (
              <button
                key={i}
                className={`indicator-dot ${i === expertiseIndex ? 'active' : ''}`}
                onClick={() => setExpertiseIndex(i)}
                aria-label={`Go to expertise ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <p className="contact-description">
            Interested in working together or just want to say hello? Reach out
            and let's start a conversation.
          </p>
          <div className="contact-grid">
            <a
              href="https://github.com/ncoledavis"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <svg className="contact-card-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="contact-card-label">GitHub</span>
              <span className="contact-card-handle">@ncoledavis</span>
            </a>
            <a
              href="https://www.linkedin.com/in/nathanielcoledavis/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <svg className="contact-card-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span className="contact-card-label">LinkedIn</span>
              <span className="contact-card-handle">Nathaniel Cole Davis</span>
            </a>
            <a
              href="mailto:firecole@rocketmail.com"
              className="contact-card"
            >
              <svg className="contact-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 7L2 7" />
              </svg>
              <span className="contact-card-label">Email</span>
              <span className="contact-card-handle">firecole@rocketmail.com</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Nathaniel Cole Davis. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default HomePage
